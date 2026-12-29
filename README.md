<div align="center">

<img src="assets/wordly-particles.gif" alt="WORDLY animated particle banner" width="100%">

# 🌍 WORDLY — Learn, Play, Practice, Speak

### Aplikasi Desktop Pembelajaran Bahasa

<p>
  <img src="https://img.shields.io/badge/Project-WORDLY-2563EB?style=for-the-badge&logo=bookstack&logoColor=white">
  <img src="https://img.shields.io/badge/Python-3.11-3776AB?style=for-the-badge&logo=python&logoColor=white">
  <img src="https://img.shields.io/badge/Platform-Windows-0078D6?style=for-the-badge&logo=windows&logoColor=white">
  <img src="https://img.shields.io/badge/Status-Starter%20Project-orange?style=for-the-badge">
</p>

**WORDLY** merupakan aplikasi pembelajaran bahasa yang menggabungkan materi, kosakata, latihan, permainan, dan audio dalam satu pengalaman belajar yang interaktif.

</div>

---

## 🌐 Akses dan Menjalankan Aplikasi
Akses WORDLY secara online melalui browser di laptop maupun HP.
  <img src="https://img.shields.io/badge/Buka-Windows-0078D6?style=for-the-badge&logo=windows&logoColor=white">
  <img src="https://img.shields.io/badge/WORDLY-Starter%20Project-orange?style=for-the-badge">

https://WORDLY.my.id


### 💻 Aplikasi Desktop Windows

Jalankan aplikasi melalui komputer Windows setelah seluruh kebutuhan instalasi dan konfigurasi selesai.

> **Catatan:** Berdasarkan dokumentasi project, WORDLY bukan APK Android. Aplikasi desktop memerlukan Python 3.11, XAMPP (Apache dan MySQL), serta koneksi internet untuk layanan audio neural TTS.

---

## ✨ Fitur Unggulan

WORDLY dirancang dengan empat pilar pembelajaran utama:

### 📚 Learn
- Materi pembelajaran bahasa.
- Unit dan kosakata.
- Contoh kalimat.
- Struktur kuis dan latihan.

### 🎮 Play
- Konsep permainan kata.
- Tantangan belajar.
- Sistem reward sebagai bagian dari pengalaman belajar.

### ✍️ Practice
- Latihan dan pengulangan materi.
- Pencatatan progres belajar.
- Dashboard aktivitas pengguna.

### 🎧 Speak
- Text-to-Speech (TTS).
- Audio neural melalui layanan Microsoft Edge TTS.
- Dukungan bahasa yang tersedia pada layanan TTS.

### 👤 Akun dan Pengguna
- Registrasi dan login.
- Pengelolaan profil.
- Verifikasi email dan reset password melalui konfigurasi backend.
- Penyimpanan progres pengguna.

---

## 📸 Tampilan Aplikasi

Berikut merupakan dokumentasi antarmuka WORDLY. Tambahkan screenshot aktual aplikasi pada folder `assets/screenshots/`, lalu gunakan path gambar sesuai nama file.

| Halaman | Dokumentasi |
|---|---|
| Splash Screen | `assets/screenshots/splash-screen.png` |
| Choose App Language | `assets/screenshots/choose-language.png` |
| Welcome & Authentication | `assets/screenshots/welcome-auth.png` |
| Dashboard | `assets/screenshots/dashboard.png` |
| Learning Path | `assets/screenshots/learning-path.png` |
| Profile | `assets/screenshots/profile.png` |

Contoh menampilkan screenshot:

```md
<div align="center">
  <img src="assets/screenshots/dashboard.png" width="85%">
  <p><i>Dashboard WORDLY</i></p>
</div>
```

---

## 🛠️ Teknologi dan Tools

| Teknologi | Kegunaan |
|---|---|
| Python 3.11 | Launcher desktop dan layanan lokal |
| PySide6 | Membuat jendela aplikasi desktop |
| Qt WebEngine | Menampilkan frontend web di aplikasi |
| HTML | Struktur antarmuka |
| CSS | Styling dan layout |
| JavaScript | Interaksi dan navigasi frontend |
| PHP | Backend dan API |
| MySQL / XAMPP | Pengelolaan database |
| PDO | Koneksi database dari PHP |
| Requests | Komunikasi HTTP |
| Python-dotenv | Konfigurasi environment |
| Edge TTS | Layanan Text-to-Speech |

---

## 🧩 Implementasi Konsep Pemrograman

WORDLY menggunakan beberapa teknologi dan pendekatan pengembangan untuk memisahkan tampilan, proses aplikasi, layanan, dan penyimpanan data.

### 1. Desktop Application
Python dan PySide6 digunakan untuk membuat jendela utama aplikasi.

### 2. Web-Based Interface
HTML, CSS, dan JavaScript digunakan untuk membangun antarmuka yang ditampilkan melalui Qt WebEngine.

### 3. Backend API
PHP menyediakan endpoint untuk autentikasi, bahasa, profil, dashboard, dan layanan pendukung.

