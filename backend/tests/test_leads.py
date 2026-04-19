"""Backend tests for Foxcom Media leads API"""
import pytest
import requests
import os

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', '').rstrip('/')


class TestHealth:
    def test_api_health(self):
        res = requests.get(f"{BASE_URL}/api/")
        assert res.status_code == 200
        data = res.json()
        assert "message" in data


class TestLeadsCreate:
    def test_create_lead_minimal(self):
        res = requests.post(f"{BASE_URL}/api/leads", json={"name": "TEST_John", "email": "test_john@example.com"})
        assert res.status_code == 201
        data = res.json()
        assert "id" in data
        assert "created_at" in data
        assert data["name"] == "TEST_John"
        assert data["email"] == "test_john@example.com"

    def test_create_lead_full(self):
        payload = {
            "name": "TEST_Full Lead",
            "email": "test_full@example.com",
            "company": "TestCorp",
            "website": "https://testcorp.com",
            "monthly_ad_spend": "$10k-$25k",
            "goals": "Increase ROAS"
        }
        res = requests.post(f"{BASE_URL}/api/leads", json=payload)
        assert res.status_code == 201
        data = res.json()
        assert data["company"] == "TestCorp"
        assert data["monthly_ad_spend"] == "$10k-$25k"
        assert "id" in data

    def test_create_lead_invalid_email(self):
        res = requests.post(f"{BASE_URL}/api/leads", json={"name": "Test", "email": "not-an-email"})
        assert res.status_code == 422

    def test_create_lead_missing_name(self):
        res = requests.post(f"{BASE_URL}/api/leads", json={"email": "test@example.com"})
        assert res.status_code == 422

    def test_create_lead_missing_email(self):
        res = requests.post(f"{BASE_URL}/api/leads", json={"name": "Test"})
        assert res.status_code == 422


class TestLeadsList:
    def test_list_leads_returns_list(self):
        res = requests.get(f"{BASE_URL}/api/leads")
        assert res.status_code == 200
        data = res.json()
        assert isinstance(data, list)

    def test_list_leads_no_mongo_id(self):
        res = requests.get(f"{BASE_URL}/api/leads")
        data = res.json()
        for lead in data:
            assert "_id" not in lead

    def test_list_leads_sorted_desc(self):
        res = requests.get(f"{BASE_URL}/api/leads")
        data = res.json()
        if len(data) >= 2:
            dates = [d["created_at"] for d in data]
            assert dates == sorted(dates, reverse=True)

    def test_list_leads_limit(self):
        res = requests.get(f"{BASE_URL}/api/leads?limit=5")
        assert res.status_code == 200
        data = res.json()
        assert len(data) <= 5


class TestLeadsStats:
    def test_stats_returns_total(self):
        res = requests.get(f"{BASE_URL}/api/leads/stats")
        assert res.status_code == 200
        data = res.json()
        assert "total" in data
        assert isinstance(data["total"], int)
