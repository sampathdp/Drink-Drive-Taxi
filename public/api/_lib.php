<?php
// Shared helpers for the form endpoints. config.php is written by the deploy workflow.

function respond(int $status, array $body): void
{
    http_response_code($status);
    header_remove('X-Powered-By');
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo json_encode($body);
    exit;
}

function read_input(): array
{
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        header('Allow: POST');
        respond(405, ['error' => 'Method not allowed.']);
    }
    // Other websites cannot send JSON here without a CORS preflight, which is never granted.
    if (stripos($_SERVER['CONTENT_TYPE'] ?? '', 'application/json') !== 0) {
        respond(415, ['error' => 'Invalid request type.']);
    }
    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
    $host = preg_replace('/:\d+$/', '', $_SERVER['HTTP_HOST'] ?? '');
    if ($origin !== '' && strcasecmp((string) parse_url($origin, PHP_URL_HOST), $host) !== 0) {
        respond(403, ['error' => 'Request not allowed.']);
    }
    $body = json_decode(file_get_contents('php://input', false, null, 0, 20000), true);
    if (!is_array($body)) {
        respond(400, ['error' => 'Invalid request body.']);
    }
    return $body;
}

// Counts valid submissions per visitor. Fails open: a full disk must not block bookings.
function limit_rate(string $form, int $max = 10, int $seconds = 600): void
{
    $dir = sys_get_temp_dir() . '/gshc-rate';
    if (!is_dir($dir)) @mkdir($dir, 0700, true);
    if (random_int(1, 50) === 1) {
        foreach (glob($dir . '/*') ?: [] as $old) {
            if (@filemtime($old) < time() - $seconds) @unlink($old);
        }
    }
    $handle = @fopen($dir . '/' . hash('sha256', $form . '|' . ($_SERVER['REMOTE_ADDR'] ?? '')), 'c+');
    if (!$handle) return;
    flock($handle, LOCK_EX);
    $since = time() - $seconds;
    $hits = array_filter(explode("\n", (string) stream_get_contents($handle)), fn($t) => (int) $t > $since);
    $blocked = count($hits) >= $max;
    if (!$blocked) {
        $hits[] = (string) time();
        ftruncate($handle, 0);
        rewind($handle);
        fwrite($handle, implode("\n", $hits));
    }
    fclose($handle);
    if ($blocked) {
        header('Retry-After: ' . $seconds);
        respond(429, ['error' => 'Too many requests. Please call or WhatsApp us instead.']);
    }
}

// Emails the business. $lines holds label => value. Visitor input stays out of the mail
// headers, so it cannot be used to inject recipients.
function send_mail(string $subject, string $heading, array $lines): bool
{
    $body = $heading . "\n";
    foreach ($lines as $label => $value) {
        $body .= "\n" . $label . ': ' . ($value !== '' ? $value : '-');
    }
    return @mail(
        'gosafehomedrivers@gmail.com',
        $subject,
        $body,
        "From: Go Safe Home Drivers <no-reply@gosafehomedrivers.lk>\r\nContent-Type: text/plain; charset=UTF-8",
        '-fno-reply@gosafehomedrivers.lk'
    );
}

function field(array $body, string $key): string
{
    $value = is_string($body[$key] ?? null) ? trim($body[$key]) : '';
    // Only the free-text fields may span lines, so no field can fake another one in the email.
    return in_array($key, ['notes', 'message'], true) ? $value : preg_replace('/[\x00-\x1F\x7F]+/', ' ', $value);
}

function length_between(string $value, int $min, int $max): bool
{
    $length = mb_strlen($value);
    return $length >= $min && $length <= $max;
}

function is_phone(string $value): bool
{
    return preg_match('/^\+?[0-9\s\-().]{7,20}$/D', $value) === 1;
}

function config(string $key): string
{
    static $config = null;
    if ($config === null) {
        $file = __DIR__ . '/config.php';
        $config = is_file($file) ? require $file : [];
    }
    return (string) ($config[$key] ?? '');
}

function post_webhook(string $url, array $payload, string $secret = ''): bool
{
    $headers = ['Content-Type: application/json'];
    if ($secret !== '') {
        $headers[] = 'Authorization: Bearer ' . $secret;
    }
    $curl = curl_init($url);
    curl_setopt_array($curl, [
        CURLOPT_POST => true,
        CURLOPT_HTTPHEADER => $headers,
        CURLOPT_POSTFIELDS => json_encode($payload),
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_FOLLOWLOCATION => true,
        CURLOPT_MAXREDIRS => 3,
        CURLOPT_PROTOCOLS => CURLPROTO_HTTPS,
        CURLOPT_REDIR_PROTOCOLS => CURLPROTO_HTTPS,
        CURLOPT_TIMEOUT => 15,
    ]);
    $ok = curl_exec($curl) !== false;
    $status = curl_getinfo($curl, CURLINFO_HTTP_CODE);
    return $ok && $status >= 200 && $status < 300;
}
