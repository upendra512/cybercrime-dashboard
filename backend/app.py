from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import pandas as pd
import numpy as np
from datetime import datetime, timezone
import os
import re
from urllib.parse import urlparse

from dotenv import load_dotenv

load_dotenv()

app = FastAPI()

def parse_cors_origins(value):
    origins = list(dict.fromkeys(
        origin.strip().rstrip("/") for origin in value.split(",") if origin.strip()
    ))
    if not origins:
        return ["http://localhost:3000"], True
    if "*" in origins:
        if len(origins) != 1:
            raise ValueError("CORS wildcard cannot be combined with explicit origins")
        return origins, False
    for origin in origins:
        if any(ord(character) <= 32 or ord(character) == 127 for character in origin):
            raise ValueError("CORS origins cannot contain whitespace or control characters")
        parsed = urlparse(origin)
        if (
            parsed.scheme not in {"http", "https"}
            or not parsed.netloc
            or parsed.path
            or parsed.params
            or parsed.query
            or parsed.fragment
            or parsed.username
            or parsed.password
        ):
            raise ValueError("CORS origins must be HTTP origins without paths")
    return origins, True

cors_origins, cors_credentials = parse_cors_origins(
    os.getenv("CORS_ORIGINS", "http://localhost:3000")
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=cors_origins,
    allow_credentials=cors_credentials,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def api_info():
    return {"name": "Cybercrime Predictive Analytics API", "status": "ok"}

@app.get("/health")
def health_check():
    return {"status": "healthy"}

def load_data(n_atms=5, seed=42, generated_at=None):
    # Generate synthetic data
    if isinstance(n_atms, bool) or not isinstance(n_atms, int) or not 1 <= n_atms <= 10_000:
        raise ValueError("n_atms must be an integer between 1 and 10000")
    if isinstance(seed, bool) or not isinstance(seed, (int, np.integer)) or seed < 0:
        raise ValueError("seed must be a non-negative integer")
    if generated_at is not None and (
        not isinstance(generated_at, datetime)
        or generated_at.tzinfo is None
        or generated_at.utcoffset() is None
    ):
        raise ValueError("generated_at must be a timezone-aware datetime")
    rng = np.random.default_rng(seed)
    data = []
    banks = ["SBI", "HDFC", "ICICI", "Axis", "PNB"]
    generated_at = (generated_at or datetime.now(timezone.utc)).astimezone(timezone.utc).isoformat()
    for i in range(n_atms):
        data.append({
            "atm_id": f"ATM{i+1:03d}",
            "lat": 28.6 + rng.random()/10,
            "lon": 77.2 + rng.random()/10,
            "bank": rng.choice(banks),
            "complaints_last24h": rng.integers(0, 20),
            "withdrawal_anomaly": rng.uniform(-2, 2),
            "transaction_volume": rng.integers(1000, 20000),
            "fraud_incidents": rng.integers(0, 5),
            "last_updated": generated_at,
        })
    return pd.DataFrame(data)

RISK_FEATURES = (
    "complaints_last24h", "withdrawal_anomaly", "fraud_incidents", "transaction_volume"
)
NONNEGATIVE_FEATURES = ("complaints_last24h", "fraud_incidents", "transaction_volume")
INTEGER_FEATURES = ("complaints_last24h", "fraud_incidents", "transaction_volume")
HIGH_RISK_THRESHOLD = 0.7
MEDIUM_RISK_THRESHOLD = 0.4

def add_risk_scores(df):
    if df.empty:
        raise ValueError("Risk scoring requires at least one record")
    missing = sorted(set(RISK_FEATURES).difference(df.columns))
    if missing:
        raise ValueError(f"Missing risk features: {', '.join(missing)}")
    if any(
        isinstance(value, (bool, np.bool_))
        for value in df[list(RISK_FEATURES)].to_numpy().flat
    ):
        raise ValueError("Risk features cannot contain boolean values")
    numeric = df[list(RISK_FEATURES)].apply(pd.to_numeric, errors="coerce")
    if not np.isfinite(numeric.to_numpy()).all():
        raise ValueError("Risk features must contain only finite numeric values")
    if (numeric[list(NONNEGATIVE_FEATURES)] < 0).any().any():
        raise ValueError("Counts and transaction volume cannot be negative")
    if (numeric[list(INTEGER_FEATURES)] % 1 != 0).any().any():
        raise ValueError("Counts and transaction volume must be whole numbers")
    df = df.copy()
    for feature in RISK_FEATURES:
        df[feature] = numeric[feature]
    df['risk_score'] = (
        0.3 * numeric['complaints_last24h']/20 +
        0.3 * np.abs(numeric['withdrawal_anomaly'])/2 +
        0.2 * numeric['fraud_incidents']/5 +
        0.2 * numeric['transaction_volume']/20000
    )
    df['risk_score'] = df['risk_score'].clip(0, 1)
    df['risk_label'] = df['risk_score'].apply(
        lambda x: (
            'high' if x >= HIGH_RISK_THRESHOLD
            else ('medium' if x >= MEDIUM_RISK_THRESHOLD else 'low')
        )
    )
    return df

def request_data(n_atms, seed):
    try:
        return load_data(n_atms=n_atms, seed=seed)
    except ValueError as error:
        raise HTTPException(status_code=422, detail=str(error)) from error

@app.get("/alerts")
def get_alerts(n_atms: int = 5, seed: int = 42):
    df = request_data(n_atms, seed)
    df = add_risk_scores(df)
    return df.to_dict(orient="records")

@app.get("/alerts/high-risk")
def get_high_risk_alerts(n_atms: int = 5, seed: int = 42):
    df = add_risk_scores(request_data(n_atms, seed))
    return df[df["risk_label"] == "high"].to_dict(orient="records")

@app.get("/heatmap")
def get_heatmap(n_atms: int = 5, seed: int = 42):
    df = add_risk_scores(request_data(n_atms, seed))
    return df[["atm_id", "lat", "lon", "risk_score", "risk_label"]].to_dict(
        orient="records"
    )

@app.get("/alerts/{atm_id}")
def get_alert(atm_id: str, n_atms: int = 5, seed: int = 42):
    if re.fullmatch(r"ATM\d{3,5}", atm_id) is None:
        raise HTTPException(status_code=422, detail="atm_id must use the ATM000 format")
    df = add_risk_scores(request_data(n_atms, seed))
    match = df[df["atm_id"] == atm_id]
    if match.empty:
        raise HTTPException(status_code=404, detail="ATM alert not found")
    return match.iloc[0].to_dict()

@app.get("/alerts/by-risk/{risk_label}")
def get_alerts_by_risk(risk_label: str, n_atms: int = 5, seed: int = 42):
    if risk_label not in {"low", "medium", "high"}:
        raise HTTPException(status_code=422, detail="risk_label must be low, medium, or high")
    df = add_risk_scores(request_data(n_atms, seed))
    return df[df["risk_label"] == risk_label].to_dict(orient="records")

@app.get("/analytics")
def get_analytics(n_atms: int = 5, seed: int = 42):
    df = request_data(n_atms, seed)
    df = add_risk_scores(df)
    risk_counts = df["risk_label"].value_counts().reindex(
        ["high", "medium", "low"], fill_value=0
    )
    return {
        "summary": {
            "total_atms": int(len(df)),
            "high_risk": int(risk_counts["high"]),
            "medium_risk": int(risk_counts["medium"]),
            "low_risk": int(risk_counts["low"]),
            "avg_risk_score": float(df['risk_score'].mean()),
            "last_updated": df["last_updated"].max()
        }
    }

@app.get("/analytics/banks")
def get_bank_analytics(n_atms: int = 5, seed: int = 42):
    df = add_risk_scores(request_data(n_atms, seed))
    rows = []
    for bank, group in df.groupby("bank", sort=True):
        rows.append({
            "bank": bank,
            "atm_count": int(len(group)),
            "high_risk": int((group["risk_label"] == "high").sum()),
            "avg_risk_score": float(group["risk_score"].mean()),
            "max_risk_score": float(group["risk_score"].max()),
        })
    return rows
