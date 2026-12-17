# Project Requirement Specification
**Nama Proyek:** Kris Area
**Versi:** 1.0
**Tanggal:** 15 Desember 2026

## 1. Gambaran Umum & Tujuan (Overview)
- **Latar Belakang:** Aplikasi ini dibuat sebagai portal pribadi untuk manajemen aktivitas Kris Wangsa Putra. per saat ini {proyek Versi 1.0} akan didevelop mulai dari landing page portfolio. dan untuk jangka panjang akan menjadi portal untuk monitoring semua aktvitas.
- **Tujuan Utama:** Portal monitoring aktivitas pribadi
- **Tech Stack:** React (Vite), React Js, Tailwind CSS, Supabase (Postgree SQL & Auth)

## 2. Daftar Aktor / Pengguna (User Roles)
| Nama Role | Deskripsi | Hak Akses Utama |
| :--- | :--- | :--- |
| Admin | Pemilik Sistem | Semua Akses Sistem |
| Guest | Pengunjung Umum | Hanya melihat halaman publik |

## 3. Kebutuhan Fungsional (Functional Requirements)
*Gunakan format User Story: "Sebagai [Role], saya ingin [Aksi/Fitur], agar [Tujuan]."*

### Modul A: Halaman Publik
- [ ] **Profil & Informasi Statis:** Sebagai Visitor, saya dapat melihat informasi profil diri, daftar keahlian (skills), tautan media sosial/kontak, serta navigasi halaman yang diambil dari konfigurasi statis aplikasi.
- [ ] **Pengalaman Kerja (experiences):** Sebagai Visitor, saya dapat melihat posisi pekerjaan utama (Main Job) beserta logo perusahaan, dan daftar posisi pendukung (Support Jobs) beserta tahun menjabat dan deskripsi tugasnya.
- [ ] **Daftar Project (projects):** Sebagai Visitor, saya dapat melihat daftar Real Projects (proyek profesional/perusahaan) dan Dummy Projects (proyek latihan/kuliah) secara terpisah, lengkap dengan gambar pratinjau, deskripsi, dan tautan eksternal (live demo / GitHub).
- [ ] **Galeri Desain Grafis (graphic_designs):** Sebagai Visitor, saya dapat melihat kurasi karya desain grafis pilihan (Featured Designs) di halaman utama, serta mengakses halaman galeri penuh untuk melihat keseluruhan koleksi karya desain.
- [ ] **Sertifikat & Pelatihan (certifications):** Sebagai Visitor, saya dapat melihat daftar sertifikat pelatihan dalam bentuk gambar thumbnail dan mengunduh atau membuka versi dokumen PDF aslinya.

### Modul B: Administrator Area
- [ ] **Autentikasi & Proteksi Rute:** 
    - [ ] Sebagai Admin, saya dapat masuk (login) menggunakan email dan kata sandi, serta keluar (logout) dari sesi.
    - [ ] Halaman /admin wajib terproteksi sehingga pengunjung yang belum login otomatis diarahkan (redirect) ke halaman /login.
- [ ] **Manajemen Pengalaman Kerja (CRUD):**
    - [ ] Sebagai Admin, saya dapat menambah, mengubah, menghapus data pengalaman kerja, mengunggah logo perusahaan (atau memilih ikon), serta menandai apakah posisi tersebut merupakan pekerjaan utama (is_main).
- [ ] **Manajemen Project (CRUD):**
    - [ ] Sebagai Admin, saya dapat menambah, mengubah, dan menghapus data project, mengunggah gambar thumbnail project, serta menentukan statusnya (is_dummy: proyek nyata atau latihan).
- [ ] **Manajemen Galeri Desain Grafis (CRUD):**
    - [ ] Sebagai Admin, saya dapat mengunggah karya desain baru (gambar), menghapus karya lama, serta mengatur penanda tampil di halaman depan (is_featured).
- [ ] **Manajemen Sertifikat & Pelatihan (CRUD):**
    - [ ] Sebagai Admin, saya dapat menambah, mengubah, dan menghapus data sertifikat dengan mengunggah dua jenis file sekaligus: gambar pratinjau (JPG/PNG) dan dokumen sertifikat (PDF).

### Modul C: Modul yang akan di develop dalam jangka panjang
- [ ] **Monitoring Daily:**
    - [ ] Monitoring keuangan
    - [ ] Monitoring daily task
    - [ ] Monitoring kesehatan (Gym).
    
Dan akan didetailkan secara bertahap setelah menemukan modul modul yang diperlukan

## 4. Kebutuhan Data & Media (Data & Asset Scope)
- **Data Dinamis (Disimpan di Database Supabase):**
  - `projects`: Menyimpan data proyek utama dan proyek latihan (*dummy project*) beserta tautan dan status kategorinya.
  - `experiences`: Menyimpan riwayat pengalaman kerja utama (*main job*) dan peran pendukung (*support job*).
  - `graphic_designs`: Menyimpan daftar karya desain grafis beserta penanda tampil di halaman depan (*featured*).
  - `certifications`: Menyimpan daftar sertifikat pelatihan beserta tautan dokumen dan gambar pratinjaunya.
- **Data Statis (Disimpan di Kode / `src/data.js`):**
  - `navLinks`: Struktur menu navigasi halaman utama.
  - `keahlian`: Daftar keahlian teknis dan desain beserta referensi komponen ikon (`react-icons`).
  - `Kontak`: Informasi kontak pribadi dan tautan akun media sosial.
  - `auroraConfig`: Parameter animasi visual latar belakang halaman.
- **File / Media (Disimpan di Supabase Storage - Bucket `portfolio-media`):**
  - **Gambar Pratinjau Proyek & Karya Desain:** Format `.png`, `.jpg`, `.jpeg`, `.webp` (batas ukuran disarankan maks. 2 MB per file).
  - **Logo Perusahaan:** Format `.png` atau `.svg` untuk bagian pengalaman kerja.
  - **Berkas Sertifikat:** Format `.pdf` untuk dokumen sertifikat asli dan `.jpg`/`.png` untuk gambar *thumbnail*.

_`Note` : Data statis dapat berubah menyesuaikan kebutuhan, bisa jadi data statis akan dimasukan ke data dinamis tergantung kompleksitas data dan intensitas perubahan data nya_

## 5. Kebutuhan Non-Fungsional (Non-Functional Requirements)
- **Keamanan Akses Data:** Seluruh operasi penulisan (Insert, Update, Delete) di database dan storage wajib divalidasi di tingkat server menggunakan Row Level Security (RLS) Supabase, bukan hanya disembunyikan di antarmuka React.
- **Integritas Media:** Setiap penghapusan data konten yang memiliki file gambar/PDF di dashboard admin disarankan turut menghapus file fisiknya di Supabase Storage agar tidak menyisakan orphan files (file sampah) yang memenuhi kuota.
- **Performa, Responsivitas & UI:** Pengambilan data dilakukan secara asinkron dengan indikator loading state agar tampilan antarmuka tetap responsif baik di desktop maupun perangkat seluler.
- **Batasan (Out of Scope) :**
Fitur yang belum dibuat dalam versi 1.0 ini adalah :
    - Multi User Admin
    - Kris Area : Monitoring Keuangan
    - Kris Area : Monitoring Daily Task
    - Kris Area : Monitoring Kesehatan
    - Guest Komentar
