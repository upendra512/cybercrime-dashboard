from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import pandas as pd
import numpy as np
from datetime import datetime, timezone
import os

from dotenv import load_dotenv

load_dotenv()

app = FastAPI()

cors_origins = [
    origin.strip()
    for origin in os.getenv("CORS_ORIGINS", "http://localhost:3000").split(",")
    if origin.strip()
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def api_info():
    return {"name": "Cybercrime Predictive Analytics API", "status": "ok"}

@app.get("/health")
def health_check():
    return {"status": "healthy"}

def load_data(n_atms=5, seed=42):
    # Generate synthetic data
    if not isinstance(n_atms, int) or not 1 <= n_atms <= 10_000:
        raise ValueError("n_atms must be an integer between 1 and 10000")
    rng = np.random.default_rng(seed)
    data = []
    banks = ["SBI", "HDFC", "ICICI", "Axis", "PNB"]
    generated_at = datetime.now(timezone.utc).isoformat()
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

RISK_FEATURES = {
    "complaints_last24h", "withdrawal_anomaly", "fraud_incidents", "transaction_volume"
}

def add_risk_scores(df):
    missing = sorted(RISK_FEATURES.difference(df.columns))
    if missing:
        raise ValueError(f"Missing risk features: {', '.join(missing)}")
    numeric = df[list(RISK_FEATURES)].apply(pd.to_numeric, errors="coerce")
    if not np.isfinite(numeric.to_numpy()).all():
        raise ValueError("Risk features must contain only finite numeric values")
    df = df.copy()
    df['risk_score'] = (
        0.3 * df['complaints_last24h']/20 +
        0.3 * np.abs(df['withdrawal_anomaly'])/2 +
        0.2 * df['fraud_incidents']/5 +
        0.2 * df['transaction_volume']/20000
    )
    df['risk_score'] = df['risk_score'].clip(0, 1)
    df['risk_label'] = df['risk_score'].apply(
        lambda x: 'high' if x > 0.7 else ('medium' if x > 0.4 else 'low')
    )
    return df

@app.get("/alerts")
def get_alerts():
    df = load_data()
    df = add_risk_scores(df)
    return df.to_dict(orient="records")

@app.get("/alerts/high-risk")
def get_high_risk_alerts():
    df = add_risk_scores(load_data())
    return df[df["risk_label"] == "high"].to_dict(orient="records")

@app.get("/analytics")
def get_analytics():
    df = load_data()
    df = add_risk_scores(df)
    total_atms = len(df)
    high_risk_count = len(df[df['risk_score'] > 0.7])
    medium_risk_count = len(df[(df['risk_score'] > 0.4) & (df['risk_score'] <= 0.7)])
    low_risk_count = len(df[df['risk_score'] <= 0.4])
    return {
        "summary": {
            "total_atms": total_atms,
            "high_risk": high_risk_count,
            "medium_risk": medium_risk_count,
            "low_risk": low_risk_count,
            "avg_risk_score": float(df['risk_score'].mean()),
            "last_updated": datetime.now(timezone.utc).isoformat()
        }
    }
