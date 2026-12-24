<?php
// POST /api/contact. Validation mirrors contactSchema in src/lib/validations.ts.
require __DIR__ . '/_lib.php';

$body = read_input();

if (field($body, 'company') !== '') {
    respond(200, ['ok' => true, 'delivered' => false]);
}

$message = [];
foreach (['name', 'email', 'phone', 'subject', 'message'] as $key) {
    $message[$key] = field($body, $key);
}

$errors = [];
if (!length_between($message['name'], 2, 80)) $errors['name'] = ['Please enter your name.'];
if (!filter_var($message['email'], FILTER_VALIDATE_EMAIL)) $errors['email'] = ['Please enter a valid email address.'];
if ($message['phone'] !== '' && !is_phone($message['phone'])) $errors['phone'] = ['Please enter a valid phone number.'];
if (!length_between($message['subject'], 3, 120)) $errors['subject'] = ['Please add a subject.'];
if (!length_between($message['message'], 10, 2000)) $errors['message'] = ['Please write at least 10 characters.'];

if ($errors) {
    respond(422, ['error' => 'Please check the highlighted fields.', 'fieldErrors' => $errors]);
}

$url = config('CONTACT_WEBHOOK_URL');
if ($url === '') {
    respond(200, ['ok' => true, 'delivered' => false]);
}

if (!post_webhook($url, ['type' => 'contact.message', 'message' => $message, 'receivedAt' => gmdate('Y-m-d\TH:i:s\Z')])) {
    error_log('[contact] webhook failed');
    respond(502, ['error' => 'We could not send your message. Please email or call us.']);
}

respond(200, ['ok' => true, 'delivered' => true]);
