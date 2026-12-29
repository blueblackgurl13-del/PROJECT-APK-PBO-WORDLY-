from dataclasses import dataclass

@dataclass
class User:
    id: int | None
    display_name: str
    email: str
    app_language: str = "id"
    learning_language: str = "en"
