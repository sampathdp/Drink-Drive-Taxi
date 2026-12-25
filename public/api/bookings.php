<?php
// POST /api/bookings. Validation mirrors bookingSchema in src/lib/validations.ts.
require __DIR__ . '/_lib.php';

$body = read_input();

// Honeypot filled: accept silently so bots get no signal.
if (field($body, 'company') !== '') {
    respond(200, ['ok' => true, 'id' => 'BK-IGNORED', 'persisted' => false, 'mode' => 'ignored', 'message' => 'Thank you.']);
}

$data = [];
foreach (['name', 'phone', 'whatsapp', 'pickup', 'dropoff', 'date', 'time', 'vehicle', 'service', 'notes'] as $key) {
    $data[$key] = field($body, $key);
}

$errors = [];
if (!length_between($data['name'], 2, 80)) $errors['name'] = ['Please enter your full name.'];
if (!is_phone($data['phone'])) $errors['phone'] = ['Please enter a valid contact number.'];
if ($data['whatsapp'] !== '' && !is_phone($data['whatsapp'])) $errors['whatsapp'] = ['Please enter a valid WhatsApp number.'];
if (!length_between($data['pickup'], 3, 160)) $errors['pickup'] = ['Please enter your pickup location.'];
if (!length_between($data['dropoff'], 3, 160)) {
    $errors['dropoff'] = ['Please enter your destination.'];
} elseif (mb_strtolower($data['pickup']) === mb_strtolower($data['dropoff'])) {
    $errors['dropoff'] = ['Destination must differ from pickup location.'];
}

$date = DateTimeImmutable::createFromFormat('!Y-m-d', $data['date'], new DateTimeZone('UTC'));
if (!$date || $date->format('Y-m-d') !== $data['date']) {
    $errors['date'] = ['Please choose a booking date.'];
} else {
    // Slack for visitors in other time zones; 181 = booking.maxDaysAhead + 1.
    $days = ($date->getTimestamp() - time()) / 86400;
    if ($days < -2) $errors['date'] = ['Pickup date cannot be in the past.'];
    if ($days > 181) $errors['date'] = ['Bookings open up to 180 days ahead.'];
}

if (!preg_match('/^([01]\d|2[0-3]):[0-5]\d$/D', $data['time'])) $errors['time'] = ['Please choose a preferred pickup time.'];
if (!preg_match('/^[a-z0-9-]{1,60}$/D', $data['vehicle'])) $errors['vehicle'] = ['Please choose your vehicle type.'];
if (!preg_match('/^[a-z0-9-]{0,60}$/D', $data['service'])) $errors['service'] = ['Invalid service.'];
if (!length_between($data['notes'], 0, 1000)) $errors['notes'] = ['Please keep additional requirements under 1000 characters.'];

if ($errors) {
    respond(422, ['error' => 'Please check the highlighted fields.', 'fieldErrors' => $errors]);
}

$booking = ['id' => 'BK-' . gmdate('ymd') . '-' . strtoupper(bin2hex(random_bytes(4)))]
    + $data
    + ['status' => 'pending', 'createdAt' => gmdate('Y-m-d\TH:i:s\Z')];

limit_rate('booking');

// Email is the main delivery; the webhook is an optional extra.
$mailed = send_mail('New booking ' . $booking['id'], 'New booking request ' . $booking['id'], [
    'Name' => $data['name'], 'Phone' => $data['phone'], 'WhatsApp' => $data['whatsapp'],
    'Pickup' => $data['pickup'], 'Destination' => $data['dropoff'], 'Date' => $data['date'], 'Time' => $data['time'],
    'Vehicle' => $data['vehicle'], 'Service' => $data['service'], 'Notes' => $data['notes'],
]);
if (!$mailed) error_log('[booking] email failed');

$url = config('BOOKING_WEBHOOK_URL');
$hooked = $url !== '' && post_webhook($url, ['type' => 'booking.created', 'booking' => $booking], config('BOOKING_WEBHOOK_SECRET'));
if ($url !== '' && !$hooked) error_log('[booking] webhook failed');

if (!$mailed && !$hooked) {
    respond(502, ['error' => 'We could not save your request right now. Please call or WhatsApp us instead.']);
}

respond(200, ['ok' => true, 'id' => $booking['id'], 'persisted' => true, 'mode' => $mailed ? 'email' : 'webhook',
    'message' => "Thank you! Our team will contact you shortly. Your booking will be confirmed only after our team verifies the driver's availability and the agreed-upon fare."]);
