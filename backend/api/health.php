<?php
require_once __DIR__.'/config.php';
try { $pdo->query('SELECT 1'); respond(['ok'=>true,'service'=>'WORDLY API','database'=>'connected']); }
catch(Throwable $e){ respond(['ok'=>false,'service'=>'WORDLY API','database'=>'error'],500); }
