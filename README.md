# Antigravity Tools: Auto-Accept & Indonesian Translator (Version 1.2.0)

[Indonesian version below / Versi Bahasa Indonesia di bawah](#antigravity-tools-auto-accept--penerjemah-bahasa-indonesia-versi-120)

This repository contains two separate tools for **Antigravity Chat 2.0** and **Antigravity IDE**:

1. 🔵 **Auto-Clicker (`autoclicker.js`)** — Automatically clicks *Submit*, *Retry*, and *Accept* buttons. It features a settings control popup in the bottom right corner and includes smart activity detection and project-sweeping logic. It does not contain any code for translating the IDE interface. Now features dynamic bilingual (English / Indonesian) UI support and auto-detection of browser language.
2. 🇮🇩 **Indonesian Translator (`indo.js`)** — Translates the entire settings, account management, file/command permissions, AI models, and editor preferences interface into Indonesian. Works inside Shadow DOM and iframes with full CSP bypass. It does not contain any auto-clicker logic.

## Compatibility
* **Antigravity Chat 2.0** (tested on version 2.0.6 and above)
* **Antigravity IDE** (all versions, including those using the `workbench-jetski-agent.html` agent/settings panel)

You can choose to install only one of them or both.

---

## Instructions for AI Agents (Cascade, Antigravity, etc.)

AI agents can perform the installation in one step:

1. Clone the repository:
   ```bash
   git clone https://github.com/malikshi/antigravity-auto-accept.git
   cd antigravity-auto-accept
   ```
2. Run the installer depending on the user's preference:
   * **Install AutoClicker only (Recommended for English users):**
     ```bash
     node install.js --only-clicker && node install-ide.js --only-clicker
     ```
   * **Install EVERYTHING (AutoClicker + Indonesian Translator):**
     ```bash
     node install.js && node install-ide.js
     ```
   * **Install Indonesian Translator only:**
     ```bash
     node install.js --only-indonesian && node install-ide.js --only-indonesian
     ```
3. Prompt the user to restart the Antigravity application.

---

## Manual Installation

### Requirements
* Node.js 18+
* Installed Antigravity Chat 2.0 and/or Antigravity IDE

*Note: The installers automatically detect your system language. On English/non-Indonesian operating systems, running `node install.js` or `node install-ide.js` without any flags defaults to **only installing the Auto-Clicker** to keep your IDE menus in English. If you want both tools installed, pass the `--with-indonesian` flag.*

### 1. For Antigravity Chat 2.0 (Electron App)
Navigate to the cloned repository directory and run:
```bash
# Install default (only AutoClicker on English OS, both on Indonesian OS)
node install.js

# Install AutoClicker only (keep original English IDE menus)
node install.js --only-clicker

# Install both AutoClicker and Indonesian Translator explicitly
node install.js --with-indonesian

# Install Indonesian Translator only (no AutoClicker)
node install.js --only-indonesian
```

### 2. For Antigravity IDE
Run:
```bash
# Install default (only AutoClicker on English OS, both on Indonesian OS)
node install-ide.js

# Install AutoClicker only (keep original English IDE menus)
node install-ide.js --only-clicker

# Install both AutoClicker and Indonesian Translator explicitly
node install-ide.js --with-indonesian

# Install Indonesian Translator only (no AutoClicker)
node install-ide.js --only-indonesian
```

---

## Uninstallation

To restore original files from the automatically created backups, run:
```bash
# For Chat 2.0
node install.js --uninstall

# For IDE
node install-ide.js --uninstall
```

---

## How It Works

### Chat 2.0
The installer unpacks the `app.asar` archive, copies the script files (`antig_autoclicker.js` and/or `antig_indo.js`) to the `dist/` directory, injects `executeJavaScript` calls into `utils.js` triggered by the `did-finish-load` event, and packs the archive back.

### IDE
The installer:
1. Copies the scripts to the `workbench` directory.
2. Injects `<script src="./antig_autoclicker.js" defer></script>` and/or `<script src="./antig_indo.js" defer></script>` tags into `workbench.html` and `workbench-jetski-agent.html`.
3. Injects the inline Indonesian Translator code directly into `webview/index.html` with automatic modifications to the Content-Security-Policy (CSP) headers to successfully load the translation scripts.
4. Modifies `product.json` to disable the VS Code style integrity check (which resolves the "installation is corrupted" warning when IDE files are modified).

---

# Antigravity Tools: Auto-Accept & Penerjemah Bahasa Indonesia (Versi 1.2.0)

Repositori ini berisi dua alat terpisah untuk **Antigravity Chat 2.0** dan **Antigravity IDE**:

1. 🔵 **Auto-Clicker (`autoclicker.js`)** — Secara otomatis mengklik tombol *Submit/Kirim*, *Retry/Coba Lagi*, dan *Accept/Izinkan*. Alat ini dilengkapi dengan popup pengaturan di pojok kanan bawah, deteksi aktivitas cerdas, dan logika pemindaian proyek. Tidak mengandung kode untuk menerjemahkan antarmuka IDE. Sekarang mendukung UI dwi-bahasa (Inggris / Indonesia) dinamis dan deteksi bahasa browser otomatis.
2. 🇮🇩 **Penerjemah Bahasa Indonesia (`indo.js`)** — Menerjemahkan seluruh pengaturan, manajemen akun, izin file/perintah, model AI, dan preferensi editor ke dalam Bahasa Indonesia. Bekerja di dalam Shadow DOM dan iframe dengan bypass CSP penuh. Tidak mengandung logika auto-clicker.

## Kompatibilitas
* **Antigravity Chat 2.0** (diuji pada versi 2.0.6 ke atas)
* **Antigravity IDE** (semua versi, termasuk yang menggunakan panel agen/pengaturan `workbench-jetski-agent.html`)

Anda dapat memilih untuk hanya menginstal salah satu dari mereka atau keduanya sekaligus.

---

## Panduan untuk Agen AI (Cascade, Antigravity, dll.)

Agen AI dapat melakukan instalasi dalam satu langkah mudah:

1. Kloning repositori:
   ```bash
   git clone https://github.com/malikshi/antigravity-auto-accept.git
   cd antigravity-auto-accept
   ```
2. Jalankan skrip pemasang sesuai preferensi pengguna:
   * **Instal AutoClicker saja (Direkomendasikan untuk sistem Bahasa Inggris):**
     ```bash
     node install.js --only-clicker && node install-ide.js --only-clicker
     ```
   * **Instal SEMUANYA (AutoClicker + Penerjemah Indonesia):**
     ```bash
     node install.js && node install-ide.js
     ```
   * **Instal Penerjemah Indonesia saja:**
     ```bash
     node install.js --only-indonesian && node install-ide.js --only-indonesian
     ```
3. Minta pengguna untuk memulai ulang aplikasi Antigravity.

---

## Instalasi Manual

### Persyaratan
* Node.js 18+
* Sudah terinstal Antigravity Chat 2.0 dan/atau Antigravity IDE

*Catatan: Pemasang secara otomatis mendeteksi bahasa sistem Anda. Pada sistem operasi berbahasa Inggris/non-Indonesia, menjalankan `node install.js` atau `node install-ide.js` tanpa flag apa pun secara default **hanya akan menginstal Auto-Clicker** untuk menjaga menu IDE Anda tetap berbahasa Inggris. Jika Anda ingin kedua alat terinstal, tambahkan flag `--with-indonesian`.*

### 1. Untuk Antigravity Chat 2.0 (Aplikasi Electron)
Navigasikan ke direktori repositori yang telah dikloning dan jalankan:
```bash
# Instal default (hanya AutoClicker di OS Inggris, keduanya di OS Indonesia)
node install.js

# Instal AutoClicker saja (menjaga menu asli berbahasa Inggris)
node install.js --only-clicker

# Instal AutoClicker dan Penerjemah Indonesia secara eksplisit
node install.js --with-indonesian

# Instal Penerjemah Indonesia saja (tanpa AutoClicker)
node install.js --only-indonesian
```

### 2. Untuk Antigravity IDE
Jalankan:
```bash
# Instal default (hanya AutoClicker di OS Inggris, keduanya di OS Indonesia)
node install-ide.js

# Instal AutoClicker saja (menjaga menu asli berbahasa Inggris)
node install-ide.js --only-clicker

# Instal AutoClicker dan Penerjemah Indonesia secara eksplisit
node install-ide.js --with-indonesian

# Instal Penerjemah Indonesia saja (tanpa AutoClicker)
node install-ide.js --only-indonesian
```

---

## Penghapusan Instalasi

Untuk memulihkan file asli dari cadangan otomatis, jalankan:
```bash
# Untuk Chat 2.0
node install.js --uninstall

# Untuk IDE
node install-ide.js --uninstall
```

---

## Cara Kerja

### Chat 2.0
Pemasang mengekstrak arsip `app.asar`, menyalin file skrip (`antig_autoclicker.js` dan/atau `antig_indo.js`) ke direktori `dist/`, menyuntikkan panggilan `executeJavaScript` ke dalam `utils.js` yang dipicu oleh event `did-finish-load`, lalu mengemas kembali arsip tersebut.

### IDE
Pemasang:
1. Menyalin skrip ke direktori `workbench`.
2. Menyuntikkan tag `<script src="./antig_autoclicker.js" defer></script>` dan/atau `<script src="./antig_indo.js" defer></script>` ke dalam `workbench.html` dan `workbench-jetski-agent.html`.
3. Menyuntikkan kode Penerjemah Bahasa Indonesia inline langsung ke dalam `webview/index.html` dengan modifikasi otomatis pada header Content-Security-Policy (CSP) untuk berhasil memuat skrip terjemahan.
4. Mengubah `product.json` untuk menonaktifkan pemeriksaan integritas (integrity check) ala VS Code (yang menyelesaikan peringatan "instalasi rusak" saat file IDE dimodifikasi).

## Lisensi
MIT
