"""Tempat pengembangan bridge JavaScript ↔ Python berikutnya."""
from PySide6.QtCore import QObject, Slot

class WordlyBridge(QObject):
    @Slot(str)
    def log_message(self, message):
        print(f"[WORDLY UI] {message}")
