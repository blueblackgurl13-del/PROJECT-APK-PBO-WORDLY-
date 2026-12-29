<?php
require_once __DIR__ . '/config.php';
$user = current_user($pdo);
if (!$user) respond(['ok'=>false,'message'=>'Sesi login berakhir. Silakan masuk kembali.'],401);
$uid=(int)$user['id'];
$method=$_SERVER['REQUEST_METHOD'];

if ($method==='GET') {
    $q=$pdo->prepare('SELECT coins,xp,streak_days,current_level FROM user_progress WHERE user_id=? ORDER BY updated_at DESC LIMIT 1');
    $q->execute([$uid]); $progress=$q->fetch() ?: ['coins'=>0,'xp'=>0,'streak_days'=>0,'current_level'=>1];
    $q=$pdo->prepare('SELECT state_json FROM user_dashboard_state WHERE user_id=? LIMIT 1');
    $q->execute([$uid]); $extra=$q->fetch();
    $state=$extra ? json_decode($extra['state_json'],true) : [];
    if(!is_array($state))$state=[];
    // Ringkasan 7 hari dihitung dari log aktivitas server, bukan angka contoh di UI.
    $weekly=array_fill(0,7,0);
    $q=$pdo->prepare("SELECT WEEKDAY(created_at) AS day_index,COUNT(*) AS total
        FROM user_activity WHERE user_id=? AND created_at>=DATE_SUB(CURDATE(),INTERVAL 6 DAY)
        GROUP BY WEEKDAY(created_at)");
    $q->execute([$uid]);
    foreach($q->fetchAll() as $r)$weekly[(int)$r['day_index']]=(int)$r['total'];
    $q=$pdo->prepare("SELECT COALESCE(JSON_UNQUOTE(JSON_EXTRACT(details_json,'$.type')),'practice') AS kind,COUNT(*) AS total
        FROM user_activity WHERE user_id=? GROUP BY kind");
    $q->execute([$uid]);$counts=['lesson'=>0,'game'=>0,'speaking'=>0,'focus'=>0,'practice'=>0];
    foreach($q->fetchAll() as $r){$kind=(string)$r['kind'];if(array_key_exists($kind,$counts))$counts[$kind]=(int)$r['total'];}
    $state['activities']=$weekly;
    $state['lesson']=$counts['lesson'];$state['game']=$counts['game'];$state['speaking']=$counts['speaking'];
    respond(['ok'=>true,'progress'=>[
        'coins'=>(int)$progress['coins'],'xp'=>(int)$progress['xp'],'streak'=>(int)$progress['streak_days'],
        'state'=>$state,'activities'=>$weekly,
        'counts'=>['lesson'=>$counts['lesson'],'game'=>$counts['game'],'speaking'=>$counts['speaking'],'focus'=>$counts['focus']]
    ]]);
}
if ($method==='POST') {
    $in=json_input();
    $language=preg_replace('/[^a-z]/','',strtolower((string)($in['language']??'en')));
    $coins=max(0,min(10000000,(int)($in['coins']??0)));
    $xp=max(0,min(10000000,(int)($in['xp']??0)));
    $streak=max(0,min(10000,(int)($in['streak']??0)));
    $state=$in['state']??[];
    if (!is_array($state)) respond(['ok'=>false,'message'=>'Format progress tidak valid.'],422);
    $json=json_encode($state,JSON_UNESCAPED_UNICODE);
    $pdo->beginTransaction();
    try {
        $q=$pdo->prepare('INSERT INTO user_progress(user_id,language_code,xp,coins,streak_days,current_level) VALUES(?,?,?,?,?,?) ON DUPLICATE KEY UPDATE xp=VALUES(xp),coins=VALUES(coins),streak_days=VALUES(streak_days),current_level=VALUES(current_level)');
        $q->execute([$uid,$language ?: 'en',$xp,$coins,$streak,max(1,(int)floor($xp/100)+1)]);
        $activity=$in['activity']??null;
        if(is_array($activity) && !empty($activity['eventKey'])){
            $eventKey=substr((string)$activity['eventKey'],0,80);
            $type=preg_replace('/[^a-z_]/','',strtolower((string)($activity['type']??'practice')));
            if(!in_array($type,['lesson','game','speaking','focus','practice'],true))$type='practice';
            $details=['type'=>$type,'title'=>mb_substr((string)($activity['title']??'Aktivitas WORDLY'),0,120),
                'detail'=>mb_substr((string)($activity['detail']??''),0,255),
                'language'=>$language ?: 'en','eventKey'=>$eventKey];
            $ins=$pdo->prepare('INSERT IGNORE INTO user_activity(user_id,activity_type,details_json,event_key) VALUES(?,?,?,?)');
            $ins->execute([$uid,$type,json_encode($details,JSON_UNESCAPED_UNICODE),$eventKey]);
        }
        $q=$pdo->prepare('INSERT INTO user_dashboard_state(user_id,state_json) VALUES(?,?) ON DUPLICATE KEY UPDATE state_json=VALUES(state_json)');
        $q->execute([$uid,$json]);
        $pdo->commit();
        respond(['ok'=>true,'message'=>'Progress dan aktivitas tersimpan.']);
    } catch(Throwable $e) {
        if($pdo->inTransaction())$pdo->rollBack();
        error_log('[WORDLY dashboard] '.$e->getMessage());
        respond(['ok'=>false,'message'=>'Progress gagal disimpan. Periksa migrasi dashboard dan aktivitas.'],500);
    }
}
respond(['ok'=>false,'message'=>'Method tidak didukung.'],405);
