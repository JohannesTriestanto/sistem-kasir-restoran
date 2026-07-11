# Restaurant POS System

Aplikasi **Restaurant POS (Point of Sale)** merupakan aplikasi kasir restoran berbasis **Full-Stack Web** yang dibangun menggunakan **Next.js**, **Express.js**, dan **PostgreSQL**. Aplikasi ini membantu kasir dalam mengelola kategori menu, data menu, transaksi penjualan, hingga riwayat transaksi secara efisien.

---

# Deskripsi

Restaurant POS System dikembangkan sebagai aplikasi kasir sederhana yang memiliki satu pengguna (Kasir). Sistem menyediakan fitur CRUD kategori dan menu, transaksi penjualan, perhitungan pembayaran secara otomatis, serta penyimpanan riwayat transaksi ke database PostgreSQL.

---

# Teknologi yang Digunakan

## Frontend
- Next.js
- React.js
- Axios
- CSS

## Backend
- Node.js
- Express.js

## Database
- PostgreSQL

---

# Fitur

- Dashboard
- CRUD Categories
- CRUD Menus
- Upload Gambar Menu
- Pencarian Menu
- Transaksi Penjualan
- Perhitungan Total Otomatis
- Perhitungan Kembalian
- Riwayat Transaksi

---

# Screenshot Aplikasi

## Dashboard

![Dashboard](screenshots/dashboard.png)

Dashboard menampilkan ringkasan informasi seperti jumlah menu, kategori, transaksi, dan pendapatan.

---

## Categories

Halaman **Categories** digunakan untuk mengelola kategori menu restoran. Kasir dapat menambahkan, mengubah, dan menghapus kategori menu yang akan digunakan pada data menu.

### 1. Halaman Categories

![Categories](screenshots/categories1.png)

Menampilkan daftar seluruh kategori menu yang telah tersimpan di dalam database.

---

### 2. Menambah Kategori

![Tambah Categories](screenshots/categories2.png)

Kasir dapat menambahkan kategori baru dengan mengisi nama kategori, kemudian menyimpannya ke dalam database.

---

### 3. Mengubah Kategori

![Edit Categories](screenshots/categories3.png)

Kasir dapat mengubah nama kategori yang sudah ada apabila diperlukan.

---

### 4. Menghapus Kategori

![Delete Categories](screenshots/categories4.png)

Kasir dapat menghapus kategori yang sudah tidak digunakan. Sistem akan menampilkan dialog konfirmasi sebelum data dihapus.

---

## Menus

Halaman **Menus** digunakan untuk mengelola seluruh data menu restoran. Pada halaman ini, kasir dapat menambahkan menu baru, mengubah informasi menu, menghapus menu, mengunggah gambar menu, serta mencari menu berdasarkan nama.

### 1. Halaman Menu

![Halaman Menu](screenshots/menus1.png)

Menampilkan daftar seluruh menu restoran yang telah tersimpan di dalam database beserta informasi kategori, harga, stok, dan aksi yang dapat dilakukan.

---

### 2. Menambahkan Menu

![Tambah Menu](screenshots/menus2.png)

Kasir dapat menambahkan menu baru dengan mengisi data seperti nama menu, kategori, harga, stok, deskripsi, dan gambar menu.

---

### 3. Form Tambah Menu

![Form Tambah Menu](screenshots/menus3.png)

Setelah seluruh data diisi dengan benar, kasir dapat menyimpan data menu sehingga informasi tersebut tersimpan ke dalam database PostgreSQL.

---

### 4. Menu Berhasil Ditambahkan

![Menu Berhasil Ditambahkan](screenshots/menus4.png)

Setelah proses penyimpanan berhasil, menu baru akan muncul pada daftar menu dan siap digunakan pada proses transaksi.

---

### 5. Menghapus Menu

![Hapus Menu](screenshots/menus5.png)

Kasir dapat menghapus menu yang sudah tidak digunakan. Sistem akan menampilkan konfirmasi sebelum data dihapus dari database.

---

### 6. Pencarian Menu

![Pencarian Menu](screenshots/menus6.png)

Kasir dapat mencari menu berdasarkan nama menggunakan kolom pencarian sehingga menu yang diinginkan dapat ditemukan dengan lebih cepat.

---

## 🛒 Transactions

Halaman **Transactions** merupakan halaman utama yang digunakan kasir untuk melakukan proses transaksi penjualan. Kasir dapat memilih menu, menambahkan menu ke dalam keranjang, menghitung total pembayaran secara otomatis, melakukan proses checkout, serta menghasilkan struk pembayaran.

### 1. Halaman Transaksi

![Halaman Transaksi](screenshots/transactions1.png)

Menampilkan daftar seluruh menu yang tersedia beserta keranjang belanja yang akan digunakan untuk melakukan transaksi penjualan.

---

### 2. Menambahkan Menu ke Keranjang

![Tambah Menu ke Keranjang](screenshots/transactions2.png)

Kasir dapat memilih menu yang diinginkan dan menambahkannya ke dalam keranjang. Sistem akan menampilkan jumlah pesanan, subtotal, dan menghitung total pembayaran secara otomatis.

---

### 3. Proses Checkout

![Checkout](screenshots/transactions3.png)

