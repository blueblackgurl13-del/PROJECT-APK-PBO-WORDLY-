class AuthService:
    """
    Placeholder layanan autentikasi.
    Implementasi login/register aman akan dihubungkan ke PHP API
    pada tahap backend. Jangan menyimpan password dalam teks biasa.
    """
    def __init__(self, api_service):
        self.api = api_service
