from dataclasses import dataclass

@dataclass
class LearningProgress:
    user_id: int
    language_code: str
    xp: int = 0
    coins: int = 0
    streak_days: int = 0
    level: int = 1
