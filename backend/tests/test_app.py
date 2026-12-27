import unittest
from datetime import datetime, timezone
from unittest.mock import patch

import pandas as pd
from fastapi import HTTPException

from backend.app import (
    add_risk_scores, api_info, get_alert, get_alerts, get_alerts_by_risk, get_analytics,
    get_bank_analytics, get_heatmap, get_high_risk_alerts, health_check, load_data,
    parse_cors_origins,
)


class RiskScoringTests(unittest.TestCase):
    def test_synthetic_data_is_reproducible_without_mutating_global_rng(self):
        first = load_data(n_atms=3, seed=7).drop(columns=["last_updated"])
        second = load_data(n_atms=3, seed=7).drop(columns=["last_updated"])
        pd.testing.assert_frame_equal(first, second)
        with self.assertRaisesRegex(ValueError, "between 1 and 10000"):
            load_data(n_atms=0)
        with self.assertRaisesRegex(ValueError, "between 1 and 10000"):
            load_data(n_atms=True)
        with self.assertRaisesRegex(ValueError, "non-negative integer"):
            load_data(seed=-1)
        with self.assertRaisesRegex(ValueError, "non-negative integer"):
            load_data(seed=True)

    def test_generated_rows_share_an_explicit_utc_timestamp(self):
        frame = load_data(n_atms=3)
        self.assertEqual(frame["last_updated"].nunique(), 1)
        self.assertTrue(frame.loc[0, "last_updated"].endswith("+00:00"))

    def test_synthetic_timestamp_can_be_fixed_for_full_reproducibility(self):
        timestamp = datetime(2026, 12, 27, 4, 0, tzinfo=timezone.utc)
        first = load_data(n_atms=3, seed=7, generated_at=timestamp)
        second = load_data(n_atms=3, seed=7, generated_at=timestamp)
        pd.testing.assert_frame_equal(first, second)

    def test_synthetic_timestamp_must_be_timezone_aware(self):
        for value in ("2026-12-27", datetime(2026, 12, 27, 4, 0)):
            with self.subTest(value=value), self.assertRaisesRegex(ValueError, "timezone-aware"):
                load_data(generated_at=value)

    def test_generated_alerts_have_valid_scores_and_labels(self):
        scored = add_risk_scores(load_data())

        self.assertEqual(len(scored), 5)
        self.assertTrue(scored["risk_score"].between(0, 1).all())
        self.assertTrue(set(scored["risk_label"]).issubset({"low", "medium", "high"}))

    def test_scores_are_clipped_to_the_supported_range(self):
        frame = pd.DataFrame([{
            "complaints_last24h": 100,
            "withdrawal_anomaly": 20,
            "fraud_incidents": 50,
            "transaction_volume": 200000,
        }])

        scored = add_risk_scores(frame)
        self.assertEqual(scored.loc[0, "risk_score"], 1)
        self.assertEqual(scored.loc[0, "risk_label"], "high")

    def test_threshold_boundaries_enter_the_higher_risk_bucket(self):
        frame = pd.DataFrame([
            {
                "complaints_last24h": 0,
                "withdrawal_anomaly": 0,
                "fraud_incidents": 0,
                "transaction_volume": 40000,
            },
            {
                "complaints_last24h": 20,
                "withdrawal_anomaly": 0,
                "fraud_incidents": 0,
                "transaction_volume": 40000,
            },
        ])
        self.assertEqual(add_risk_scores(frame)["risk_label"].tolist(), ["medium", "high"])

    def test_scoring_validates_schema_without_mutating_input(self):
        frame = pd.DataFrame([{
            "complaints_last24h": 1,
            "withdrawal_anomaly": 0.1,
            "fraud_incidents": 0,
            "transaction_volume": 1000,
        }])
        scored = add_risk_scores(frame)
        self.assertNotIn("risk_score", frame.columns)
        self.assertIn("risk_score", scored.columns)
        with self.assertRaisesRegex(ValueError, "Missing risk features"):
            add_risk_scores(frame.drop(columns=["fraud_incidents"]))
        with self.assertRaisesRegex(ValueError, "at least one record"):
            add_risk_scores(pd.DataFrame(columns=frame.columns))

    def test_scoring_normalizes_numeric_strings(self):
        frame = pd.DataFrame([{
            "complaints_last24h": "10",
            "withdrawal_anomaly": "1.0",
            "fraud_incidents": "2",
            "transaction_volume": "10000",
        }])
        scored = add_risk_scores(frame)
        self.assertAlmostEqual(scored.loc[0, "risk_score"], 0.48)
        self.assertEqual(scored.loc[0, "complaints_last24h"], 10)
        self.assertNotIsInstance(scored.loc[0, "transaction_volume"], str)

    def test_scoring_rejects_negative_counts_and_volume(self):
        valid = {
            "complaints_last24h": 1,
            "withdrawal_anomaly": -1,
            "fraud_incidents": 1,
            "transaction_volume": 1000,
        }
        for feature in ("complaints_last24h", "fraud_incidents", "transaction_volume"):
            row = valid.copy()
            row[feature] = -1
            with self.assertRaisesRegex(ValueError, "cannot be negative"):
                add_risk_scores(pd.DataFrame([row]))

    def test_scoring_rejects_boolean_features(self):
        row = {
            "complaints_last24h": True,
            "withdrawal_anomaly": 0.2,
            "fraud_incidents": 1,
            "transaction_volume": 1000,
        }
        with self.assertRaisesRegex(ValueError, "boolean"):
            add_risk_scores(pd.DataFrame([row]))

    def test_scoring_rejects_fractional_count_features(self):
        valid = {
            "complaints_last24h": 1,
            "withdrawal_anomaly": 0.2,
            "fraud_incidents": 1,
            "transaction_volume": 1000,
        }
        for feature in ("complaints_last24h", "fraud_incidents", "transaction_volume"):
            row = {**valid, feature: 1.5}
            with self.subTest(feature=feature), self.assertRaisesRegex(ValueError, "whole numbers"):
                add_risk_scores(pd.DataFrame([row]))

    def test_health_responses_are_stable(self):
        self.assertEqual(api_info()["status"], "ok")
        self.assertEqual(health_check(), {"status": "healthy"})

    def test_cors_configuration_rejects_unsafe_origin_combinations(self):
        self.assertEqual(
            parse_cors_origins("https://dashboard.example, http://localhost:3000/"),
            (["https://dashboard.example", "http://localhost:3000"], True),
        )
        self.assertEqual(parse_cors_origins("*"), (["*"], False))
        self.assertEqual(
            parse_cors_origins("https://dashboard.example,https://dashboard.example/"),
            (["https://dashboard.example"], True),
        )
        for value in (
            "*,https://dashboard.example",
            "file:///tmp/app",
            "https://example/a",
            "https://example.test?tenant=one",
            "https://example.test#fragment",
            "https://user:secret@example.test",
            "https://example.test\n.evil.test",
            "https://exa\tmple.test",
        ):
            with self.assertRaises(ValueError):
                parse_cors_origins(value)

    def test_high_risk_endpoint_never_returns_lower_risk_rows(self):
        alerts = get_high_risk_alerts()
        self.assertTrue(all(alert["risk_label"] == "high" for alert in alerts))

    def test_heatmap_returns_bounded_geospatial_risk_points(self):
        points = get_heatmap(n_atms=4, seed=9)
        self.assertEqual(len(points), 4)
        self.assertEqual(
            set(points[0]), {"atm_id", "lat", "lon", "risk_score", "risk_label"}
        )
        self.assertTrue(all(0 <= point["risk_score"] <= 1 for point in points))

    def test_single_alert_lookup_validates_and_resolves_atm_ids(self):
        alert = get_alert("ATM002", n_atms=3, seed=9)
        self.assertEqual(alert["atm_id"], "ATM002")
        with self.assertRaises(HTTPException) as malformed:
            get_alert("../../ATM002")
        self.assertEqual(malformed.exception.status_code, 422)
        with self.assertRaises(HTTPException) as missing:
            get_alert("ATM999", n_atms=3)
        self.assertEqual(missing.exception.status_code, 404)

    def test_alerts_can_be_filtered_by_validated_risk_label(self):
        for label in ("low", "medium", "high"):
            rows = get_alerts_by_risk(label, n_atms=25, seed=13)
            self.assertTrue(all(row["risk_label"] == label for row in rows))
        with self.assertRaises(HTTPException) as invalid:
            get_alerts_by_risk("critical")
        self.assertEqual(invalid.exception.status_code, 422)

    def test_alert_endpoints_accept_bounded_reproducible_inputs(self):
        first = get_alerts(n_atms=3, seed=7)
        second = get_alerts(n_atms=3, seed=7)
        self.assertEqual(
            [{key: value for key, value in row.items() if key != "last_updated"} for row in first],
            [{key: value for key, value in row.items() if key != "last_updated"} for row in second],
        )
        self.assertEqual(len(first), 3)
        with self.assertRaises(HTTPException) as context:
            get_alerts(n_atms=0, seed=7)
        self.assertEqual(context.exception.status_code, 422)

    def test_analytics_risk_buckets_cover_every_atm(self):
        summary = get_analytics()["summary"]
        bucket_total = summary["high_risk"] + summary["medium_risk"] + summary["low_risk"]
        self.assertEqual(bucket_total, summary["total_atms"])
        self.assertTrue(0 <= summary["avg_risk_score"] <= 1)

    def test_analytics_reports_the_scored_data_timestamp(self):
        timestamp = "2026-12-18T04:00:00+00:00"
        frame = pd.DataFrame([{
            "complaints_last24h": 1,
            "withdrawal_anomaly": 0.1,
            "fraud_incidents": 0,
            "transaction_volume": 1000,
            "last_updated": timestamp,
        }])
        with patch("backend.app.load_data", return_value=frame):
            summary = get_analytics()["summary"]
        self.assertEqual(summary["last_updated"], timestamp)

    def test_bank_analytics_accounts_for_every_generated_atm(self):
        rows = get_bank_analytics(n_atms=20, seed=11)
        self.assertEqual(sum(row["atm_count"] for row in rows), 20)
        self.assertEqual([row["bank"] for row in rows], sorted(row["bank"] for row in rows))
        self.assertTrue(all(0 <= row["avg_risk_score"] <= row["max_risk_score"] <= 1 for row in rows))


if __name__ == "__main__":
    unittest.main()
