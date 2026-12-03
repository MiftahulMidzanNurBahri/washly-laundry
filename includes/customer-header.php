<?php
/**
 * Header Navigasi Pelanggan.
 */
require_once __DIR__ . '/bootstrap.php';

$activeNav = $activeNav ?? '';
$customerUser = washly_current_user('customer');
?>
  <header class="app-header">
    <div class="container header-container">
      <a href="dashboard.php" class="brand-logo">Washly Laundry</a>

      <nav class="nav-menu" id="customer-nav">
        <a href="dashboard.php" class="nav-link<?= $activeNav === 'dashboard' ? ' active' : '' ?>">Dashboard</a>
        <a href="order.php" class="nav-link<?= $activeNav === 'order' ? ' active' : '' ?>">Buat Pesanan</a>
        <a href="history.php" class="nav-link<?= $activeNav === 'history' ? ' active' : '' ?>">Riwayat</a>
        <a href="profile.php" class="nav-link<?= $activeNav === 'profile' ? ' active' : '' ?>">Profil</a>
      </nav>

      <div class="flex items-center gap-xs">
        <div class="user-profile-widget">
          <span class="user-name" id="user-greeting-name"><?= washly_e($customerUser['name']) ?></span>
        </div>
        <button type="button" class="btn btn-secondary btn-sm btn-logout">Keluar</button>
        <button type="button" class="mobile-nav-toggle" aria-label="Toggle menu">Menu</button>
      </div>
    </div>
  </header>
