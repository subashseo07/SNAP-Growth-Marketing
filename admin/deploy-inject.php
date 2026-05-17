<?php
/**
 * SNAP Growth Marketing — Auto-Deploy Endpoint for inject.js
 *
 * Receives the compiled inject.js payload from admin/site-settings.html
 * and writes it directly to /public_html/js/inject.js — so editing a
 * snippet in the admin panel publishes to the live site without any
 * manual download/upload step.
 *
 * Upload this file to:   public_html/admin/deploy-inject.php
 * It writes to:          public_html/js/inject.js
 *
 * Security:
 *  - Shared-secret token (change $validToken below to something long)
 *  - Only accepts POST
 *  - Sanity-checks the payload before writing
 *  - Keeps a .bak of the last version in case a deploy breaks the site
 */

header('Content-Type: application/json');
header('Cache-Control: no-store');

// ── ONLY POST ────────────────────────────────────────────────────────
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Method not allowed. Use POST.']);
    exit;
}

// ── TOKEN AUTH ───────────────────────────────────────────────────────
// CHANGE THIS to a long random string. Paste the same value in the admin
// panel's Deploy Settings → API Token. Treat it like a password.
$validToken = 'tvAVgLgGw32UgVFmmPCO7ROkSqYJO2Jp28h6sum2vWEHkk9e';

// Accept token via X-Snap-Token header (preferred) or POST form field
$token = $_SERVER['HTTP_X_SNAP_TOKEN'] ?? ($_POST['token'] ?? '');
if (!hash_equals($validToken, (string)$token)) {
    http_response_code(403);
    echo json_encode(['success' => false, 'error' => 'Unauthorized. Check your API token.']);
    exit;
}

// ── READ PAYLOAD ─────────────────────────────────────────────────────
// Support both application/json and application/x-www-form-urlencoded
$contentType = $_SERVER['CONTENT_TYPE'] ?? '';
$js = '';
if (stripos($contentType, 'application/json') !== false) {
    $raw  = file_get_contents('php://input');
    $data = json_decode($raw, true);
    $js   = is_array($data) ? ($data['inject_js'] ?? '') : '';
} else {
    $js = $_POST['inject_js'] ?? '';
}

if (!is_string($js) || trim($js) === '') {
    echo json_encode(['success' => false, 'error' => 'No inject_js content received.']);
    exit;
}

// ── SANITY CHECK ─────────────────────────────────────────────────────
// The generated inject.js always contains the SNAP banner. Reject anything
// that doesn't look like our compiled output, so the endpoint can't be used
// to write arbitrary files.
if (strpos($js, 'SNAP Growth Marketing') === false ||
    strpos($js, 'inject.js')             === false) {
    echo json_encode(['success' => false, 'error' => 'Payload does not look like a SNAP inject.js file.']);
    exit;
}

// Hard cap: refuse files larger than 512 KB (far more than a real snippet set)
if (strlen($js) > 512 * 1024) {
    echo json_encode(['success' => false, 'error' => 'Payload too large (> 512 KB).']);
    exit;
}

// ── TARGET PATH ──────────────────────────────────────────────────────
// This PHP file lives in /admin/, inject.js lives in /js/ (siblings under public_html)
$jsDir  = dirname(__DIR__) . '/js';
$target = $jsDir . '/inject.js';

if (!is_dir($jsDir)) {
    if (!mkdir($jsDir, 0755, true)) {
        http_response_code(500);
        echo json_encode(['success' => false, 'error' => 'Cannot create /js folder on server.']);
        exit;
    }
}

// ── BACKUP PREVIOUS VERSION ──────────────────────────────────────────
if (file_exists($target)) {
    @copy($target, $jsDir . '/inject.js.bak');
}

// ── WRITE ATOMICALLY ─────────────────────────────────────────────────
// Write to temp file first, then rename — avoids serving a half-written file
// if another request fetches inject.js during the write.
$tmp = $target . '.tmp';
$bytes = file_put_contents($tmp, $js, LOCK_EX);
if ($bytes === false) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'error'   => 'Cannot write /js/inject.js.tmp. Check that /js/ folder has 755 permissions and is writable by PHP.'
    ]);
    exit;
}
if (!@rename($tmp, $target)) {
    @unlink($tmp);
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => 'Write succeeded but rename failed. Permissions issue on /js/inject.js.']);
    exit;
}

// Best-effort permissions (ignore errors on hosts that disallow it)
@chmod($target, 0644);

// ── SUCCESS ──────────────────────────────────────────────────────────
echo json_encode([
    'success'     => true,
    'bytes'       => $bytes,
    'path'        => '/js/inject.js',
    'deployed_at' => date('c'),
    'backup'      => file_exists($jsDir . '/inject.js.bak') ? '/js/inject.js.bak' : null,
]);
