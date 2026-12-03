# Washly Laundry — Dokumentasi Frontend Aplikasi Web

Dokumen ini menjelaskan implementasi kode frontend pada aplikasi web **Washly Laundry**, meliputi teknologi yang digunakan, struktur folder, fungsi komponen utama, alur navigasi, pengelolaan state, komunikasi ke endpoint API yang tersedia, serta cara menjalankan aplikasi secara lokal.

---

## 1. Project Overview

**Washly Laundry** adalah aplikasi web pemesanan penjemputan dan pelacakan status cucian laundry kiloan maupun satuan dengan dua peran pengguna:
- **Pelanggan (`customer`):** Mendaftar akun, masuk ke sistem, memilih paket layanan laundry untuk dijemput kurir, memantau perkembangan tahapan pengerjaan cucian (`Menunggu Penyerahan` → `Diproses` → `Siap Diambil` → `Diambil`), melihat riwayat transaksi beserta filter/pencarian, mencetak nota, dan melihat informasi profil akun.
- **Admin Outlet (`admin`):** Masuk ke panel administrasi, memantau metrik jumlah pesanan, mengelola antrean cucian yang perlu ditimbang, menginput berat aktual pakaian untuk menghitung biaya akhir secara otomatis, memperbarui status pesanan secara berurutan sesuai SOP, memfilter/mencari pesanan, serta menghapus pesanan yang masih berstatus `Menunggu Penyerahan`.

---

## 2. Teknologi Frontend yang Digunakan

Frontend dibangun secara *zero-framework* tanpa *bundler* maupun pustaka eksternal:
- **PHP (View Templates & Partials):** Merender struktur halaman HTML, menyatukan *header*/*sidebar*/*scripts* bersama, melakukan *escaping* output (`htmlspecialchars`), dan membaca sesi aktif awal (`WASHLYSESSID`).
- **HTML5 Semantik:** Struktur form, tabel transaksi, *card*, dan *landmark* halaman (`header`, `nav`, `main`, `aside`, `footer`).
- **CSS3 Native (Modular):** Desain dasar dengan satu warna utama (`#39345E`), latar belakang abu-abu terang/putih polos, font `Arial`, *border* `1px solid`, tabel bergaris penuh, serta *media queries* responsif untuk desktop, tablet, dan ponsel.
- **Vanilla JavaScript (ES6+):** Pengelolaan interaksi DOM, validasi form sisi klien, pemformatan mata uang Rupiah dan tanggal Indonesia, *toast* notifikasi, serta komunikasi HTTP asinkron menggunakan `fetch()` API.

*(Tidak menggunakan React, Vue, Bootstrap, Tailwind CSS, jQuery, Node.js runtime, ataupun npm packages.)*

---

## 3. Struktur Folder Frontend

