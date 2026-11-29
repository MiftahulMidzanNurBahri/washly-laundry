# Panduan Database Washly

Dokumen ini menjelaskan database MySQL yang digunakan oleh Washly Laundry Management System serta cara menjalankannya melalui XAMPP dan phpMyAdmin.

## 1. Kesesuaian dengan tugas dan proposal

Database ini mendukung kebutuhan sumatif Pemrograman Web:

- MySQL dengan lima tabel yang saling berelasi.
- Primary key dan foreign key pada relasi utama.
- Registrasi dan login pengguna.
- Dua level akses: `customer` dan `admin`.
- Penyimpanan password dalam bentuk hash melalui backend PHP.
- Modul pesanan dengan operasi create, read, update status, dan delete terbatas.
- Histori perubahan status pesanan.
- File ekspor SQL yang dapat diimpor ulang ke MySQL.

Database mengikuti alur bisnis pada proposal:

`Menunggu Penyerahan -> Diproses -> Siap Diambil -> Diambil`

## 2. Struktur file

File SQL utama berada di:

```text
washly-backend/database/washly.sql
```

Konfigurasi koneksi PHP berada di:

```text
washly-backend/backend/config/database.php
```

## 3. Struktur tabel

| Tabel | Fungsi |
|---|---|
| `users` | Menyimpan data pelanggan dan admin serta level aksesnya. |
| `services` | Menyimpan katalog layanan laundry dan tarifnya. |
| `scents` | Menyimpan pilihan parfum dan harga tambahannya. |
| `orders` | Menyimpan pesanan, berat, biaya, metode penyerahan, dan status. |
| `order_status_history` | Menyimpan riwayat perubahan status setiap pesanan. |

Relasi database:

```text
users 1 --- N orders
services 1 --- N orders
scents 1 --- N orders
orders 1 --- N order_status_history
users 1 --- N order_status_history
```

Kolom snapshot pada `orders` menyimpan nama layanan, harga layanan, nama parfum, dan harga parfum ketika pesanan dibuat. Dengan demikian, riwayat biaya tidak berubah ketika katalog diubah di kemudian hari.

## 4. Instalasi dengan XAMPP

1. Pastikan folder proyek berada di:

   ```text
   C:\xampp\htdocs\washly-laundry
   ```

2. Buka **XAMPP Control Panel**.
3. Jalankan **Apache** dan **MySQL**.
4. Buka phpMyAdmin melalui:

   ```text
   http://localhost/phpmyadmin
   ```

5. Pilih menu **Import**.
6. Pilih file:

   ```text
   C:\xampp\htdocs\washly-laundry\washly-backend\database\washly.sql
   ```

7. Biarkan format file tetap `SQL`, lalu klik **Import** atau **Go**.
8. Pastikan database `washly_laundry` terbentuk.
9. Buka database tersebut dan pastikan lima tabel berikut tersedia:

   - `users`
   - `services`
   - `scents`
   - `orders`
   - `order_status_history`

## 5. Konfigurasi koneksi PHP

Konfigurasi default XAMPP sudah digunakan oleh aplikasi:

```php
host     = 127.0.0.1
port     = 3306
database = washly_laundry
username = root
password = kosong
```

Jika konfigurasi MySQL XAMPP berbeda, ubah file `backend/config/database.php` atau gunakan environment variable berikut:

```text
DB_HOST
DB_PORT
DB_NAME
DB_USER
DB_PASS
```

## 6. Akun admin dan pelanggan

SQL menyediakan akun admin untuk pengujian lokal:

```text
Email    : admin@washly.id
Password : admin123
Role     : admin
```

Pelanggan dibuat melalui halaman registrasi dan otomatis mendapat role `customer`.

Jangan menyimpan password biasa di kolom `password_hash`. Password harus dibuat melalui `password_hash()` di PHP.

## 7. Cara kerja level akses

Saat login, backend membaca `role` dari tabel `users` dan menyimpannya ke PHP session.

- `customer` dapat membuat dan melihat pesanan miliknya sendiri.
- `admin` dapat melihat seluruh pesanan, memperbarui status, melihat metrik, dan menghapus pesanan yang masih berstatus `Menunggu Penyerahan`.

Pembatasan dilakukan di backend, sehingga mengubah pilihan role di browser tidak dapat memberikan akses admin.

## 8. Pengujian database di phpMyAdmin

Pilih database `washly_laundry`, buka tab **SQL**, lalu jalankan query berikut:

```sql
SELECT id, name, email, role FROM users;
SELECT id, name, unit, price, is_active FROM services ORDER BY sort_order;
SELECT id, name, price, is_active FROM scents;
SELECT id, order_code, customer_id, status, actual_weight, final_cost
FROM orders ORDER BY created_at DESC;
SELECT order_id, status, changed_by, created_at
FROM order_status_history ORDER BY created_at DESC;
```

Untuk memastikan relasi foreign key aktif:

```sql
SELECT
  TABLE_NAME,
  CONSTRAINT_NAME,
  COLUMN_NAME,
  REFERENCED_TABLE_NAME,
  REFERENCED_COLUMN_NAME
FROM information_schema.KEY_COLUMN_USAGE
WHERE TABLE_SCHEMA = 'washly_laundry'
  AND REFERENCED_TABLE_NAME IS NOT NULL;
```

## 9. Menjalankan aplikasi

Setelah Apache dan MySQL aktif, buka:

```text
http://localhost/washly-laundry/
```

Login admin dapat digunakan untuk membuka dashboard admin. Pelanggan dapat melakukan registrasi melalui halaman registrasi.

Pastikan frontend sudah menggunakan backend PHP, bukan Demo Mode. Pengaturan tersebut berada di `js/config.js` pada bagian `BACKEND.DEFAULT_DEMO_MODE`.

## 10. Masalah umum

### Database tidak ditemukan

Pastikan nama database di phpMyAdmin adalah `washly_laundry` dan sama dengan konfigurasi PHP.

### Access denied for user root

Periksa username dan password MySQL pada `backend/config/database.php`.

### Could not find driver atau pdo_mysql

Buka `C:\xampp\php\php.ini`, aktifkan ekstensi berikut dengan menghapus tanda titik koma di depannya:

```ini
extension=pdo_mysql
```

Simpan file, lalu restart Apache dari XAMPP.

### Login admin gagal

Pastikan seed akun admin sudah berhasil diimpor dan password yang digunakan adalah `admin123`. Untuk penggunaan publik, segera ganti password tersebut.

### Data frontend masih berupa data demo

Ubah `DEFAULT_DEMO_MODE` menjadi `false`, pastikan Apache dan MySQL aktif, kemudian lakukan login ulang.

## 11. File yang berkaitan

- `database/washly.sql` — struktur dan seed database.
- `backend/config/database.php` — konfigurasi koneksi PDO.
- `backend/api/auth/login.php` — proses login.
- `backend/api/auth/register.php` — proses registrasi pelanggan.
- `backend/api/orders/create.php` — pembuatan pesanan.
- `backend/api/orders/update-status.php` — penimbangan dan perubahan status.
- `docs/ERD.md` — diagram relasi database.
