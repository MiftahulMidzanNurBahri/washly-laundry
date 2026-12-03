<?php
$pageTitle = 'Daftar Akun - Washly Laundry';
$pageDescription = 'Halaman pendaftaran pelanggan Washly Laundry.';
$basePrefix = '';
$extraCss = 'auth.css';
$pageScript = 'auth.js';

require_once __DIR__ . '/includes/head.php';
?>

  <div class="auth-wrapper">
    <div class="auth-card">
      <div class="auth-header">
        <span class="auth-logo">Washly Laundry</span>
        <h1 class="auth-title">Daftar Akun</h1>
        <p class="auth-desc">Isi data berikut untuk membuat akun pelanggan.</p>
      </div>

      <form id="washly-register-form" novalidate>
        <div class="form-group">
          <label for="reg-name" class="form-label">
            Nama Lengkap <span class="required">*</span>
          </label>
          <input
            type="text"
            id="reg-name"
            class="form-control"
            placeholder="Contoh: Budi Santoso"
            required
            autocomplete="name"
          >
          <div class="form-error"></div>
        </div>

        <div class="form-group">
          <label for="reg-email" class="form-label">
            Email <span class="required">*</span>
          </label>
          <input
            type="email"
            id="reg-email"
            class="form-control"
            placeholder="nama@email.com"
            required
            autocomplete="email"
          >
          <div class="form-error"></div>
        </div>

        <div class="form-group">
          <label for="reg-phone" class="form-label">
            Nomor HP / WhatsApp <span class="required">*</span>
          </label>
          <input
            type="tel"
            id="reg-phone"
            class="form-control"
            placeholder="081234567890"
            required
            autocomplete="tel"
          >
          <div class="form-error"></div>
        </div>

        <div class="form-group">
          <label for="reg-address" class="form-label">
            Alamat Lengkap
          </label>
          <textarea
            id="reg-address"
            class="form-textarea"
            rows="2"
            placeholder="Alamat penjemputan pakaian"
          ></textarea>
        </div>

        <div class="form-group">
          <label for="reg-password" class="form-label">
            Kata Sandi <span class="required">*</span>
          </label>
          <div class="input-password-wrapper">
            <input
              type="password"
              id="reg-password"
              class="form-control"
              placeholder="Minimal 6 karakter"
              required
              autocomplete="new-password"
            >
            <button type="button" class="btn-toggle-password" aria-label="Lihat kata sandi">Lihat</button>
          </div>
          <div class="form-error"></div>
        </div>

        <div class="form-group">
          <label for="reg-confirm-password" class="form-label">
            Ulangi Kata Sandi <span class="required">*</span>
          </label>
          <div class="input-password-wrapper">
            <input
              type="password"
              id="reg-confirm-password"
              class="form-control"
              placeholder="Ketik ulang kata sandi"
              required
              autocomplete="new-password"
            >
            <button type="button" class="btn-toggle-password" aria-label="Lihat kata sandi">Lihat</button>
          </div>
          <div class="form-error"></div>
        </div>

        <button type="submit" class="btn btn-primary mt-xs" style="width: 100%;">
          Daftar
        </button>
      </form>

      <div class="auth-footer">
        Sudah punya akun? <a href="login.php">Login di sini</a>
      </div>
    </div>
  </div>

<?php require_once __DIR__ . '/includes/scripts.php'; ?>