Setelah seluruh pesanan selesai dipilih, kasir dapat menggulir halaman ke bagian bawah untuk mengisi nominal pembayaran, melihat total belanja, menghitung kembalian secara otomatis, kemudian menekan tombol **Checkout** untuk menyelesaikan transaksi.

---

### 4. Struk Pembayaran

![Struk Pembayaran](screenshots/transactions4.png)

Setelah proses checkout berhasil, sistem akan menampilkan struk pembayaran yang berisi nomor transaksi, tanggal transaksi, daftar menu yang dibeli, jumlah (Qty), harga, subtotal, total pembayaran, nominal pembayaran, dan jumlah kembalian.

---

## History

Halaman **History** digunakan untuk menampilkan seluruh riwayat transaksi yang telah dilakukan. Pada halaman ini, kasir dapat melihat daftar transaksi, melihat detail transaksi, serta menghapus riwayat transaksi yang sudah tidak diperlukan.

### 1. Halaman History

![Halaman History](screenshots/history1.png)

Menampilkan daftar seluruh transaksi yang telah tersimpan di dalam database beserta informasi nomor transaksi, tanggal transaksi, total pembayaran, dan aksi yang dapat dilakukan.

---

### 2. Detail Transaksi

![Detail Transaksi](screenshots/history2.png)

Kasir dapat melihat detail transaksi yang dipilih. Halaman ini menampilkan informasi lengkap seperti nomor transaksi, tanggal transaksi, daftar menu yang dibeli, jumlah (Qty), harga, subtotal, total pembayaran, nominal pembayaran, dan jumlah kembalian.

---

### 3. Menghapus Riwayat Transaksi

![Hapus Riwayat Transaksi](screenshots/history3.png)

Kasir dapat menghapus data transaksi yang sudah tidak diperlukan. Sistem akan menampilkan dialog konfirmasi sebelum data transaksi dihapus dari database.

---

# Database

## categories

| Field | Tipe |
|-------|------|
| id | INTEGER |
| nama_kategori | VARCHAR |
| created_at | TIMESTAMP |

---

## menus

| Field | Tipe |
|-------|------|
| id | INTEGER |
| category_id | INTEGER |
| nama_menu | VARCHAR |
| harga | NUMERIC |
| stok | INTEGER |
| gambar | VARCHAR |
| deskripsi | TEXT |
| created_at | TIMESTAMP |

---

## transactions

| Field | Tipe |
|-------|------|
| id | INTEGER |
| tanggal | TIMESTAMP |
| total | NUMERIC |
| bayar | NUMERIC |
| kembalian | NUMERIC |

---

## transaction_details

| Field | Tipe |
|-------|------|
| id | INTEGER |
| transaction_id | INTEGER |
| menu_id | INTEGER |
| qty | INTEGER |
| harga | NUMERIC |
| subtotal | NUMERIC |

---

# Relasi Database

```
categories
      │
      ▼
menus
      │
      ▼
transaction_details
      ▲
      │
transactions
```

---

# REST API

## Categories

| Method | Endpoint |
|---------|----------|
| GET | /api/categories |
| POST | /api/categories |
| PUT | /api/categories/:id |
| DELETE | /api/categories/:id |

---

## Menus

| Method | Endpoint |
|---------|----------|
| GET | /api/menus |
| POST | /api/menus |
| PUT | /api/menus/:id |
| DELETE | /api/menus/:id |

---

## Transactions

| Method | Endpoint |
|---------|----------|
| GET | /api/transactions |
| POST | /api/transactions |
| GET | /api/transactions/:id |
| DELETE | /api/transactions/:id |

---

# ▶️ Cara Menjalankan Project

## 1. Clone Repository

Clone repository dari GitHub.

```bash
git clone https://github.com/JohannesTriestanto/sistem-kasir-restoran.git
```

Masuk ke folder project.

```bash
cd sistem-kasir-restoran
```

---

## 2. Membuat Database PostgreSQL

Buka PostgreSQL menggunakan **pgAdmin** atau aplikasi database lainnya.

Buat database baru dengan nama:

```
restaurant_pos
```

---

## 3. Import Database

Import file database yang telah disediakan pada folder:

```
database/restaurant_pos.sql
```

Melalui pgAdmin:

1. Pilih database **restaurant_pos**.
2. Klik kanan **Query Tool**.
3. Buka file:

```
database/restaurant_pos.sql
```

4. Jalankan (Execute) script SQL untuk membuat seluruh tabel dan data awal.

---

## 4. Menjalankan Backend

Masuk ke folder **server**.

```bash
cd server
```

Install seluruh dependency.

```bash
npm install
```

Buat file **.env** sesuai konfigurasi PostgreSQL.

Contoh:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_password
DB_NAME=restaurant_pos
PORT=5000
```

Jalankan backend.

```bash
npm start
```

Backend akan berjalan pada:

```
http://localhost:5000
```

---

## 5. Menjalankan Frontend

Buka terminal baru.

Masuk ke folder **client**.

```bash
cd client
```

Install seluruh dependency.

```bash
npm install
```

Jalankan aplikasi.

```bash
npm run dev
```

Frontend akan berjalan pada:

```
http://localhost:3000
```

---

## 6. Mengakses Aplikasi

Buka browser, kemudian akses:

```
http://localhost:3000
```

Aplikasi Restaurant POS siap digunakan.

---

# Developer

**Johannes Triestanto**

Program Studi Teknik Informatika

Universitas Teknologi Bandung

2026
