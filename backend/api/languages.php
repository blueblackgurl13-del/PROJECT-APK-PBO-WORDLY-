<?php
require_once __DIR__ . '/config.php';
$stmt = $pdo->query('SELECT code, name, native_name, category FROM languages ORDER BY sort_order');
echo json_encode(['ok' => true, 'languages' => $stmt->fetchAll()], JSON_UNESCAPED_UNICODE);
