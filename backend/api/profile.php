<?php
require_once __DIR__ . '/config.php';
$user = current_user($pdo);
if (!$user) respond(['ok'=>false,'message'=>'Sesi login berakhir. Silakan masuk kembali.'],401);
$uid=(int)$user['id'];

function profile_user_payload(PDO $pdo, int $uid): array {
    $q=$pdo->prepare("SELECT u.display_name,u.username,u.email,s.avatar_data,s.avatar_zoom,
        u.username_changed_at,
        CASE WHEN u.username_changed_at IS NULL THEN NULL
             ELSE DATE_FORMAT(DATE_ADD(u.username_changed_at, INTERVAL 7 DAY),'%Y-%m-%d %H:%i:%s') END AS username_next_change_at
        FROM users u LEFT JOIN user_settings s ON s.user_id=u.id WHERE u.id=? LIMIT 1");
    $q->execute([$uid]); $row=$q->fetch();
    if(!$row) respond(['ok'=>false,'message'=>'Akun tidak ditemukan.'],404);
    return [
        'id'=>$uid,'name'=>$row['display_name'],'username'=>$row['username'],'email'=>$row['email'],
        'avatarData'=>$row['avatar_data'],'avatarZoom'=>(float)($row['avatar_zoom']??1),
        'usernameChangedAt'=>$row['username_changed_at'],
        'usernameNextChangeAt'=>$row['username_next_change_at']
    ];
}
if ($_SERVER['REQUEST_METHOD']==='GET') {
    respond(['ok'=>true,'user'=>profile_user_payload($pdo,$uid)]);
}
if ($_SERVER['REQUEST_METHOD']==='POST') {
    $in=json_input();
    $name=trim((string)($in['name']??''));
    $username=trim((string)($in['username']??''));
    if($name==='' || mb_strlen($name)>100) respond(['ok'=>false,'message'=>'Nama tampilan wajib diisi (maksimal 100 karakter).'],422);
    if(!preg_match('/^[A-Za-z0-9_]{3,20}$/',$username)) respond(['ok'=>false,'message'=>'Username harus 3–20 karakter, hanya huruf, angka, dan garis bawah.'],422);
    $avatar=$in['avatarData']??null;
    if($avatar!==null && (!is_string($avatar) || !preg_match('/^data:image\/(jpeg|png|webp);base64,/', $avatar) || strlen($avatar)>1400000))
        respond(['ok'=>false,'message'=>'Foto tidak valid atau terlalu besar. Pilih gambar maksimal sekitar 1 MB.'],422);
    $zoom=max(1,min(1.8,(float)($in['avatarZoom']??1)));
    try {
        $pdo->beginTransaction();
        $lock=$pdo->prepare('SELECT username,username_changed_at FROM users WHERE id=? FOR UPDATE');
        $lock->execute([$uid]); $current=$lock->fetch();
        if(!$current){$pdo->rollBack();respond(['ok'=>false,'message'=>'Akun tidak ditemukan.'],404);}
        $oldUsername=(string)($current['username']??'');
        if(strtolower($username)!==strtolower($oldUsername) && !empty($current['username_changed_at'])) {
            $check=$pdo->prepare('SELECT TIMESTAMPDIFF(SECOND,UTC_TIMESTAMP(),DATE_ADD(username_changed_at,INTERVAL 7 DAY)) AS wait_seconds FROM users WHERE id=?');
            $check->execute([$uid]); $wait=(int)$check->fetchColumn();
            if($wait>0){
                $pdo->rollBack();
                $days=(int)ceil($wait/86400);
                respond(['ok'=>false,'message'=>"Username hanya dapat diganti setiap 7 hari. Coba lagi sekitar {$days} hari lagi.",'retryAfterSeconds'=>$wait],429);
            }
        }
        if(strtolower($username)!==strtolower($oldUsername)){
            $up=$pdo->prepare('UPDATE users SET username=?,username_changed_at=UTC_TIMESTAMP(),display_name=? WHERE id=?');
            $up->execute([$username,$name,$uid]);
        } else {
            $pdo->prepare('UPDATE users SET display_name=? WHERE id=?')->execute([$name,$uid]);
        }
        $pdo->prepare('UPDATE user_settings SET avatar_data=?,avatar_zoom=? WHERE user_id=?')->execute([$avatar,$zoom,$uid]);
        $pdo->commit();
        respond(['ok'=>true,'message'=>'Profil berhasil disimpan ke akun WORDLY.','user'=>profile_user_payload($pdo,$uid)]);
    } catch(PDOException $e) {
        if($pdo->inTransaction())$pdo->rollBack();
        if($e->getCode()==='23000') respond(['ok'=>false,'message'=>'Username tersebut sudah digunakan. Silakan pilih username lain.'],409);
        error_log('[WORDLY profile] '.$e->getMessage());
        respond(['ok'=>false,'message'=>'Profil gagal disimpan. Pastikan migrasi username sudah dijalankan.'],500);
    } catch(Throwable $e) {
        if($pdo->inTransaction())$pdo->rollBack();
        error_log('[WORDLY profile] '.$e->getMessage());
        respond(['ok'=>false,'message'=>'Profil gagal disimpan.'],500);
    }
}
respond(['ok'=>false,'message'=>'Method tidak didukung.'],405);
