<?php
declare(strict_types=1);
/**
 * Contact form handler for tayyabconstructioncompany.com (plain PHP, no dependencies).
 * Receives the POST from /contact-us/, validates it on the server, and emails the team.
 * Edit RECIPIENT / SENDER below if the addresses change.
 */
const RECIPIENT = 'info@tayyabconstruction.com';
const SENDER    = 'website@tayyabconstructioncompany.com'; // must be an address on this domain so mail is not flagged as spoofed
const MAX_PER_HOUR_PER_IP = 5;

header('X-Robots-Tag: noindex, nofollow');
header('Cache-Control: no-store');

function clean(string $v, int $max): string {
    $v = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $v) ?? '';
    return mb_substr(trim($v), 0, $max);
}
function page(int $status, string $title, string $heading, string $body): never {
    http_response_code($status);
    header('Content-Type: text/html; charset=UTF-8');
    echo '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">'
       . '<title>' . htmlspecialchars($title) . ' | Tayyab Construction Company</title><meta name="robots" content="noindex, nofollow">'
       . '<link rel="stylesheet" href="/assets/css/style.css"></head><body><main class="page"><section class="nf"><div class="wrap">'
       . '<h1>' . htmlspecialchars($heading) . '</h1>' . $body
       . '<p><a class="btn btn-accent" href="/contact-us/">Back to the contact form</a></p></div></section></main></body></html>';
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Location: /contact-us/', true, 303);
    exit;
}

// honeypot: real visitors never fill this in
if (clean((string)($_POST['website'] ?? ''), 200) !== '') {
    header('Location: /contact-us/thank-you/', true, 303);
    exit;
}

$name    = clean((string)($_POST['name'] ?? ''), 80);
$phone   = clean((string)($_POST['phone'] ?? ''), 20);
$email   = clean((string)($_POST['email'] ?? ''), 120);
$service = clean((string)($_POST['service'] ?? ''), 80);
$message = clean((string)($_POST['message'] ?? ''), 2000);

$errors = [];
if (mb_strlen($name) < 2) $errors[] = 'Please enter your name.';
if (!preg_match('/^[+()\d\s\-]{7,20}$/', $phone)) $errors[] = 'Please enter a valid phone number.';
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) $errors[] = 'Please enter a valid email address.';
if (mb_strlen($message) < 10) $errors[] = 'Please tell us a little more about the project (at least 10 characters).';
if ($errors) {
    page(422, 'Check your details', 'Please check your details', '<ul>' . implode('', array_map(fn($e) => '<li>' . htmlspecialchars($e) . '</li>', $errors)) . '</ul>');
}

// simple per-IP rate limit (files in the system temp folder)
$ip = preg_replace('/[^0-9a-fA-F:.]/', '', (string)($_SERVER['REMOTE_ADDR'] ?? 'x'));
$f = sys_get_temp_dir() . '/tcc_form_' . md5($ip);
$hits = array_filter(is_file($f) ? (array)json_decode((string)file_get_contents($f), true) : [], fn($t) => is_int($t) && $t > time() - 3600);
if (count($hits) >= MAX_PER_HOUR_PER_IP) {
    page(429, 'Too many requests', 'Too many requests', '<p>Please try again later, or call us on +92 321 8889004.</p>');
}
$hits[] = time();
@file_put_contents($f, json_encode(array_values($hits)));

$subject = 'Website enquiry: ' . ($service !== '' ? $service : 'Construction') . ' - ' . $name;
$body = "Name: $name\nPhone: $phone\nEmail: $email\nService: $service\n\n$message\n\n--\nSent from the contact form at tayyabconstructioncompany.com";
$headers = [
    'From' => 'Tayyab Construction Website <' . SENDER . '>',
    'Reply-To' => $name === '' ? $email : (str_replace(['"', "\r", "\n"], '', $name) . ' <' . $email . '>'),
    'MIME-Version' => '1.0',
    'Content-Type' => 'text/plain; charset=UTF-8',
    'X-Mailer' => 'PHP/' . PHP_VERSION,
];
$ok = mail(RECIPIENT, mb_encode_mimeheader($subject, 'UTF-8'), $body, $headers, '-f' . SENDER);
if (!$ok) {
    page(500, 'Message not sent', 'Sorry, your message could not be sent', '<p>Please call +92 321 8889004 or email ' . htmlspecialchars(RECIPIENT) . ' directly.</p>');
}
header('Location: /contact-us/thank-you/', true, 303);
exit;
