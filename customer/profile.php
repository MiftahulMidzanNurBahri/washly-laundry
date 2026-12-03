<?php
$pageTitle = 'Profil Pelanggan - Washly Laundry';
$pageDescription = 'Pengaturan profil akun pelanggan Washly Laundry.';
$basePrefix = '../';
$extraCss = 'customer.css';
$pageScript = 'customer.js';
$activeNav = 'profile';

require_once __DIR__ . '/../includes/head.php';
require_once __DIR__ . '/../includes/customer-header.php';

$profileUser = washly_current_user('customer');
?>

  <main class="container-narrow" style="padding-top: 20px; padding-bottom: 36px;">

    <div class="mb-md">
      <a href="dashboard.php" class="text-xs text-link">&larr; Kembali ke Dashboard</a>
      <h2 class="mt-2xs">Profil Saya</h2>
      <p class="text-sm">Perbarui nama, nomor telepon, dan alamat penjemputan Anda.</p>
    </div>

    <div class="card">
      <div class="card-header">
        <h3 class="card-title"><?= washly_e($profileUser['name']) ?></h3>
        <span class="badge badge-role">Pelanggan</span>
      </div>

      <div class="card-body">
        <form id="customer-profile-form">
          <div class="form-group">
            <label for="profile-name" class="form-label">Nama Lengkap</label>
            <input type="text" id="profile-name" class="form-control" required>
          </div>

          <div class="form-group">
            <label for="profile-email" class="form-label">Email (Tidak dapat diubah)</label>
            <input type="email" id="profile-email" class="form-control" readonly>
          </div>

          <div class="form-group">
            <label for="profile-phone" class="form-label">Nomor HP / WhatsApp</label>
            <input type="tel" id="profile-phone" class="form-control" required>
          </div>

          <div class="form-group">
            <label for="profile-address" class="form-label">Alamat Lengkap</label>
            <textarea id="profile-address" class="form-textarea" rows="3" placeholder="Alamat rumah / kos"></textarea>
          </div>

          <button type="submit" class="btn btn-primary">Simpan Profil</button>
        </form>
      </div>
    </div>

  </main>

<?php require_once __DIR__ . '/../includes/scripts.php'; ?>
