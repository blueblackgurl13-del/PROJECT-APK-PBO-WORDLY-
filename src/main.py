import sys
import urllib.request
import urllib.error
from pathlib import Path

from PySide6.QtWidgets import QApplication, QMainWindow, QMessageBox
from PySide6.QtGui import QIcon
from PySide6.QtCore import QUrl
from PySide6.QtWebEngineWidgets import QWebEngineView
from services.tts_server import start_tts_server

APP_URL = "http://127.0.0.1/wordly/frontend/index.html"
HEALTH_URL = "http://127.0.0.1/wordly/backend/api/health.php"
ICON_PATH = Path(__file__).resolve().parents[1] / "assets" / "wordly.ico"


class WordlyWindow(QMainWindow):
    """Jendela utama aplikasi WORDLY."""
    def __init__(self):
        super().__init__()
        self.setWindowTitle("WORDLY — Learn • Play • Practice • Speak")
        self.setWindowIcon(QIcon(str(ICON_PATH)))
        self.resize(1440, 900)
        self.setMinimumSize(360, 640)

        self.web = QWebEngineView(self)
        self.web.loadFinished.connect(self._on_loaded)
        self.web.setUrl(QUrl(APP_URL))
        self.setCentralWidget(self.web)

    def _on_loaded(self, ok):
        if not ok:
            QMessageBox.critical(
                self,
                "WORDLY tidak dapat dibuka",
                "Halaman WORDLY tidak berhasil dimuat.\n\n"
                "Pastikan Apache XAMPP aktif dan folder frontend, assets, "
                "serta backend sudah disalin ke C:\\xampp\\htdocs\\wordly\\.\n\n"
                f"Alamat: {APP_URL}"
            )


def main():
    app = QApplication(sys.argv)
    app.setApplicationName("WORDLY")
    app.setWindowIcon(QIcon(str(ICON_PATH)))
    tts_server = start_tts_server()
    window = WordlyWindow()
    window.show()
    sys.exit(app.exec())


if __name__ == "__main__":
    main()