```text
washly-laundry/
├── index.php                       # Entry point aplikasi (redirect otomatis ke login.php atau dashboard.php)
├── login.php                       # Halaman login terpadu (pelanggan & admin)
├── register.php                    # Halaman registrasi akun pelanggan baru
│
├── includes/                       # Partial template PHP yang dipakai lintas halaman
│   ├── bootstrap.php               # Inisialisasi session PHP & helper washly_e()
│   ├── head.php                    # Dokumen <head> & pemuatan CSS modular ber-cache-busting
│   ├── customer-header.php         # Navbar atas untuk seluruh halaman pelanggan
│   ├── admin-sidebar.php           # Sidebar navigasi kiri untuk halaman admin
│   ├── admin-topbar.php            # Bar atas halaman admin (judul halaman, menu toggle, info akun)
│   └── scripts.php                 # Pemuatan berurutan seluruh script JS frontend
│
├── customer/                       # Halaman Portal Pelanggan
│   ├── dashboard.php               # Ringkasan jumlah pesanan, form cek kode nota, pesanan aktif & 5 pesanan terakhir
│   ├── order.php                   # Form pembuatan pesanan baru (pilih layanan, alamat jemput, ringkasan tarif)
│   ├── order-detail.php            # Detail pesanan, tahapan status 4 langkah, rincian biaya, salin kode & cetak nota
│   ├── history.php                 # Tabel riwayat pesanan pelanggan dengan filter status & pencarian teks
│   └── profile.php                 # Halaman informasi profil akun pelanggan
│
├── admin/                          # Halaman Panel Admin Outlet
│   ├── dashboard.php               # Ringkasan 4 metrik pesanan, antrean penimbangan & tabel pesanan terbaru
│   ├── orders.php                  # Tabel seluruh pesanan dengan filter status, dropdown layanan, pencarian & hapus
│   └── order-detail.php            # Form input berat timbangan aktual, kalkulasi biaya, transisi status SOP & hapus
│
├── css/                            # Stylesheet Modular
│   ├── reset.css                   # Normalisasi margin, padding, box-sizing & elemen dasar
│   ├── global.css                  # Variabel satu warna utama (#39345E), ukuran teks & utilitas layout
│   ├── components.css              # Komponen tombol, card, form input, badge status, tabel, stepper, timeline & toast
│   ├── auth.css                    # Tata letak kartu halaman login & registrasi
│   ├── customer.css                # Styling navbar pelanggan, ringkasan dashboard & pilihan paket layanan
│   ├── admin.css                   # Styling layout sidebar admin, topbar, metrik & panel penimbangan
│   └── responsive.css              # Aturan responsif layar <= 960px, <= 768px, dan <= 480px
│
├── js/                             # Modul JavaScript Frontend
│   ├── config.js                   # Konstanta aplikasi, daftar paket layanan, aturan transisi status & flag mode API
│   ├── mock-data.js                # Data cadangan awal khusus untuk mode simulasi lokal (Demo Mode)
│   ├── validators.js               # Fungsi validasi email, nomor telepon Indonesia, panjang teks & sanitasi HTML
│   ├── api.js                      # Adapter komunikasi API terpusat (fetch ke backend PHP & fallback Demo Mode)
│   ├── app.js                      # Helper UI: format Rupiah, tanggal Indonesia, badge status, toast & modal
│   ├── navigation.js               # Sinkronisasi sesi header, menu mobile, sidebar admin, highlight menu aktif & logout
│   ├── auth.js                     # Penanganan form login, registrasi, toggle kata sandi & redirect parameter
│   ├── customer.js                 # Pengendali data & interaksi seluruh halaman di folder customer/
│   └── admin.js                    # Pengendali data, filter, hapus pesanan & penimbangan di folder admin/
│
├── docs/                           # Dokumentasi spesifikasi kontrak API & panduan arsitektur frontend
│   ├── API_CONTRACT.md
│   └── FRONTEND_GUIDE.md
└── README.md                       # Dokumentasi ini
```

*(Catatan: Direktori `washly-backend/` di dalam repositori menyimpan implementasi endpoint PHP Native dan file skema MySQL yang diakses oleh frontend).*

---

## 4. Penjelasan Fungsi Folder dan Komponen Utama

- **`includes/`:** Menghindari duplikasi markup HTML pada *header*, `<head>`, *sidebar*, dan urutan pemuatan `<script>`. `includes/head.php` dan `includes/scripts.php` otomatis menyertakan parameter versi (`?v=filemtime`) pada seluruh aset CSS dan JS agar browser selalu memuat versi terbaru.
- **`css/`:** Dipisahkan berdasarkan cakupan tanggung jawab dengan desain dasar satu warna utama (`#39345E`) dan latar abu-abu terang/putih polos. Setiap halaman memuat `reset.css`, `global.css`, `components.css`, satu file spesifik area (`auth.css`, `customer.css`, atau `admin.css`), lalu ditutup oleh `responsive.css`.
- **`js/api.js` (`window.WashlyAPI`):** Satu-satunya pintu keluar-masuk data pada sisi klien. Menangani *serialization* JSON, pengiriman *cookie* sesi (`credentials: 'include'`), pembongkaran amplop respons `{ success, message, data }`, serta normalisasi nama atribut *camelCase* / *snake_case*.
- **`js/app.js` (`window.WashlyApp`):** Menyediakan utilitas tampilan lintas halaman seperti `formatRupiah()`, `formatDateIndo()`, `renderStatusBadge()`, dan `showToast()`.
- **Komponen UI Utama (`css/components.css`):**
  - **`.stepper`:** Menampilkan 4 kotak tahapan pengerjaan cucian (`Tahap 1` s.d. `Tahap 4`) beserta penanda tahap selesai dan tahap aktif.
  - **`.data-table`:** Tabel standar berbatas garis untuk daftar pesanan pelanggan maupun admin.
  - **`.toast`:** Kotak pemberitahuan umpan balik (*success*, *error*, *warning*, *info*) di pojok kanan atas layar.

