# Panduan Presentasi Proyek: Washly Laundry

Dokumen ini disusun sebagai pegangan saat mempresentasikan dan mendemokan aplikasi **Washly Laundry** di depan dosen maupun audiens, mulai dari alur pembukaan, urutan demo fitur, penjelasan bagian-bagian kode, hingga jawaban atas pertanyaan teknis yang sering muncul.

---

## 1. Pembukaan Presentasi (Gambaran Singkat Proyek)

**Poin yang bisa disampaikan saat membuka presentasi:**
1. **Latar Belakang Masalah:** Pada usaha laundry konvensional, pencatatan nota sering masih manual di kertas, pelanggan tidak tahu apakah pakaiannya masih dicuci atau sudah siap diambil, dan perhitungan berat sering tidak tercatat rapi.
2. **Solusi Aplikasi (Washly Laundry):** Aplikasi web pemesanan penjemputan dan pelacakan status cucian yang menghubungkan **Pelanggan** dan **Admin Outlet** dalam satu sistem berbasis database.
3. **Teknologi yang Dipakai:** Dibangun murni menggunakan **PHP Native, MySQL (PDO), HTML5, CSS3 dasar, dan Vanilla JavaScript (`fetch` API)** tanpa framework eksternal sesuai ketentuan perkuliahan.

---

## 2. Persiapan Sebelum Presentasi Dimulai

Pastikan 3 hal ini sudah dicek sebelum giliran maju:
1. Buka **XAMPP Control Panel** → pastikan **Apache** dan **MySQL** berstatus **Running** (hijau).
2. Buka `http://localhost/phpmyadmin` di satu tab browser (siapkan database `washly_laundry` terbuka supaya mudah ditunjukkan saat dosen ingin melihat isi tabel).
3. Buka aplikasi di tab utama: `http://localhost/washly2/washly-laundry/` (atau sesuai nama folder di `htdocs`).

**Akun siap pakai untuk demo cepat:**
- **Pelanggan:** `budi@example.com` | Password: `password123` *(atau daftar akun baru saat live demo)*
- **Admin Outlet:** `admin@washly.id` | Password: `admin123`

---

## 3. Urutan Alur Live Demo (Step-by-Step)

Ikuti urutan 5 langkah ini agar semua fitur **Autentikasi, Role Akses, SOP Bisnis, dan CRUD** terlihat jelas dalam waktu singkat:

### Langkah 1 — Pintu Masuk Aplikasi (`index.php` → `login.php`)
- Saat membuka alamat utama aplikasi (`index.php`), tunjukkan bahwa sistem langsung memeriksa sesi login tanpa menampilkan *landing page*:
  - Apabila belum login, pengguna langsung diarahkan ke halaman **Login** (`login.php`).
  - Apabila sudah login, pengguna langsung diarahkan ke **Dashboard Pelanggan** atau **Dashboard Admin** sesuai perannya.

### Langkah 2 — Registrasi / Login Pelanggan & Buat Pesanan (`Create`)
1. Klik **Daftar** (`register.php`) untuk menunjukkan form pendaftaran pelanggan baru (atau langsung klik **Login** dengan `budi@example.com` / `password123`).
2. Setelah masuk ke **Dashboard Pelanggan** (`customer/dashboard.php`), tunjukkan ringkasan jumlah pesanan (Sedang Diproses, Siap Diambil, Pesanan Selesai).
3. Klik **+ Buat Pesanan Baru** (`customer/order.php`):
   - Pilih salah satu paket layanan (misalnya *Cuci Komplit Reguler — Rp 8.000 / kg*).
   - Isi alamat penjemputan kurir dan catatan tambahan.
   - Jelaskan poin penting: **"Di sini pelanggan tidak mengisi berat pakaian sendiri. Berat dan total biaya masih tertulis *Menunggu Penimbangan* karena penimbangan wajib dilakukan secara objektif oleh petugas di outlet."**
   - Klik **Konfirmasi & Buat Pesanan**.
