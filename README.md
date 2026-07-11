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

![Categories](screenshots/categories.png)

Halaman untuk mengelola kategori menu restoran.

Fitur:
- Tambah kategori
- Edit kategori
- Hapus kategori

---

## Menus

![Menus](screenshots/menus.png)

Halaman untuk mengelola data menu restoran.

Fitur:
- Tambah menu
- Edit menu
- Hapus menu
- Upload gambar
- Pencarian menu

---

## Transactions

![Transactions](screenshots/transactions.png)

Halaman utama kasir untuk melakukan transaksi penjualan.

Fitur:
- Memilih menu
- Keranjang belanja
- Mengubah jumlah pesanan
- Menghapus pesanan
- Perhitungan total otomatis
- Pembayaran
- Kembalian

---

## History

![History](screenshots/history.png)

Menampilkan seluruh riwayat transaksi yang telah dilakukan.

Fitur:
- Melihat daftar transaksi
- Detail transaksi
- Hapus transaksi

---

# 🗄️ Database

## categories

| Field | Tipe |
|-------|------|
| id | SERIAL |
| nama_kategori | VARCHAR |
| created_at | TIMESTAMP |

---

## menus

| Field | Tipe |
|-------|------|
| id | SERIAL |
| category_id | INTEGER |
| nama_menu | VARCHAR |
| harga | INTEGER |
| stok | INTEGER |
| gambar | TEXT |
| deskripsi | TEXT |
| created_at | TIMESTAMP |

---

## transactions

| Field | Tipe |
|-------|------|
| id | SERIAL |
| tanggal | TIMESTAMP |
| total | INTEGER |
| bayar | INTEGER |
| kembalian | INTEGER |

---

## transaction_details

| Field | Tipe |
|-------|------|
| id | SERIAL |
| transaction_id | INTEGER |
| menu_id | INTEGER |
| qty | INTEGER |
| harga | INTEGER |
| subtotal | INTEGER |

---

# 🔗 Relasi Database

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

# 📁 Struktur Project

```
sistem-kasir-restoran/
│
├── client/
├── server/
├── database/
│     restoran.sql
├── screenshots/
├── README.md
└── .gitignore
```

---

# 📡 REST API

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

```bash
git clone https://github.com/JohannesTriestanto/sistem-kasir-restoran.git
```

Masuk ke folder project.

```bash
cd sistem-kasir-restoran
```

---

## 2. Menjalankan Backend

Masuk ke folder server.

```bash
cd server
```

Install dependencies.

```bash
npm install
```

Buat file `.env` sesuai konfigurasi database PostgreSQL.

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

Backend berjalan pada:

```
http://localhost:5000
```

---

## 3. Menjalankan Frontend

Buka terminal baru.

Masuk ke folder client.

```bash
cd client
```

Install dependencies.

```bash
npm install
```

Jalankan aplikasi.

```bash
npm run dev
```

Frontend berjalan pada:

```
http://localhost:3000
```

---

# 👨‍💻 Developer

**Johannes Triestanto**

Program Studi Teknik Informatika

Universitas Teknologi Bandung

2026
