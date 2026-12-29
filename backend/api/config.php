<?php
// WORDLY backend configuration. Copy backend/.env.example to backend/.env and edit values.
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(204); exit; }

function envv(string $key, string $default = ''): string {
    static $values = null;
    if ($values === null) {
        $values = [];
        $file = dirname(__DIR__) . '/.env';
        if (is_file($file)) {
            foreach (file($file, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) as $line) {
                $line = trim($line);
                if ($line === '' || str_starts_with($line, '#') || !str_contains($line, '=')) continue;
                [$k, $v] = explode('=', $line, 2); $values[trim($k)] = trim(trim($v), "\"'");
            }
        }
    }
    return $values[$key] ?? (getenv($key) ?: $default);
}

try {
    $host = envv('DB_HOST', '127.0.0.1'); $db = envv('DB_NAME', 'wordly_db');
    $user = envv('DB_USER', 'root'); $pass = envv('DB_PASS', '');
    $pdo = new PDO("mysql:host=$host;dbname=$db;charset=utf8mb4", $user, $pass,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
         PDO::ATTR_EMULATE_PREPARES => false]);
} catch (PDOException $e) {
    http_response_code(500); echo json_encode(['ok'=>false,'message'=>'Database connection failed. Check WORDLY backend configuration.']); exit;
}
function json_input(): array { $v = json_decode(file_get_contents('php://input'), true); return is_array($v) ? $v : []; }
function respond(array $data, int $status=200): never { http_response_code($status); echo json_encode($data, JSON_UNESCAPED_UNICODE); exit; }
function bearer_token(): string { $h = $_SERVER['HTTP_AUTHORIZATION'] ?? ''; return preg_match('/Bearer\s+(\S+)/i', $h, $m) ? $m[1] : ''; }
function issue_token(PDO $pdo, int $userId): string {
    $raw = bin2hex(random_bytes(32)); $hash = hash('sha256', $raw);
    $pdo->prepare('INSERT INTO user_sessions(user_id,token_hash,expires_at) VALUES(?,?,DATE_ADD(UTC_TIMESTAMP(), INTERVAL 30 DAY))')->execute([$userId,$hash]);
    return $raw;
}
function current_user(PDO $pdo): ?array {
    $token = bearer_token(); if (!$token) return null;
    $q=$pdo->prepare('SELECT u.id,u.display_name,u.username,u.email,u.nim,u.email_verified FROM user_sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=? AND s.expires_at>UTC_TIMESTAMP() AND s.revoked_at IS NULL LIMIT 1');
    $q->execute([hash('sha256',$token)]); return $q->fetch() ?: null;
}
function send_wordly_email(string $to, string $subject, string $body): bool {
    $from = envv('MAIL_FROM', 'no-reply@wordly.local');
    return @mail($to, $subject, $body, "From: WORDLY <$from>\r\nContent-Type: text/plain; charset=UTF-8");
}
function http_json(string $url, array $headers=[]): array {
    $ch=curl_init($url); curl_setopt_array($ch,[CURLOPT_RETURNTRANSFER=>true,CURLOPT_HTTPHEADER=>$headers,CURLOPT_TIMEOUT=>20]);
    $raw=curl_exec($ch); $status=(int)curl_getinfo($ch,CURLINFO_HTTP_CODE); curl_close($ch);
    $data=json_decode((string)$raw,true); if ($status>=400 || !is_array($data)) throw new RuntimeException('OAuth provider request failed'); return $data;
}