4. Sistem akan membuat kode pesanan otomatis (contoh: `WSH-202612-002`) dengan status awal **Menunggu Penyerahan** dan mengarahkan ke halaman detail (`customer/order-detail.php`). Catat/ingat kode tersebut, lalu klik **Keluar**.

### Langkah 3 — Panel Admin: Penimbangan & Update Status (`Read` & `Update`)
1. Masuk di `login.php` menggunakan akun Admin (`admin@washly.id` / `admin123`). Sistem otomatis mendeteksi role `admin` dan mengarahkan ke **Dashboard Admin** (`admin/dashboard.php`).
2. Tunjukkan bagian **Antrean Penimbangan Pakaian** tempat pesanan baru pelanggan tadi langsung muncul.
3. Klik **Timbang & Proses** (membuka `admin/order-detail.php`):
   - Masukkan berat aktual hasil timbangan (misalnya `3.5` kg).
   - Tunjukkan bahwa **Total Biaya** langsung terhitung otomatis (`3.5 x Rp 8.000 = Rp 28.000`).
   - Tunjukkan pilihan radio status SOP: dari `Menunggu Penyerahan` hanya bisa maju ke **`Diproses`** (pilihan `Siap Diambil` dan `Diambil` masih terkunci/nonaktif agar tidak bisa melompati prosedur).
   - Klik **Simpan Perubahan**.
4. Setelah halaman termuat ulang:
   - Tunjukkan bahwa kolom **Berat Cucian sekarang otomatis terkunci (`readonly`)** agar berat yang sudah ditetapkan tidak bisa dimanipulasi di tengah jalan.
   - Lanjutkan update status ke **`Siap Diambil`**, lalu simpan. (Opsional: lanjutkan ke **`Diambil`** untuk menunjukkan kondisi pesanan selesai).

### Langkah 4 — Fitur Filter, Pencarian & Hapus Pesanan (`Delete`)
1. Buka menu **Data Pesanan** (`admin/orders.php`).
2. Tunjukkan fitur **Filter Tab Status**, **Filter Dropdown Layanan**, dan **Pencarian Kode/Nama/HP** yang memanggil query filter ke backend MySQL.
3. Untuk mendemokan **Delete (D dari CRUD)**:
   - Tunjukkan bahwa tombol merah **Hapus** hanya muncul pada pesanan yang statusnya masih **`Menunggu Penyerahan`** (pesanan yang belum diproses/batal dijemput).
   - Pesanan yang sudah masuk tahap `Diproses`, `Siap Diambil`, atau `Diambil` tidak bisa dihapus agar histori transaksi keuangan tetap terjaga.

### Langkah 5 — Verifikasi Kembali di Sisi Pelanggan & phpMyAdmin
1. Logout dari Admin, masuk kembali sebagai Pelanggan (`budi@example.com`).
2. Buka **Riwayat** (`customer/history.php`) atau **Detail Pesanan** (`customer/order-detail.php`): tunjukkan bahwa berat ditimbang (`3.5 kg`), total tagihan (`Rp 28.000`), tahapan status (`Tahap 1–4`), serta **Riwayat Status Pesanan** sudah ter-update sesuai tindakan Admin. Tunjukkan juga tombol **Cetak Nota**.
3. Terakhir, buka tab **phpMyAdmin** sebentar dan tunjukkan tabel `orders` serta `order_status_history` untuk membuktikan seluruh data benar-benar tersimpan di MySQL.

---

## 4. Penjelasan Bagian-Bagian Kode (Jika Diminta Membuka Codebase)

Apabila dosen meminta menjelaskan struktur folder dan fungsi file, gunakan pembagian 4 bagian ini:

### A. Bagian Tampilan & Template Frontend (Folder Root, `customer/`, `admin/`, `includes/`)
- **`includes/bootstrap.php` & `includes/head.php` & `includes/scripts.php`**
  Berfungsi sebagai komponen bersama (*partial templates*) agar kita tidak menulis ulang tag `<head>`, pemuatan CSS/JS, dan sesi PHP di setiap halaman. Fungsi `washly_e()` di `bootstrap.php` membungkus `htmlspecialchars()` untuk mencegah celah XSS.
