import os
import requests
from dotenv import load_dotenv

load_dotenv()

class ApiService:
    """Client sederhana untuk PHP API WORDLY."""

    def __init__(self, base_url=None):
        self.base_url = (base_url or os.getenv(
            "API_BASE_URL",
            "http://localhost/wordly/backend/api"
        )).rstrip("/")

    def health(self):
        response = requests.get(f"{self.base_url}/health.php", timeout=5)
        response.raise_for_status()
        return response.json()

    def get_languages(self):
        response = requests.get(f"{self.base_url}/languages.php", timeout=5)
        response.raise_for_status()
        return response.json()
