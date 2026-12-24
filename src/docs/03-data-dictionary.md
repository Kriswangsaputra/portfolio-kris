# Data Dictionary & Access Control Matrix
**Nama Proyek:** Kris Area  
**Database Engine:** PostgreSQL (Supabase)  
**Versi:** 1.0  

---

## 1. Kamus Data Tabel Database (Skema `public`)

### A. Tabel `projects`
Menyimpan daftar proyek utama (*real project*) maupun proyek latihan/kuliah (*dummy project*).

| Nama Kolom | Tipe Data | Constraint | Default | Deskripsi & Penggunaan |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `bigint` | `PRIMARY KEY`, `NOT NULL`, `IDENTITY` | Auto-increment | Identitas unik tiap baris proyek. |
| `title` | `text` | `NULL` | - | Judul proyek (pengganti `projectTitle`). |
| `description` | `text` | `NULL` | - | Deskripsi singkat fitur dan peran dalam proyek. |
| `image_url` | `text` | `NULL` | - | URL publik gambar pratinjau dari bucket `portfolio-media`. |
| `link` | `text` | `NULL` | - | Tautan eksternal ke *live demo* atau repositori GitHub. |
| `is_dummy` | `boolean` | `NULL` | `false` | Penanda jenis proyek (`false` = Proyek Utama, `true` = Dummy Project). |
| `created_at` | `timestamptz` | `NOT NULL` | `now()` | Waktu pencatatan data dibuat (dengan zona waktu). |

---

### B. Tabel `experiences`
Menyimpan riwayat pengalaman kerja utama (*main job*) dan peran pendukung (*support job*).

| Nama Kolom | Tipe Data | Constraint | Default | Deskripsi & Penggunaan |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `bigint` | `PRIMARY KEY`, `NOT NULL`, `IDENTITY` | Auto-increment | Identitas unik tiap baris pengalaman kerja. |
| `title` | `text` | `NOT NULL` | - | Nama posisi atau jabatan pekerjaan. |
| `year` | `text` | `NOT NULL` | - | Rentang tahun bekerja (contoh: `"2023 - Sekarang"`). |
| `description` | `text` | `NULL` | - | Rincian tugas dan tanggung jawab pekerjaan. |
| `company` | `text` | `NOT NULL` | - | Nama perusahaan atau instansi tempat bekerja. |
| `is_main` | `boolean` | `NULL` | `false` | Penanda posisi (`true` = Main Job, `false` = Support Job). |
| `image_url` | `text` | `NULL` | - | URL publik logo perusahaan atau string nama ikon (`react-icons`). |
| `created_at` | `timestamptz` | `NOT NULL` | `now()` | Waktu pencatatan data dibuat. |
| `icon_name` | `text` | `NULL` | - | Nama ikon react-icons |

---

### C. Tabel `graphic_designs`
Menyimpan katalog karya desain grafis untuk halaman beranda maupun halaman galeri penuh.

| Nama Kolom | Tipe Data | Constraint | Default | Deskripsi & Penggunaan |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `bigint` | `PRIMARY KEY`, `NOT NULL`, `IDENTITY` | Auto-increment | Identitas unik tiap karya desain. |
| `title` | `text` | `NULL` | - | Judul atau label karya untuk memudahkan pengelolaan di Admin. |
| `image_url` | `text` | `NOT NULL` | - | URL publik file gambar desain dari bucket `portfolio-media`. |
| `is_featured` | `boolean` | `NULL` | `false` | Penanda tampil di halaman utama (`true` = Tampil di Beranda, `false` = Hanya di Galeri). |
| `created_at` | `timestamptz` | `NOT NULL` | `now()` | Waktu pencatatan data dibuat. |

---

### D. Tabel `certifications`
Menyimpan daftar sertifikat pelatihan beserta tautan dokumen PDF asli dan gambar pratinjaunya.

| Nama Kolom | Tipe Data | Constraint | Default | Deskripsi & Penggunaan |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `bigint` | `PRIMARY KEY`, `NOT NULL`, `IDENTITY` | Auto-increment | Identitas unik tiap sertifikat. |
| `name` | `text` | `NOT NULL` | - | Nama sertifikasi atau judul pelatihan yang diikuti. |
| `pdf_url` | `text` | `NULL` | - | URL publik file dokumen `.pdf` asli di Supabase Storage. |
| `image_url` | `text` | `NOT NULL` | - | URL publik gambar *thumbnail* (`.jpg`/`.png`) untuk tampilan kartu. |
| `created_at` | `timestamptz` | `NOT NULL` | `now()` | Waktu pencatatan data dibuat. |

---

## 2. Struktur Penyimpanan Media (Supabase Storage)

Seluruh aset media disimpan di dalam **1 Public Bucket** bernama **`portfolio-media`** dengan pembagian direktori (*prefix path*) sebagai berikut:

| Path Folder | Entitas Terkait | Format File yang Diizinkan | Keterangan |
| :--- | :--- | :--- | :--- |
| `projects/` | `projects` | `.png`, `.jpg`, `.jpeg`, `.webp` | Screenshot tampilan website atau aplikasi. |
| `logos/` | `experiences` | `.png`, `.svg`, `.webp` | Logo perusahaan atau instansi. |
| `designs/` | `graphic_designs` | `.png`, `.jpg`, `.jpeg`, `.webp` | Hasil karya desain grafis dan banner promosi. |
| `certificates/` | `certifications` | `.pdf`, `.jpg`, `.png` | Dokumen sertifikat asli (PDF) & pratinjau halaman pertama (JPG/PNG). |

---

## 3. Matriks Hak Akses (Row Level Security / RLS Policy)

Aturan keamanan diterapkan langsung pada level database PostgreSQL dan Supabase Storage untuk memisahkan hak akses pengunjung publik (`anon`) dengan pemilik portofolio (`authenticated`).

### A. Hak Akses Tabel Database
| Tabel | Role `anon` (Pengunjung Publik) | Role `authenticated` (Admin Login) | Keterangan Policy |
| :--- | :--- | :--- | :--- |
| `projects` | `SELECT` | `SELECT`, `INSERT`, `UPDATE`, `DELETE` | Publik hanya baca; Admin akses penuh. |
| `experiences` | `SELECT` | `SELECT`, `INSERT`, `UPDATE`, `DELETE` | Publik hanya baca; Admin akses penuh. |
| `graphic_designs` | `SELECT` | `SELECT`, `INSERT`, `UPDATE`, `DELETE` | Publik hanya baca; Admin akses penuh. |
| `certifications` | `SELECT` | `SELECT`, `INSERT`, `UPDATE`, `DELETE` | Publik hanya baca; Admin akses penuh. |

### B. Hak Akses Storage (`storage.objects` — Bucket `portfolio-media`)
| Operasi | Role `anon` (Pengunjung Publik) | Role `authenticated` (Admin Login) | Keterangan Policy |
| :--- | :--- | :--- | :--- |
| `SELECT` (View/Download) | Diizinkan | Diizinkan | Gambar & PDF dapat dimuat oleh browser pengunjung. |
| `INSERT` (Upload Baru) | Ditolak | Diizinkan | Hanya admin yang dapat mengunggah file baru. |
| `UPDATE` (Timpa File) | Ditolak | Diizinkan | Hanya admin yang dapat memperbarui metadata/file. |
| `DELETE` (Hapus File) | Ditolak | Diizinkan | Hanya admin yang dapat menghapus file dari bucket. |