---

## 5. Routing dan Navigasi Aplikasi

Aplikasi menggunakan *Multi-Page Routing* berbasis file `.php` yang dilayani langsung oleh server web:

| Halaman / Route | Hak Akses | Fungsi & Alur Navigasi |
|---|---|---|
| `index.php` | Publik (Router) | Halaman pintu masuk aplikasi tanpa *landing page*: langsung mengalihkan ke `admin/dashboard.php` atau `customer/dashboard.php` bila sesi aktif, atau ke `login.php` bila belum login. |
| `login.php` | Tamu (Redirect otomatis jika sudah login) | Menerima email & kata sandi. Setelah autentikasi berhasil, mengarahkan `admin` ke `admin/dashboard.php`, `customer` ke `customer/dashboard.php`, atau ke halaman tujuan pada parameter `?redirect=...`. |
| `register.php` | Tamu (Redirect otomatis jika sudah login) | Mendaftarkan akun pelanggan baru dan langsung mengarahkan ke `customer/dashboard.php`. |
| `customer/dashboard.php` | `customer` | Menampilkan total pesanan per kategori status, form cek kode nota, kartu pesanan aktif, dan 5 pesanan terbaru. |
| `customer/order.php` | `customer` | Memilih paket layanan (mendukung pra-pilih dari `?service=<id>`), mengisi alamat jemput & catatan, lalu mengalihkan ke `customer/order-detail.php?id=<kode>` setelah berhasil dibuat. |
| `customer/history.php` | `customer` | Menampilkan seluruh pesanan pelanggan dengan tombol filter status dan kolom pencarian langsung. |
| `customer/order-detail.php?id=<kode>` | `customer` (atau publik saat Demo Mode) | Menampilkan rincian pesanan, tahapan status, rincian biaya, riwayat aktivitas, tombol salin kode, dan cetak nota (`window.print()`). Jika tamu mengakses saat mode backend aktif, pengguna diarahkan login terlebih dahulu dengan `?redirect=...`. |
| `customer/profile.php` | `customer` | Menampilkan informasi nama, email, nomor telepon, dan alamat akun yang sedang login. |
| `admin/dashboard.php` | `admin` | Menampilkan 4 metrik ringkasan, daftar antrean penimbangan (`Menunggu Penyerahan`), dan pesanan terbaru. |
| `admin/orders.php` | `admin` | Menampilkan seluruh pesanan masuk dengan filter tab status, filter dropdown layanan, pencarian teks, dan tombol hapus untuk pesanan yang belum diproses. |
| `admin/order-detail.php?id=<kode>` | `admin` | Menginput berat aktual (dikunci otomatis setelah melewati `Menunggu Penyerahan`), memilih status SOP berikutnya, menambah catatan petugas, atau menghapus pesanan berstatus `Menunggu Penyerahan`. |

Penjaga akses sisi klien (`ensureCustomerSession` di `js/customer.js` dan `ensureAdminSession` di `js/admin.js`) bekerja bersama verifikasi sesi server (`GET /auth/me.php`) agar pengguna yang belum login diarahkan ke `login.php` dan pengguna dengan peran berbeda diarahkan ke dashboard yang sesuai.

---

## 6. Pengelolaan State dan Data

Karena aplikasi berarsitektur multi-halaman tanpa *state library* eksternal, state dikelola secara terukur melalui tiga mekanisme:

