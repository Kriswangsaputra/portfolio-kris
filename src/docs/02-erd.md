# Entity-Relationship Diagram (ERD)
**Nama Proyek:** Kris Area  
**Database Engine:** PostgreSQL (Supabase)  
**Versi:** 1.0  

---

## 1. Diagram Relasi Entitas (Physical ERD)

```mermaid
erDiagram
    AUTH_USERS ||--o{ PROJECTS : "manages"
    AUTH_USERS ||--o{ EXPERIENCES : "manages"
    AUTH_USERS ||--o{ GRAPHIC_DESIGNS : "manages"
    AUTH_USERS ||--o{ CERTIFICATIONS : "manages"

    STORAGE_OBJECTS ||--o| PROJECTS : "image_url"
    STORAGE_OBJECTS ||--o| EXPERIENCES : "image_url"
    STORAGE_OBJECTS ||--o| GRAPHIC_DESIGNS : "image_url"
    STORAGE_OBJECTS ||--o| CERTIFICATIONS : "image_and_pdf_url"

    PROJECTS {
        bigint id PK "Identity, Not Null"
        text title "Judul project, Nullable"
        text description "Deskripsi singkat, Nullable"
        text image_url "URL gambar dari Storage, Nullable"
        text link "URL demo atau repository, Nullable"
        boolean is_dummy "Default false, Nullable"
        timestamptz created_at "Default now, Not Null"
    }

    EXPERIENCES {
        bigint id PK "Identity, Not Null"
        text title "Posisi atau jabatan, Not Null"
        text year "Periode tahun, Not Null"
        text description "Rincian tugas, Nullable"
        text company "Nama perusahaan, Not Null"
        boolean is_main "Default false, Nullable"
        text image_url "URL logo perusahaan, Nullable"
        text icon_name "Nama ikon react-icons, Nullable"
        timestamptz created_at "Default now, Not Null"
    }

    GRAPHIC_DESIGNS {
        bigint id PK "Identity, Not Null"
        text title "Label atau nama karya, Nullable"
        text image_url "URL gambar dari Storage, Not Null"
        boolean is_featured "Default false, Nullable"
        timestamptz created_at "Default now, Not Null"
    }

    CERTIFICATIONS {
        bigint id PK "Identity, Not Null"
        text name "Nama sertifikasi, Not Null"
        text pdf_url "URL file PDF, Nullable"
        text image_url "URL thumbnail gambar, Not Null"
        timestamptz created_at "Default now, Not Null"
    }

    AUTH_USERS {
        uuid id PK "Supabase Auth User ID"
        varchar email "Email login admin"
    }

    STORAGE_OBJECTS {
        uuid id PK "Supabase Storage Object ID"
        text bucket_id "portfolio-media"
        text name "Path file media"
    }
```

---

## 2. Penjelasan Kardinalitas & Desain Skema

1. **Entitas Mandiri di Skema `public`:**
   Keempat tabel utama (`projects`, `experiences`, `graphic_designs`, dan `certifications`) dirancang tanpa ketergantungan *Foreign Key* antar-tabel agar setiap modul konten di *front-end* dapat di-query secara independen tanpa operasi `JOIN`.
2. **Pemisahan Kategori Menggunakan Flag Boolean:**
   * **`projects.is_dummy`:** Menggabungkan *Real Project* (`false`) dan *Dummy Project* (`true`) ke dalam satu tabel.
   * **`experiences.is_main`:** Memisahkan posisi utama (`true`) dan posisi pendukung (`false`).
   * **`graphic_designs.is_featured`:** Memfilter karya desain pilihan (`true`) untuk halaman utama dan seluruh data untuk halaman galeri penuh.
3. **Referensi Media Eksternal (`image_url` & `pdf_url`):**
   Kolom media menyimpan string URL publik menuju *bucket* `portfolio-media` di Supabase Storage.
