<?php
/**
 * Shared Admin Sidebar Navigation.
 */
require_once __DIR__ . '/bootstrap.php';

$activeNav = $activeNav ?? 'dashboard';
?>
    <aside class="admin-sidebar" id="admin-sidebar">
      <div class="admin-sidebar-header">
        <a href="dashboard.php" class="brand-logo">Washly Admin</a>
      </div>

      <nav class="admin-sidebar-nav">
        <a href="dashboard.php" class="admin-nav-item<?= $activeNav === 'dashboard' ? ' active' : '' ?>">
          Dashboard
        </a>
        <a href="orders.php" class="admin-nav-item<?= $activeNav === 'orders' ? ' active' : '' ?>">
          Data Pesanan
        </a>
      </nav>

      <div class="admin-sidebar-footer">
        <button type="button" class="btn btn-secondary btn-sm btn-logout" style="width: 100%;">
          Keluar
        </button>
      </div>
    </aside>
