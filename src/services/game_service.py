class GameService:
    """Aturan reward demo untuk mini-game WORDLY."""

    REWARDS = {
        "lesson": {"xp": 20, "coins": 5},
        "word_puzzle": {"xp": 15, "coins": 5},
        "word_matching": {"xp": 15, "coins": 5},
        "daily_mission": {"xp": 30, "coins": 10},
        "boss_challenge": {"xp": 50, "coins": 25},
    }

    @classmethod
    def reward_for(cls, activity):
        return cls.REWARDS.get(activity, {"xp": 0, "coins": 0}).copy()
