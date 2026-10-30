<?php
header('Content-Type: application/json');

$allowed_origin = 'https://libix.tech';
$origin = isset($_SERVER['HTTP_ORIGIN']) ? $_SERVER['HTTP_ORIGIN'] : '';

// Selalu set CORS header jika origin cocok
if ($origin === $allowed_origin) {
    header('Access-Control-Allow-Origin: ' . $allowed_origin);
    header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type');
}

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

$file = __DIR__ . '/download_count.json';
$default = 1121;

// Buat file jika belum ada
if (!file_exists($file)) {
    file_put_contents($file, json_encode(['count' => $default]));
}

$data = json_decode(file_get_contents($file), true);
if (!isset($data['count'])) {
    $data = ['count' => $default];
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // POST wajib dari origin yang diizinkan
    if ($origin !== $allowed_origin) {
        http_response_code(403);
        echo json_encode(['error' => 'Forbidden']);
        exit;
    }

    // Rate limiting: cek apakah IP yang sama sudah POST dalam 10 detik terakhir
    $rate_file = sys_get_temp_dir() . '/libix_rl_' . md5($_SERVER['REMOTE_ADDR']);
    $now = time();
    $last = file_exists($rate_file) ? (int)file_get_contents($rate_file) : 0;

    if (($now - $last) >= 10) {
        $data['count'] += 1;
        file_put_contents($file, json_encode($data));
        file_put_contents($rate_file, $now);
    }
}

echo json_encode(['count' => $data['count']]);
