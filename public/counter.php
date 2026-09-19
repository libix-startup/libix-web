<?php
// Hanya izinkan request dari libix.tech
$allowed_origin = 'https://libix.tech';
$origin = isset($_SERVER['HTTP_ORIGIN']) ? $_SERVER['HTTP_ORIGIN'] : '';

if ($origin === $allowed_origin) {
    header('Access-Control-Allow-Origin: ' . $allowed_origin);
} else {
    http_response_code(403);
    echo json_encode(['error' => 'Forbidden']);
    exit;
}

header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json');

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
    // Rate limiting sederhana: cek apakah IP yang sama sudah POST dalam 10 detik terakhir
    $rate_file = sys_get_temp_dir() . '/libix_rl_' . md5($_SERVER['REMOTE_ADDR']);
    $now = time();
    $last = file_exists($rate_file) ? (int)file_get_contents($rate_file) : 0;

    if (($now - $last) >= 10) {
        // Aman, increment
        $data['count'] += 1;
        file_put_contents($file, json_encode($data));
        file_put_contents($rate_file, $now);
    }
    // Kalau terlalu cepat, tetap kembalikan angka sekarang tanpa increment
}

echo json_encode(['count' => $data['count']]);