### 4. Database Management
MySQL digunakan untuk menyimpan data pengguna, bahasa, materi, kosakata, kuis, progres, dan aktivitas.

### 5. Text-to-Speech Service
Layanan Python lokal menghubungkan permintaan audio dengan `edge-tts` untuk menghasilkan audio neural secara online.

---

## 🏗️ Arsitektur Sistem

WORDLY menggunakan arsitektur desktop dengan frontend web dan backend lokal.

```text
             USER
               |
               v
       PYTHON LAUNCHER
               |
               v
        PySide6 Window
               |
               v
         Qt WebEngine
               |
               v
      HTML / CSS / JavaScript
               |
               v
          PHP REST API
               |
               v
          PDO Database
               |
               v
           MySQL
```

### Penjelasan Arsitektur

1. **User** menjalankan aplikasi melalui launcher desktop.
2. **Python Launcher** memulai jendela utama WORDLY.
3. **PySide6 dan Qt WebEngine** menampilkan halaman frontend.
4. **Frontend** menangani tampilan, navigasi, dan interaksi pengguna.
5. **PHP API** memproses permintaan data dari frontend.
6. **PDO dan MySQL** mengelola penyimpanan serta pengambilan data aplikasi.

Layanan TTS lokal berjalan secara terpisah pada `127.0.0.1:8765` dan terhubung ke layanan neural TTS online.

---

## 📁 Struktur Project

```text
WORDLY_Starter/
│
├── src/
│   ├── main.py
│   ├── bridge/
│   ├── models/
│   └── services/
│
├── frontend/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── app.js
│
├── backend/
│   ├── api/
│   └── .env.example
│
├── database/
│   └── wordly.sql
│
├── assets/
│
└── requirements.txt
```

---

## 🚀 Instalasi dan Konfigurasi

### Persyaratan

- Windows
- Python 3.11
- Visual Studio Code
- XAMPP (Apache dan MySQL)
- Ekstensi PHP: `pdo_mysql`, `curl`, dan `openssl`
- Koneksi internet untuk layanan TTS online

### 1. Persiapkan Project

Ekstrak project dan buka folder `WORDLY_Starter` melalui Visual Studio Code.

### 2. Jalankan XAMPP

Aktifkan Apache dan MySQL melalui XAMPP Control Panel.

### 3. Tempatkan Backend

Salin folder backend ke:

```text
C:\xampp\htdocs\wordly\backend
```

### 4. Import Database

1. Buka `http://localhost/phpmyadmin`.
2. Import file `database/wordly.sql`.
3. Pastikan database berhasil dibuat.

### 5. Konfigurasi Environment

Salin `backend/.env.example` menjadi `backend/.env`, kemudian sesuaikan konfigurasi database lokal:

```env
DB_HOST=127.0.0.1
DB_NAME=wordly_db
DB_USER=root
DB_PASS=
```

### 6. Jalankan Launcher

Buka terminal pada folder utama project:

```powershell
py -3.11 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install -r requirements.txt
python src/main.py
```

---

## 🗄️ Database

WORDLY menggunakan MySQL untuk menyimpan data aplikasi, antara lain:

- Data pengguna dan pengaturan akun.
- Daftar bahasa.
- Materi pembelajaran.
- Kosakata dan soal kuis.
- Progres dan aktivitas pengguna.
- Data dashboard.
- Informasi sesi dan autentikasi.

File database utama: `database/wordly.sql`.

---

## 🔌 Backend API

| Endpoint | Fungsi |
|---|---|
| `api/health.php` | Memeriksa backend dan database |
| `api/languages.php` | Mengambil daftar bahasa |
| `api/auth.php?action=register` | Registrasi |
| `api/auth.php?action=login` | Login |
| `api/auth.php?action=logout` | Logout |
| `api/auth.php?action=me` | Memeriksa sesi pengguna |
| `api/auth.php?action=forgot` | Pemulihan password |
| `api/verify.php` | Verifikasi email |
| `api/reset.php` | Reset password |
| `api/dashboard.php` | Data dashboard dan progres |
| `api/profile.php` | Data profil pengguna |

---

## 🔭 Pengembangan Selanjutnya

Beberapa bagian masih memerlukan implementasi, konfigurasi, atau pengujian lanjutan:

- Penyelesaian konten pembelajaran dan kuis.
- Pengembangan AI Buddy.
- Pengembangan fitur multiplayer.
- Sistem pembelian item dan inventori.
- Integrasi OAuth Google dan Microsoft.
- Konfigurasi SMTP untuk email verifikasi dan reset password.
- Pengujian integrasi seluruh fitur dan API.

---

## 🔐 Keamanan

- Simpan kredensial pada file `.env`.
- Jangan mengunggah password, token, atau Client Secret ke repository publik.
- Lakukan backup database sebelum migrasi.
- Gunakan HTTPS dan konfigurasi keamanan yang sesuai sebelum deployment publik.

---

<div align="center">

### 💙 WORDLY

**Make Learning Languages More Fun and Interactive!**

*Learn • Play • Practice • Speak*

</div>
