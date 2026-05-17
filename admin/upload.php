<?php
/**
 * SNAP Growth Marketing — Image Upload Handler
 * Saves uploaded images to /images/uploads/ on the server
 */

header('Content-Type: application/json');

// ── Simple token auth (matches what's in media.html) ──
$validToken = 'snap_media_2024';
$token = $_POST['token'] ?? '';
if ($token !== $validToken) {
    http_response_code(403);
    echo json_encode(['success' => false, 'error' => 'Unauthorized']);
    exit;
}

// ── Upload directory (relative to this file in /admin/) ──
$uploadDir = dirname(__DIR__) . '/images/uploads/';

// Create directory if it doesn't exist
if (!is_dir($uploadDir)) {
    if (!mkdir($uploadDir, 0755, true)) {
        echo json_encode(['success' => false, 'error' => 'Cannot create uploads folder. Create it manually in Hostinger: public_html/images/uploads/']);
        exit;
    }
}

// ── Check file was received ──
if (!isset($_FILES['file']) || $_FILES['file']['error'] !== UPLOAD_ERR_OK) {
    $errors = [
        UPLOAD_ERR_INI_SIZE   => 'File too large (server limit)',
        UPLOAD_ERR_FORM_SIZE  => 'File too large',
        UPLOAD_ERR_PARTIAL    => 'Upload interrupted',
        UPLOAD_ERR_NO_FILE    => 'No file sent',
        UPLOAD_ERR_NO_TMP_DIR => 'Server temp folder missing',
        UPLOAD_ERR_CANT_WRITE => 'Server write permission error',
    ];
    $code = $_FILES['file']['error'] ?? UPLOAD_ERR_NO_FILE;
    echo json_encode(['success' => false, 'error' => $errors[$code] ?? 'Upload failed']);
    exit;
}

$file = $_FILES['file'];

// ── Size check (10 MB) ──
$maxSize = 10 * 1024 * 1024;
if ($file['size'] > $maxSize) {
    echo json_encode(['success' => false, 'error' => 'File too large. Maximum size is 10 MB.']);
    exit;
}

// ── MIME type check (server-side, not just extension) ──
$finfo    = new finfo(FILEINFO_MIME_TYPE);
$mime     = $finfo->file($file['tmp_name']);
$allowed  = [
    'image/jpeg' => 'jpg',
    'image/jpg'  => 'jpg',
    'image/png'  => 'png',
    'image/gif'  => 'gif',
    'image/webp' => 'webp',
    'image/svg+xml' => 'svg',
];
if (!array_key_exists($mime, $allowed)) {
    echo json_encode(['success' => false, 'error' => 'Invalid file type. Only JPG, PNG, WebP, GIF, SVG allowed.']);
    exit;
}
$ext = $allowed[$mime];

// ── Generate clean filename from slug ──
function slugify($s) {
    $s = mb_strtolower(trim($s));
    $s = preg_replace('/[^a-z0-9\s\-]/', '', $s);
    $s = preg_replace('/[\s\-]+/', '-', $s);
    return trim($s, '-');
}

$slug = $_POST['slug'] ?? '';
if ($slug) {
    $base = slugify($slug);
} else {
    $base = slugify(pathinfo($file['name'], PATHINFO_FILENAME));
}
if (!$base) $base = 'image-'.time();

$filename = $base . '.' . $ext;
$target   = $uploadDir . $filename;

// If filename already exists, append timestamp
if (file_exists($target)) {
    $filename = $base . '-' . time() . '.' . $ext;
    $target   = $uploadDir . $filename;
}

// ── Move file to uploads folder ──
if (!move_uploaded_file($file['tmp_name'], $target)) {
    echo json_encode(['success' => false, 'error' => 'Server could not save the file. Check folder permissions (should be 755).']);
    exit;
}

// ── Return the live URL ──
$protocol = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') ? 'https' : 'http';
$host     = $_SERVER['HTTP_HOST'] ?? 'snapgrowthmarketing.com';
$url      = $protocol . '://' . $host . '/images/uploads/' . $filename;

echo json_encode([
    'success'  => true,
    'url'      => $url,
    'filename' => $filename,
    'size'     => $file['size'],
    'mime'     => $mime,
]);