- **`index.php`, `login.php`, `register.php`**
  `index.php` berfungsi sebagai pengarah awal (*router*) yang langsung meneruskan pengguna ke `login.php` jika belum autentikasi atau ke `dashboard.php` jika sesi masih aktif. `login.php` dan `register.php` menangani pendaftaran pelanggan baru serta login satu pintu untuk pelanggan maupun admin.
- **Folder `customer/` (5 file)**
  Berisi antarmuka pelanggan: `dashboard.php` (ringkasan), `order.php` (form buat pesanan), `order-detail.php` (status & nota), `history.php` (tabel riwayat), dan `profile.php` (data akun).
- **Folder `admin/` (3 file)**
  Berisi antarmuka petugas outlet: `dashboard.php` (metrik & antrean timbang), `orders.php` (tabel manajemen seluruh pesanan + filter + hapus), dan `order-detail.php` (form input berat & perubahan status SOP).

### B. Bagian Styling CSS (`css/`)
- Dibuat tanpa Bootstrap/Tailwind, menggunakan CSS dasar yang dibagi rapi sesuai fungsinya:
  - `reset.css` & `global.css`: Reset browser, variabel satu warna utama (`#39345E`), latar belakang abu-abu terang/putih polos, font `Arial`, dan class bantu layout (`flex`, `grid`, `container`).
  - `components.css`: Gaya komponen yang dipakai berulang seperti tombol (`.btn`), kotak (`.card`), input form (`.form-control`), tabel (`.data-table`), label status (`.badge`), dan kotak tahapan (`.stepper`).
  - `auth.css`, `customer.css`, `admin.css`, `responsive.css`: Gaya spesifik tiap area dan penyesuaian tampilan layar HP (`@media (max-width: 768px)`).

### C. Bagian Logika Frontend JavaScript (`js/`)
- **`js/config.js`:** Menyimpan konstanta daftar layanan, aturan urutan transisi status (`ALLOWED_TRANSITIONS`), dan pengaturan mode backend.
- **`js/validators.js`:** Memvalidasi format email, nomor HP Indonesia, panjang karakter minimal, dan sanitasi teks HTML sebelum dirender ke layar.
- **`js/api.js`:** **Jembatan utama Frontend ke Backend.** Menggunakan `fetch()` dengan `credentials: 'include'` (agar cookie PHP Session terkirim) untuk memanggil endpoint JSON di `washly-backend/backend/api/`.
- **`js/navigation.js`, `js/auth.js`, `js/customer.js`, `js/admin.js`:** Mengatur event klik tombol, pengiriman form (`submit`), pengecekan sesi halaman (`ensureSession()`), perhitungan estimasi biaya secara *real-time* saat admin mengetik angka berat, dan *rendering* baris tabel dari data JSON.

### D. Bagian Backend PHP Native & Database MySQL (`washly-backend/`)
- **`backend/config/database.php`:** Pengaturan host, nama database (`washly_laundry`), user, dan password koneksi MySQL.
- **`backend/api/common.php`:** File inti backend yang membuat koneksi **PDO** (`PDO::ATTR_EMULATE_PREPARES => false`), mengelola **PHP Session (`WASHLYSESSID`)** dengan cookie `HttpOnly`, fungsi pembatas hak akses `require_auth($role)`, dan pembungkus respons JSON standar `{ success, message, data }`.
- **`backend/api/auth/` (`login.php`, `register.php`, `logout.php`, `me.php`):**
  - `register.php` menyimpan password menggunakan `password_hash()` (Bcrypt).
  - `login.php` memverifikasi password menggunakan `password_verify()` lalu menyimpan identitas user ke `$_SESSION['washly_user']`.
  - `me.php` mengembalikan data sesi aktif saat halaman dimuat.
