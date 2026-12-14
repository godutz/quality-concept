<?php
// Contact form endpoint for www.quality-concept.ro (static site on Cloudflare Pages).
// Lives on the Romarg hosting at https://quality-concept.ro/pal-form-send.php and sends mail with PHP mail().
// Deployed by hand via cPanel; source of truth is server/pal-form-send.php in the repo.

$TO = 'office.palart@gmail.com';
$FROM = 'site@quality-concept.ro';
$ALLOWED = ['https://www.quality-concept.ro', 'https://quality-concept.pages.dev'];

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if (in_array($origin, $ALLOWED, true)) {
  header('Access-Control-Allow-Origin: ' . $origin);
  header('Vary: Origin');
  header('Access-Control-Allow-Methods: POST, OPTIONS');
  header('Access-Control-Allow-Headers: Content-Type, Accept');
}
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(204); exit; }
header('Content-Type: application/json; charset=utf-8');
function out($code, $ok, $msg = '') { http_response_code($code); echo json_encode(['ok' => $ok, 'error' => $msg]); exit; }
if ($_SERVER['REQUEST_METHOD'] !== 'POST') out(405, false, 'method');
if ($origin !== '' && !in_array($origin, $ALLOWED, true)) out(403, false, 'origin');

$raw = file_get_contents('php://input');
$d = json_decode($raw, true);
if (!is_array($d)) $d = $_POST;
if (!empty($d['_gotcha'])) out(200, true); // bot: pretend success

$clean = function ($k, $max) use ($d) {
  $v = trim((string)($d[$k] ?? ''));
  $v = str_replace(["\r", "\0"], '', $v);
  return mb_substr($v, 0, $max);
};
$tip = $clean('tip', 40);
$nume = str_replace("\n", ' ', $clean('nume', 120));
$email = str_replace("\n", '', $clean('email', 160));
$tel = str_replace("\n", ' ', $clean('telefon', 40));
$mesaj = $clean('mesaj', 5000);
if ($nume === '' || $mesaj === '' || $tel === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) out(422, false, 'fields');

// Light rate limit: max 5 messages per IP per hour.
$ip = $_SERVER['REMOTE_ADDR'] ?? 'x';
$f = sys_get_temp_dir() . '/palform_' . md5($ip);
$hits = array_filter(explode(',', @file_get_contents($f) ?: ''), fn($t) => $t !== '' && (time() - (int)$t) < 3600);
if (count($hits) >= 5) out(429, false, 'rate');
$hits[] = time(); @file_put_contents($f, implode(',', $hits));

$subject = '=?UTF-8?B?' . base64_encode('Cerere ofertă de pe site – ' . ($tip ?: 'Proiect') . ' – ' . $nume) . '?=';
$body = "Mesaj nou trimis din formularul de pe www.quality-concept.ro\n\n"
  . "Tip proiect: $tip\nNume: $nume\nEmail: $email\nTelefon: $tel\n\nMesaj:\n$mesaj\n\n"
  . "—\nRăspunde direct la acest email pentru a-i scrie clientului.";
$headers = "From: Site Pal Art <$FROM>\r\nReply-To: $nume <$email>\r\nMIME-Version: 1.0\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: 8bit";
$ok = mail($TO, $subject, $body, $headers, '-f' . $FROM);
out($ok ? 200 : 500, $ok, $ok ? '' : 'mail');
