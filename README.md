# Tugas Kelompok Komputasi Awan - Pertemuan 7
**Aplikasi Todo List: Containerization & Deployment to GCP**

## 👥 Anggota Kelompok
* Muhammad Fatih Hanbali (122140112)
* Luthfiandri Ardanie (122140089)
* Falih Dzakwan Zuhdi (122140132)

## 🚀 Deskripsi Proyek
Proyek ini mendemonstrasikan proses kontainerisasi aplikasi Fullstack dan deployment ke Google Cloud Platform menggunakan layanan Cloud Run.

## 🛠️ Tech Stack & Container Strategy
- **Frontend**: React + Vite (Port 80) dalam Container Node:22-alpine.
- **Backend**: Node.js Express (Port 5000).
- **Database**: PostgreSQL (Lokal via Docker Compose).
- **Orchestration**: Docker Compose untuk manajemen multi-container di lingkungan lokal.

## 💻 Menjalankan Secara Lokal
1. Pastikan Docker Desktop sudah berjalan.
2. Clone repository ini.
3. Jalankan perintah di folder utama:
   ```bash
   docker-compose up --build
   Akses Frontend di http://localhost:3000 dan Backend di http://localhost:5000.

☁️ Instruksi Deployment ke GCP
Login & Set Project:

Bash

gcloud auth login
gcloud config set project regal-groove-474008-n6
Deploy Backend: Masuk ke direktori /backend, lalu jalankan:

Bash

gcloud run deploy todo-backend --source . --region asia-southeast2 --allow-unauthenticated
Deploy Frontend: Masuk ke direktori /frontend, lalu jalankan:

Bash

gcloud run deploy todo-frontend --source . --region asia-southeast2 --allow-unauthenticated --port 80
🔗 Live Demo URLs
Frontend: https://todo-frontend-948960808285.asia-southeast2.run.app

Backend: https://todo-backend-948960808285.asia-southeast2.run.app


---

### ✅ Ceklis Terakhir Sebelum Push ke GitHub:
Berdasarkan persyaratan "Yang Harus Diserahkan", pastikan file-file ini ada di VS Code kamu[cite: 1]:
1.  **Application Source Code**: Folder `frontend` dan `backend`[cite: 1, 15, 23].
2.  **Dockerfile(s)**: Ada di dalam folder masing-masing (FE & BE)[cite: 1, 17, 23].
3.  **docker-compose.yaml**: Ada di folder utama (root)[cite: 1, 22, 23].
4.  **README.md**: Gunakan teks di atas[cite: 1].
5.  **cloudbuild.yaml**: *(Opsional)* Karena kamu pakai `--source .`, Cloud Run sudah otomatis membuatkan build pipeline-nya di Cloud Build[cite: 37]. Tapi kalau mau nilai plus, kamu bisa buat file kosong atau biarkan saja karena proses manual gcloud sudah cukup[cite: 30, 37].

**Langkah Selanjutnya:**
Setelah semua file di atas siap di VS Code, lakukan:
1. `git init`
2. `git add .`
3. `git commit -m "Initial commit Pertemuan 7"`
4. `git push origin main`
