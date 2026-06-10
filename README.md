# Anniversary Website

Aplikasi web peringatan (Anniversary) yang dibuat menggunakan React dan Vite.

## Cara Menjalankan Secara Lokal (Tanpa Docker)

1. **Instalasi Dependensi**
   ```bash
   npm install
   ```

2. **Jalankan Mode Pengembangan (Development)**
   ```bash
   npm run dev
   ```
   Aplikasi akan berjalan di `http://localhost:5173`.

3. **Membuat Build Produksi**
   ```bash
   npm run build
   ```

---

## Cara Menjalankan Menggunakan Docker Compose

Proyek ini telah dikonfigurasi dengan Docker Compose untuk mempermudah pengembangan lokal maupun deployment produksi.

### Prasyarat
Pastikan Anda sudah menginstal **Docker** dan **Docker Compose** di sistem Anda.

### 1. Mode Pengembangan (Local Development dengan Hot Reloading)
Dalam mode ini, source code lokal Anda akan di-*mount* ke dalam container. Setiap perubahan kode yang Anda lakukan pada file lokal akan langsung memicu hot reload (HMR) secara otomatis di browser.

* **Menjalankan Container:**
  ```bash
  docker compose up web-dev
  ```
  Aplikasi akan berjalan di `http://localhost:9007`.

* **Menghentikan Container:**
  ```bash
  docker compose down
  ```

### 2. Mode Produksi (Deployment)
Dalam mode ini, aplikasi akan di-build menjadi file statis (production-ready) menggunakan multi-stage build, lalu disajikan menggunakan web server **Nginx** yang ringan dan cepat.

* **Menjalankan/Mendeploy Container (Build & Run):**
  ```bash
  docker compose up -d --build web-prod
  ```
  * `-d` menjalankan container di latar belakang (detached mode).
  * `--build` memastikan container dibangun ulang dengan perubahan kode terbaru.

  Aplikasi akan berjalan di `http://localhost:9006`.

* **Menghentikan Container:**
  ```bash
  docker compose down
  ```

---

## Struktur Konfigurasi Docker

* **`Dockerfile`**: Menggunakan konfigurasi multi-stage build:
  * **Stage 1 (Build)**: Menggunakan image `node:20-alpine` untuk menginstal dependensi dan membangun file siap rilis (`dist/`).
  * **Stage 2 (Nginx)**: Menggunakan image `nginx:stable-alpine` untuk menyajikan folder `dist/` dan mengonfigurasi routing statis.
* **`nginx.conf`**: Mengatur server blok Nginx agar mendukung routing aplikasi React (Single Page Application) dan caching aset statis secara optimal.
* **`docker-compose.yml`**: Menyediakan dua service terpisah (`web-dev` dan `web-prod`) untuk memisahkan alur kerja antara development dan production.
* **`.dockerignore`**: Memastikan folder seperti `node_modules` dan file konfigurasi lokal tidak ikut disalin ke dalam image Docker agar proses build lebih cepat dan ukuran image lebih kecil.
