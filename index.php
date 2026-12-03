<?php
/**
 * Entry point aplikasi Washly Laundry.
 * Mengarahkan langsung ke dashboard jika sesi aktif, atau ke login.php jika belum login.
 */
require_once __DIR__ . '/includes/bootstrap.php';

$sessionUser = $_SESSION['washly_user'] ?? $_SESSION['user'] ?? null;

if (is_array($sessionUser) && !empty($sessionUser['id'])) {
    $role = (string) ($sessionUser['role'] ?? 'customer');
    if ($role === 'admin') {
        header('Location: admin/dashboard.php');
        exit;
    }
    header('Location: customer/dashboard.php');
    exit;
}

header('Location: login.php');
exit;
