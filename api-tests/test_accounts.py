# api-tests/test_accounts.py
import requests

def test_get_account_details_returns_valid_account(session, base_url):
    # Arrange
    account_id = 12345  # a known account ID from a registered test user

    # Act
    response = session.get(f"{base_url}/accounts/{account_id}")

    # Assert
    assert response.status_code == 200
    data = response.json()
    assert data["id"] == account_id
    assert "balance" in data
    assert isinstance(data["balance"], (int, float))