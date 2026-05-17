"""Backend API tests for Interman ISP marketing site."""
import os
import pytest
import requests

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', 'https://interman-animated.preview.emergentagent.com').rstrip('/')
API = f"{BASE_URL}/api"


@pytest.fixture
def client():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# ---- Root ----
def test_root_returns_message(client):
    r = client.get(f"{API}/")
    assert r.status_code == 200
    data = r.json()
    assert "message" in data
    assert isinstance(data["message"], str) and len(data["message"]) > 0


# ---- Contact CRUD ----
def test_create_contact_success(client):
    payload = {
        "name": "TEST_Juan Perez",
        "phone": "3141214165",
        "email": "test@example.com",
        "plan": "Hogar",
        "message": "TEST_Quiero contratar internet"
    }
    r = client.post(f"{API}/contact", json=payload)
    assert r.status_code in (200, 201), r.text
    data = r.json()
    assert "_id" not in data
    assert data["name"] == payload["name"]
    assert data["phone"] == payload["phone"]
    assert data["email"] == payload["email"]
    assert data["plan"] == payload["plan"]
    assert data["message"] == payload["message"]
    assert "id" in data and isinstance(data["id"], str)
    assert "created_at" in data


def test_create_contact_minimal_no_optional(client):
    payload = {
        "name": "TEST_Maria",
        "phone": "3141111111",
        "message": "TEST_Solo lo necesario"
    }
    r = client.post(f"{API}/contact", json=payload)
    assert r.status_code in (200, 201), r.text
    data = r.json()
    assert data["email"] is None
    assert data["plan"] is None
    assert "_id" not in data


@pytest.mark.parametrize("missing", ["name", "phone", "message"])
def test_create_contact_missing_required_returns_422(client, missing):
    payload = {"name": "TEST_X", "phone": "3140000000", "message": "TEST_msg"}
    payload.pop(missing)
    r = client.post(f"{API}/contact", json=payload)
    assert r.status_code == 422, f"Expected 422 for missing {missing}, got {r.status_code}: {r.text}"


def test_list_contacts_returns_recent_and_no_id_leak(client):
    # Create one to ensure list is non-empty
    payload = {
        "name": "TEST_ListCheck",
        "phone": "3141234567",
        "message": "TEST_List verification"
    }
    cr = client.post(f"{API}/contact", json=payload)
    assert cr.status_code in (200, 201)
    created_id = cr.json()["id"]

    r = client.get(f"{API}/contact")
    assert r.status_code == 200
    items = r.json()
    assert isinstance(items, list)
    assert len(items) > 0
    for it in items:
        assert "_id" not in it
        assert "id" in it
        assert "name" in it
        assert "phone" in it
        assert "message" in it
    # Verify our created contact is persisted
    assert any(it["id"] == created_id for it in items), "Created contact not found in GET list"