1. **Sesi Autentikasi (`PHP Session` + `sessionStorage`):**
   - Saat menggunakan backend PHP (`DEFAULT_DEMO_MODE: false`), sumber kebenaran sesi berada pada *cookie* `HttpOnly` `WASHLYSESSID` di server.
   - Fungsi `WashlyAPI.ensureSession()` memanggil `GET /auth/me.php` satu kali per pemuatan halaman untuk memvalidasi sesi aktif dan menyelaraskan profil pengguna non-sensitif (`id`, `name`, `email`, `phone`, `address`, `role`) ke `sessionStorage` (`washly_current_user`). Dengan demikian sesi tetap konsisten saat membuka tab baru maupun saat sesi server kedaluwarsa.
2. **State Simulasi Lokal (`localStorage`):**
   - `washly_demo_mode_v2`: Menyimpan flag opsional apabila pengguna mengaktifkan mode simulasi lokal dari konsol.
   - `washly_users_store_v1` & `washly_orders_store_v2`: Hanya dipakai saat *Demo Mode* aktif sebagai penyimpanan simulasi pengganti database.
3. **State Halaman di Memori (DOM & Variabel Modul):**
   - Filter status aktif, pilihan dropdown layanan, kata kunci pencarian, serta kalkulasi estimasi biaya timbangan dikelola langsung di dalam memori skrip halaman (`customer.js` dan `admin.js`) dan merender ulang tabel/elemen terkait secara reaktif.

---

## 7. Komunikasi Frontend dengan API yang Tersedia

Secara bawaan, `WASHLY_CONFIG.BACKEND.DEFAULT_DEMO_MODE` bernilai `false` sehingga frontend berkomunikasi langsung ke endpoint PHP di `./washly-backend/backend/api` (atau `../washly-backend/backend/api` dari subdirektori `customer/` dan `admin/`):

| Modul Frontend (`WashlyAPI`) | Method & Endpoint | Digunakan Pada Halaman | Keterangan |
|---|---|---|---|
| `auth.login()` | `POST /auth/login.php` | `login.php` | Mengirim email & kata sandi, menerima profil pengguna & membuat sesi PHP. |
| `auth.register()` | `POST /auth/register.php` | `register.php` | Mendaftarkan akun pelanggan baru dan mengaktifkan sesi login. |
| `auth.logout()` | `POST /auth/logout.php` | Seluruh header/sidebar | Menghapus sesi PHP di server dan membersihkan `sessionStorage`. |
| `auth.me()` / `ensureSession()` | `GET /auth/me.php` | Seluruh halaman | Memeriksa dan menyinkronkan sesi pengguna yang sedang aktif. |
| `services.list()` | `GET /services/list.php` | `customer/order.php`, `admin/orders.php` | Memuat daftar paket layanan laundry aktif beserta tarif dan durasi. |
| `orders.create()` | `POST /orders/create.php` | `customer/order.php` | Membuat pesanan baru dengan status awal `Menunggu Penyerahan`. |
| `orders.listCustomerOrders()` | `GET /orders/customer.php` | `customer/dashboard.php`, `customer/history.php` | Mengambil seluruh pesanan milik pelanggan yang sedang login. |
| `orders.getById()` | `GET /orders/detail.php?id=<kode>` | `customer/order-detail.php`, `admin/order-detail.php` | Mengambil detail pesanan beserta riwayat perubahan status (`timeline`). |
| `orders.listAdminOrders()` | `GET /orders/admin.php` | `admin/dashboard.php`, `admin/orders.php` | Mengambil daftar pesanan untuk admin (mendukung query `search`, `status`, `serviceId`). |
| `orders.updateWeightAndStatus()` | `POST /orders/update-status.php` | `admin/order-detail.php` | Menyimpan berat aktual timbangan, menghitung biaya final, dan memajukan status SOP. |
| `orders.delete()` | `DELETE /orders/delete.php?id=<kode>` | `admin/dashboard.php`, `admin/orders.php`, `admin/order-detail.php` | Menghapus pesanan yang masih berstatus `Menunggu Penyerahan`. |
| `orders.getMetrics()` | `GET /orders/metrics.php` | `admin/dashboard.php` | Mengambil ringkasan jumlah pesanan per status untuk kartu metrik admin. |

