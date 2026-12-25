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

limit_rate('contact');

// Email is the main delivery; the webhook is an optional extra.
$mailed = send_mail('New website message', 'New message from the contact form', [
    'Name' => $message['name'], 'Email' => $message['email'], 'Phone' => $message['phone'],
    'Subject' => $message['subject'], 'Message' => $message['message'],
]);
if (!$mailed) error_log('[contact] email failed');

$url = config('CONTACT_WEBHOOK_URL');
$hooked = $url !== '' && post_webhook($url, ['type' => 'contact.message', 'message' => $message, 'receivedAt' => gmdate('Y-m-d\TH:i:s\Z')]);
if ($url !== '' && !$hooked) error_log('[contact] webhook failed');

if (!$mailed && !$hooked) {
    respond(502, ['error' => 'We could not send your message. Please email or call us.']);
}

respond(200, ['ok' => true, 'delivered' => true]);
