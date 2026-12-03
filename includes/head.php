<?php
/**
 * Shared HTML <head> partial.
 */
require_once __DIR__ . '/bootstrap.php';

$pageTitle = $pageTitle ?? 'Washly Laundry';
$pageDescription = $pageDescription ?? 'Aplikasi pemesanan dan pelacakan cucian Washly Laundry.';
$basePrefix = $basePrefix ?? '';
$extraCss = $extraCss ?? null;
$inlineStyles = $inlineStyles ?? null;
$washlyRootDir = dirname(__DIR__);
$washlyVer = static function (string $relPath) use ($washlyRootDir): int {
    $full = $washlyRootDir . DIRECTORY_SEPARATOR . str_replace('/', DIRECTORY_SEPARATOR, $relPath);
    return is_file($full) ? (int) filemtime($full) : 1;
};
?>
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title><?= washly_e($pageTitle) ?></title>
  <meta name="description" content="<?= washly_e($pageDescription) ?>">

  <link rel="stylesheet" href="<?= washly_e($basePrefix) ?>css/reset.css?v=<?= $washlyVer('css/reset.css') ?>">
  <link rel="stylesheet" href="<?= washly_e($basePrefix) ?>css/global.css?v=<?= $washlyVer('css/global.css') ?>">
  <link rel="stylesheet" href="<?= washly_e($basePrefix) ?>css/components.css?v=<?= $washlyVer('css/components.css') ?>">
<?php if (!empty($extraCss)): ?>
  <link rel="stylesheet" href="<?= washly_e($basePrefix . 'css/' . $extraCss) ?>?v=<?= $washlyVer('css/' . $extraCss) ?>">
<?php endif; ?>
  <link rel="stylesheet" href="<?= washly_e($basePrefix) ?>css/responsive.css?v=<?= $washlyVer('css/responsive.css') ?>">
<?php if (!empty($inlineStyles)): ?>
  <style>
<?= $inlineStyles . "\n" ?>
  </style>
<?php endif; ?>
</head>
<body>