- **`backend/api/orders/` (`create.php`, `customer.php`, `admin.php`, `detail.php`, `update-status.php`, `delete.php`, `metrics.php`):**
  - Menjalankan seluruh operasi **CRUD** pesanan menggunakan *PDO Prepared Statements* dan transaksi database (`beginTransaction` / `commit` / `rollBack`) agar data tabel `orders` dan `order_status_history` selalu konsisten.
- **`database/washly.sql` (5 Tabel Berelasi):**
  1. `users` — data akun pelanggan & admin.
  2. `services` — master paket layanan & tarif per satuan (`kg`/`pcs`/`pasang`).
  3. `scents` — master data pewangi laundry.
  4. `orders` — transaksi pesanan utama (memiliki *Foreign Key* ke `users`, `services`, `scents`).
  5. `order_status_history` — log waktu perubahan status setiap pesanan (*Foreign Key* ke `orders` dan `users`).

---

## 5. Kemungkinan Pertanyaan Penguji & Kunci Jawabannya

**1. "Di mana letak implementasi CRUD pada aplikasi ini?"**
> - **Create:** Registrasi pengguna (`auth/register.php`) dan pembuatan pesanan baru oleh pelanggan (`orders/create.php`).
> - **Read:** Menampilkan katalog layanan (`services/list.php`), daftar pesanan pelanggan (`orders/customer.php`), daftar & filter pesanan admin (`orders/admin.php`), detail pesanan (`orders/detail.php`), dan metrik dashboard (`orders/metrics.php`).
> - **Update:** Input berat aktual hasil timbangan dan pembaruan tahapan status cucian oleh admin (`orders/update-status.php`).
> - **Delete:** Penghapusan pesanan yang belum diproses (`Menunggu Penyerahan`) oleh admin (`orders/delete.php`).

**2. "Bagaimana cara mengamankan aplikasi dari SQL Injection, XSS, dan akses ilegal?"**
> - **SQL Injection:** Seluruh query ke MySQL menggunakan **PDO Prepared Statements** dengan parameter terikat (`:email`, `:order_code`, dll.), tidak ada penggabungan variabel string langsung ke SQL.
> - **Password Security:** Kata sandi di-hash menggunakan `password_hash()` (algoritma Bcrypt) dan dicek dengan `password_verify()`, sehingga password asli tidak pernah tersimpan di database.
> - **XSS (Cross-Site Scripting):** Output di PHP disaring dengan `htmlspecialchars()` (`washly_e()`), dan data dinamis di JavaScript disaring dengan `WashlyValidators.escapeHtml()`.
> - **Otorisasi Server-Side:** Setiap endpoint memanggil `require_auth('admin')` atau `require_auth('customer')` melalui PHP Session di server. Pelanggan juga dicek `customer_id`-nya di `orders/detail.php` sehingga tidak bisa mengintip pesanan milik pelanggan lain.

**3. "Kenapa di tabel `orders` ada kolom `service_name_snapshot` dan `price_per_unit_snapshot`, padahal sudah berelasi ke tabel `services`?"**
> Itu adalah teknik *historical snapshot* pada transaksi. Jika suatu hari admin menaikkan tarif *Cuci Komplit* dari Rp 8.000 menjadi Rp 10.000 di tabel `services`, maka nota dan total tagihan pesanan lama di masa lalu tidak ikut berubah karena tarif saat transaksi terjadi sudah dikunci pada kolom *snapshot*.

**4. "Kenapa berat cucian baru diisi oleh Admin, bukan oleh Pelanggan saat memesan?"**
> Karena pelanggan di rumah umumnya tidak memiliki timbangan laundry yang akurat. Sesuai alur bisnis nyata, kurir menjemput pakaian terlebih dahulu, lalu petugas menimbang di outlet sehingga tagihan akhir adil dan sesuai berat riil. Setelah status masuk ke `Diproses`, berat tersebut dikunci oleh backend agar tidak bisa diubah lagi.
