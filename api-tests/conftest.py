import pytest
import requests

BASE_URL = "https://parabank.parasoft.com/parabank/services/bank"

@pytest.fixture
def session():
    """A requests.Session reused across a test — like `page` in Playwright."""
    s = requests.Session()
    s.headers.update({"Accept": "application/json"})
    return s

@pytest.fixture
def base_url():
    return BASE_URL