Seluruh respons JSON dari backend mengikuti format standar `{ "success": boolean, "message": string, "data": any }`. Apabila `success` bernilai `false` atau kode HTTP bukan `2xx`, `js/api.js` melempar `Error` berisi pesan dari server untuk ditampilkan melalui komponen *toast* atau pesan kesalahan pada halaman.

---

## 8. Cara Instalasi Dependency

Frontend Washly **tidak memiliki dependency pihak ketiga** (tidak memerlukan `npm install`, `composer install`, maupun proses kompilasi/*build*).

Persyaratan perangkat lunak pada komputer lokal:
1. **PHP 8.0+** (dengan ekstensi `pdo_mysql` aktif apabila terhubung ke backend MySQL).
2. **Web Server Lokal** seperti **XAMPP** atau **Laragon** (Apache + MySQL), atau *PHP Built-in Web Server* untuk pengujian antarmuka.
3. **Browser Web Modern** (Chrome, Edge, Firefox, atau Safari).

---

## 9. Cara Menjalankan Frontend secara Lokal

### A. Menjalankan Terintegrasi dengan XAMPP (Apache + MySQL)
1. Letakkan folder `washly-laundry` di dalam direktori `htdocs` XAMPP (contoh: `C:\xampp\htdocs\washly-laundry` atau `C:\xampp\htdocs\washly2\washly-laundry`).
2. Jalankan **Apache** dan **MySQL** melalui **XAMPP Control Panel**.
3. Pastikan database `washly_laundry` sudah diimpor dari file `washly-backend/database/washly.sql` melalui `http://localhost/phpmyadmin`.
4. Buka browser dan akses URL sesuai lokasi folder di `htdocs`, misalnya:
   - `http://localhost/washly-laundry/` atau `http://localhost/washly2/washly-laundry/`
5. Untuk pengujian cepat:
   - **Akun Admin bawaan SQL:** `admin@washly.id` / kata sandi `admin123`
   - **Akun Pelanggan:** daftar baru melalui halaman `register.php`

### B. Menjalankan dengan PHP Built-in Server (Mode Simulasi Frontend Tanpa MySQL)
Apabila ingin menjalankan tampilan frontend saja tanpa menyalakan layanan MySQL:
1. Ubah `DEFAULT_DEMO_MODE` menjadi `true` pada file `js/config.js` (atau jalankan `WashlyAPI.setDemoMode(true)` di konsol browser).
2. Jalankan perintah berikut dari dalam folder `washly-laundry`:
   ```bash
   php -S localhost:8080
   ```
3. Buka `http://localhost:8080` di browser. Pada mode simulasi ini tersedia akun contoh `budi@example.com` (`password123`) dan `admin@washly.id` (`admin123`).

---

## 10. Konfigurasi yang Dibutuhkan Frontend

Frontend tidak menggunakan file `.env` maupun *build-time environment variables* karena dijalankan langsung di browser dan PHP template. Seluruh konfigurasi sisi frontend diatur pada file **`js/config.js`** (`window.WASHLY_CONFIG`):

| Konfigurasi di `js/config.js` | Nilai Default | Fungsi |
|---|---|---|
| `BACKEND.DEFAULT_DEMO_MODE` | `false` | `false` untuk menghubungkan semua halaman ke API PHP/MySQL; ubah ke `true` jika ingin memakai penyimpanan simulasi `localStorage`. |
| `BACKEND.API_BASE_URL` | `null` | Jika bernilai `null`, `js/api.js` otomatis mendeteksi path relatif ke `washly-backend/backend/api` baik dari halaman root maupun subfolder `customer/` dan `admin/`. Isi dengan URL/path khusus hanya jika folder backend dipindahkan ke lokasi berbeda. |

> **Catatan Keterbatasan Endpoint Saat Ini:**
> Pada halaman `customer/profile.php`, data profil pelanggan dimuat secara langsung dari sesi aktif (`GET /auth/me.php`) dalam mode baca-saja (*read-only*) ketika terhubung ke backend karena endpoint pembaruan profil (`/users/update-profile.php`) belum tersedia pada paket backend saat ini. Pelanggan tetap dapat mengisi dan menyesuaikan alamat penjemputan secara bebas setiap kali membuat pesanan baru di halaman `customer/order.php`.
