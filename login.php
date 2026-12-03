<?php
$pageTitle = 'Login - Washly Laundry';
$pageDescription = 'Halaman login aplikasi Washly Laundry.';
$basePrefix = '';
$extraCss = 'auth.css';
$pageScript = 'auth.js';

require_once __DIR__ . '/includes/head.php';
?>

  <div class="auth-wrapper">
    <div class="auth-card">
      <div class="auth-header">
        <span class="auth-logo">Washly Laundry</span>
        <h1 class="auth-title">Login</h1>
        <p class="auth-desc">Silakan masuk menggunakan akun Anda.</p>
      </div>

      <form id="washly-login-form" novalidate>
        <div class="form-group">
          <label for="login-email" class="form-label">
            Email <span class="required">*</span>
          </label>
          <input
            type="email"
            id="login-email"
            class="form-control"
            placeholder="nama@email.com"
            required
            autocomplete="email"
          >
          <div class="form-error"></div>
        </div>

        <div class="form-group">
          <label for="login-password" class="form-label">
            Kata Sandi <span class="required">*</span>
          </label>
          <div class="input-password-wrapper">
            <input
              type="password"
              id="login-password"
              class="form-control"
              placeholder="Masukkan kata sandi"
              required
              autocomplete="current-password"
            >
            <button type="button" class="btn-toggle-password" aria-label="Lihat kata sandi">Lihat</button>
          </div>
          <div class="form-error"></div>
        </div>

        <button type="submit" class="btn btn-primary mt-xs" style="width: 100%;">
          Masuk
        </button>
      </form>

      <div class="auth-footer">
        Belum punya akun? <a href="register.php">Daftar Akun Baru</a>
      </div>
    </div>
  </div>

<?php require_once __DIR__ . '/includes/scripts.php'; ?>
