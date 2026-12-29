<?php
require_once __DIR__ . '/config.php';
$action = $_GET['action'] ?? '';
$in = json_input();

if ($action === 'register' && $_SERVER['REQUEST_METHOD']==='POST') {
    $name=trim($in['name']??'');
    $email=strtolower(trim($in['email']??''));
    $password=$in['password']??'';
    $nim=trim($in['nim']??'');
    $base=preg_replace('/[^a-z0-9_]/','',strtolower(str_replace(' ','_', $name)));
    $base=substr($base ?: 'wordly',0,23);
    $username=$base.'_'.random_int(1000,9999);

    if ($name==='' || !filter_var($email,FILTER_VALIDATE_EMAIL) || strlen($password)<6) {
        respond(['ok'=>false,'message'=>'Isi nama, email yang valid, dan password minimal 6 karakter.'],422);
    }

    // Email and NIM must be unique. NIM is optional, but if supplied it cannot duplicate.
    $dup=$pdo->prepare('SELECT email,nim FROM users WHERE email=? OR (? <> "" AND nim=?) LIMIT 1');
    $dup->execute([$email,$nim,$nim]);
    $existing=$dup->fetch();
    if ($existing) {
        if (strcasecmp((string)$existing['email'],$email)===0) {
            respond(['ok'=>false,'message'=>'Email ini sudah memiliki akun WORDLY. Silakan masuk menggunakan email dan password tersebut.'],409);
        }
        if ($nim!=='' && (string)$existing['nim']===$nim) {
            respond(['ok'=>false,'message'=>'NIM ini sudah digunakan oleh akun WORDLY lain. Gunakan NIM yang berbeda atau kosongkan jika tidak diperlukan.'],409);
        }
    }

    $algo = in_array('argon2id', password_algos(), true) ? PASSWORD_ARGON2ID : PASSWORD_DEFAULT;
    $hash=password_hash($password,$algo);
    if ($hash===false) respond(['ok'=>false,'message'=>'Server gagal mengamankan password.'],500);

    try {
        $pdo->beginTransaction();
        $q=$pdo->prepare('INSERT INTO users(display_name,username,email,password_hash,nim,email_verified,status) VALUES(?,?,?,?,?,1,"active")');
        $q->execute([$name,$username,$email,$hash,$nim!==''?$nim:null]);
        $uid=(int)$pdo->lastInsertId();
        $pdo->prepare("INSERT INTO user_settings(user_id,app_language) VALUES(?,'id')")->execute([$uid]);
        $pdo->prepare("INSERT INTO user_progress(user_id,language_code,xp,coins,streak_days,current_level) VALUES(?,'en',0,0,0,1)")->execute([$uid]);
        $pdo->commit();

        // Create a session immediately: no email verification step.
        $token=issue_token($pdo,$uid);
        respond([
            'ok'=>true,
            'message'=>'Akun WORDLY berhasil dibuat! Selamat datang.',
            'token'=>$token,
            'user'=>['id'=>$uid,'name'=>$name,'username'=>$username,'email'=>$email]
        ]);
    } catch(PDOException $e) {
        if($pdo->inTransaction()) $pdo->rollBack();
        error_log('[WORDLY register] SQLSTATE='.$e->getCode().' message='.$e->getMessage());
        if ((string)$e->getCode()==='23000') {
            respond(['ok'=>false,'message'=>'Email atau NIM sudah digunakan oleh akun lain.'],409);
        }
        respond(['ok'=>false,'message'=>'Akun belum bisa disimpan. Periksa database WORDLY dan log PHP XAMPP.'],500);
    }
}
if ($action === 'login' && $_SERVER['REQUEST_METHOD']==='POST') {
    $identity=strtolower(trim($in['identity']??'')); $password=$in['password']??''; $ipHash=hash('sha256',$_SERVER['REMOTE_ADDR']??'unknown');
    $pdo->prepare('DELETE FROM login_attempts WHERE attempted_at < DATE_SUB(UTC_TIMESTAMP(), INTERVAL 1 DAY)')->execute();
    $q=$pdo->prepare('SELECT COUNT(*) FROM login_attempts WHERE identity_key=? AND ip_hash=? AND attempted_at>DATE_SUB(UTC_TIMESTAMP(), INTERVAL 15 MINUTE)');$q->execute([hash('sha256',$identity),$ipHash]);
    if((int)$q->fetchColumn()>=8) respond(['ok'=>false,'message'=>'Terlalu banyak percobaan login. Coba lagi dalam 15 menit.'],429);
    $q=$pdo->prepare('SELECT id,display_name,username,email,password_hash,email_verified,status FROM users WHERE email=? OR nim=? LIMIT 1'); $q->execute([$identity,$identity]); $u=$q->fetch();
    if(!$u || !$u['password_hash'] || !password_verify($password,$u['password_hash'])) { $pdo->prepare('INSERT INTO login_attempts(identity_key,ip_hash) VALUES(?,?)')->execute([hash('sha256',$identity),$ipHash]); respond(['ok'=>false,'message'=>'Email/NIM atau password tidak sesuai.'],401); }
    $pdo->prepare('DELETE FROM login_attempts WHERE identity_key=? AND ip_hash=?')->execute([hash('sha256',$identity),$ipHash]);
    if($u['status']!=='active') respond(['ok'=>false,'message'=>'Akun WORDLY sedang dinonaktifkan.'],403);
    $token=issue_token($pdo,(int)$u['id']); respond(['ok'=>true,'token'=>$token,'user'=>['id'=>$u['id'],'name'=>$u['display_name'],'username'=>$u['username'],'email'=>$u['email']]]);
}
if ($action === 'me' && $_SERVER['REQUEST_METHOD']==='GET') { $u=current_user($pdo); if(!$u)respond(['ok'=>false,'message'=>'Sesi tidak valid.'],401); unset($u['email_verified']); respond(['ok'=>true,'user'=>$u]); }
if ($action === 'logout' && $_SERVER['REQUEST_METHOD']==='POST') { $t=bearer_token(); if($t)$pdo->prepare('UPDATE user_sessions SET revoked_at=UTC_TIMESTAMP() WHERE token_hash=?')->execute([hash('sha256',$t)]); respond(['ok'=>true,'message'=>'Berhasil logout.']); }
if ($action === 'forgot' && $_SERVER['REQUEST_METHOD']==='POST') {
    $email=strtolower(trim($in['email']??'')); if(filter_var($email,FILTER_VALIDATE_EMAIL)) {
        $q=$pdo->prepare('SELECT id,display_name FROM users WHERE email=?');$q->execute([$email]);$u=$q->fetch();
        if($u){$token=bin2hex(random_bytes(32));$pdo->prepare('INSERT INTO password_resets(user_id,token_hash,expires_at) VALUES(?,?,DATE_ADD(UTC_TIMESTAMP(), INTERVAL 30 MINUTE))')->execute([$u['id'],hash('sha256',$token)]);$link=envv('PUBLIC_BASE_URL','http://localhost/wordly/backend').'/api/reset.php?token='.urlencode($token);send_wordly_email($email,'Reset password WORDLY',"Gunakan tautan ini untuk mengatur ulang password (30 menit):\n$link");}
    } respond(['ok'=>true,'message'=>'Jika email terdaftar, instruksi reset akan dikirim.']);
}
if ($action === 'oauth-start' && $_SERVER['REQUEST_METHOD']==='POST') {
    $provider=strtolower($in['provider']??''); if(!in_array($provider,['google','microsoft'],true))respond(['ok'=>false,'message'=>'Provider tidak dikenal.'],422);
    $client=envv(strtoupper($provider).'_CLIENT_ID'); $secret=envv(strtoupper($provider).'_CLIENT_SECRET'); $redirect=envv('OAUTH_REDIRECT_URI');
    if(!$client || !$secret || !$redirect)respond(['ok'=>false,'message'=>'OAuth belum dikonfigurasi. Isi Client ID dan OAUTH_REDIRECT_URI di backend/.env.'],503);
    $state=bin2hex(random_bytes(24)); $pdo->prepare('INSERT INTO oauth_states(state_hash,provider,expires_at) VALUES(?,?,DATE_ADD(UTC_TIMESTAMP(), INTERVAL 10 MINUTE))')->execute([hash('sha256',$state),$provider]);
    if($provider==='google')$url='https://accounts.google.com/o/oauth2/v2/auth?'.http_build_query(['client_id'=>$client,'redirect_uri'=>$redirect,'response_type'=>'code','scope'=>'openid email profile','state'=>$state,'prompt'=>'select_account']);
    else $tenant=envv('MICROSOFT_TENANT','common'); $url='https://login.microsoftonline.com/'.rawurlencode($tenant).'/oauth2/v2.0/authorize?'.http_build_query(['client_id'=>$client,'redirect_uri'=>$redirect,'response_type'=>'code','response_mode'=>'query','scope'=>'openid profile email User.Read','state'=>$state,'prompt'=>'select_account']);
    respond(['ok'=>true,'state'=>$state,'url'=>$url]);
}
if ($action === 'oauth-poll' && $_SERVER['REQUEST_METHOD']==='POST') {
    $state=$in['state']??''; $q=$pdo->prepare('SELECT id,token,user_id FROM oauth_handoffs WHERE state_hash=? AND expires_at>UTC_TIMESTAMP() LIMIT 1');$q->execute([hash('sha256',$state)]);$h=$q->fetch();
    if(!$h)respond(['ok'=>true,'pending'=>true]); $pdo->prepare('DELETE FROM oauth_handoffs WHERE id=?')->execute([$h['id']]);
    $u=$pdo->prepare('SELECT id,display_name,email FROM users WHERE id=?');$u->execute([$h['user_id']]);respond(['ok'=>true,'pending'=>false,'token'=>$h['token'],'user'=>$u->fetch()]);
}
respond(['ok'=>false,'message'=>'Endpoint tidak ditemukan.'],404);
