<?php
// Shared helpers for the form endpoints. config.php is written by the deploy workflow.

function respond(int $status, array $body): void
{
    http_response_code($status);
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
    $body = json_decode(file_get_contents('php://input', false, null, 0, 20000), true);
    if (!is_array($body)) {
        respond(400, ['error' => 'Invalid request body.']);
    }
    return $body;
}

function field(array $body, string $key): string
{
    return is_string($body[$key] ?? null) ? trim($body[$key]) : '';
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
        CURLOPT_TIMEOUT => 15,
    ]);
    $ok = curl_exec($curl) !== false;
    $status = curl_getinfo($curl, CURLINFO_HTTP_CODE);
    return $ok && $status >= 200 && $status < 300;
}
