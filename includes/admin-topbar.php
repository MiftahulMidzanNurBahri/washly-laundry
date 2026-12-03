<?php
/**
 * Shared Admin Topbar Header.
 */
require_once __DIR__ . '/bootstrap.php';

$topbarTitle = $topbarTitle ?? 'Dashboard Admin';
$topbarSubtitle = $topbarSubtitle ?? '';
$adminUser = washly_current_user('admin');
?>
      <header class="admin-topbar">
        <div class="flex items-center gap-xs">
          <button type="button" class="admin-mobile-toggle" aria-label="Menu navigasi" aria-expanded="false" aria-controls="admin-sidebar">
            Menu
          </button>
          <div>
            <strong style="font-size: var(--font-size-base);"><?= washly_e($topbarTitle) ?></strong>
<?php if ($topbarSubtitle !== ''): ?>
            <span class="text-xs text-muted" style="margin-left: 6px;">&mdash; <?= washly_e($topbarSubtitle) ?></span>
<?php endif; ?>
          </div>
        </div>

        <div class="user-profile-widget">
          <span class="user-name"><?= washly_e($adminUser['name']) ?></span>
        </div>
      </header>
