<?php
/**
 * Washly - Frontend PHP Bootstrap & Shared Helpers
 */

if (session_status() === PHP_SESSION_NONE) {
    session_name('WASHLYSESSID');
    $washlySessionPath = __DIR__ . '/../.sessions';
    if (!is_dir($washlySessionPath)) {
        mkdir($washlySessionPath, 0775, true);
    }
    session_save_path($washlySessionPath);
    session_start();
}

function washly_e(?string $value): string
{
    return htmlspecialchars((string) ($value ?? ''), ENT_QUOTES, 'UTF-8');
}

function washly_current_user(string $defaultRole = 'customer'): array
{
    $sessionUser = $_SESSION['washly_user'] ?? $_SESSION['user'] ?? null;
    if (is_array($sessionUser) && !empty($sessionUser)) {
        $u = $sessionUser;
        $name = trim((string) ($u['name'] ?? $u['full_name'] ?? 'Pengguna'));
        $initials = (string) ($u['avatarText'] ?? $u['avatar_text'] ?? strtoupper(substr($name, 0, 2)));
        return [
            'name' => $name,
            'email' => (string) ($u['email'] ?? ''),
            'phone' => (string) ($u['phone'] ?? $u['phone_number'] ?? ''),
            'address' => (string) ($u['address'] ?? ''),
            'role' => (string) ($u['role'] ?? $defaultRole),
            'initials' => $initials !== '' ? $initials : 'U',
        ];
    }

    if ($defaultRole === 'admin') {
        return [
            'name' => 'Admin',
            'email' => '',
            'phone' => '',
            'address' => '',
            'role' => 'admin',
            'initials' => 'AD',
        ];
    }

    return [
        'name' => 'Pelanggan',
        'email' => '',
        'phone' => '',
        'address' => '',
        'role' => 'customer',
        'initials' => 'PL',
    ];
}
