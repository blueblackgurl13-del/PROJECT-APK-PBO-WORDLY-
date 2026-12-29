const screens = [...document.querySelectorAll(".screen")];
function showScreen(id) {
  screens.forEach(s => s.classList.toggle("active", s.id === id));
}
const interfaceLanguages = [
  ["🇮🇩","Bahasa Indonesia","id"], ["🇬🇧","English","en"],
  ["🇰🇷","한국어","ko"], ["🇯🇵","日本語","ja"],
  ["🇨🇳","中文","zh"], ["🇪🇸","Español","es"],
  ["🇫🇷","Français","fr"], ["🇩🇪","Deutsch","de"]
];
const learningLanguages = [
  ["🇬🇧","English","en"],["🇰🇷","Korean","ko"],["🇯🇵","Japanese","ja"],
  ["🇨🇳","Mandarin","zh"],["🇪🇸","Spanish","es"],["🇫🇷","French","fr"],
  ["🇩🇪","German","de"],["🇮🇹","Italian","it"],["🇵🇹","Portuguese","pt"],
  ["🇸🇦","Arabic","ar"],["🇹🇭","Thai","th"],["🇻🇳","Vietnamese","vi"],
  ["🇷🇺","Russian","ru"],["🇳🇱","Dutch","nl"],["🇹🇷","Turkish","tr"],
  ["🇬🇷","Greek","el"],["🇵🇱","Polish","pl"],["🇮🇳","Hindi","hi"],
  ["🇮🇷","Persian","fa"],["🇮🇩","Indonesian","id"]
];
let selectedInterface = localStorage.getItem("wordly_app_language") || "id";
let selectedLearning = localStorage.getItem("wordly_learning_language") || "en";

const interfaceCopy = {
  id: { title: "Pilih Bahasa Aplikasi", subtitle: "Pilih bahasa untuk tampilan aplikasi", continue: "Lanjutkan", footnote: "Kamu bisa mengubahnya lagi kapan saja melalui Settings." },
  en: { title: "Choose App Language", subtitle: "Choose the language for the app interface", continue: "Continue", footnote: "You can change this anytime in Settings." },
  ko: { title: "앱 언어 선택", subtitle: "앱에서 사용할 언어를 선택하세요", continue: "계속하기", footnote: "설정에서 언제든지 변경할 수 있습니다." },
  ja: { title: "アプリの言語を選択", subtitle: "アプリの表示言語を選択してください", continue: "続ける", footnote: "設定からいつでも変更できます。" },
  zh: { title: "选择应用语言", subtitle: "选择应用界面使用的语言", continue: "继续", footnote: "你可以随时在设置中更改。" },
  es: { title: "Elegir idioma de la aplicación", subtitle: "Elige el idioma de la interfaz", continue: "Continuar", footnote: "Puedes cambiarlo cuando quieras en Ajustes." },
  fr: { title: "Choisir la langue de l’application", subtitle: "Choisissez la langue de l’interface", continue: "Continuer", footnote: "Vous pourrez la modifier dans les paramètres." },
  de: { title: "App-Sprache auswählen", subtitle: "Wähle die Sprache der App-Oberfläche", continue: "Weiter", footnote: "Du kannst dies jederzeit in den Einstellungen ändern." }
};

const WORDLY_UI_TRANSLATIONS = {"en": {"Pilih bahasa untuk tampilan aplikasi": "Choose a language for the app interface", "Lanjutkan": "Continue", "Kamu bisa mengubahnya lagi kapan saja melalui Settings.": "You can change this anytime in Settings.", "Masuk (Login)": "Log in", "Daftar (Sign Up)": "Sign up", "Masuk ke Akunmu": "Log in to your account", "Lanjutkan petualangan belajar bahasamu.": "Continue your language-learning adventure.", "Ingat saya": "Remember me", "Lupa Password?": "Forgot password?", "Masuk": "Log in", "Belum punya akun?": "Don't have an account?", "Daftar sekarang": "Sign up now", "Buat Akun WORDLY": "Create a WORDLY account", "Daftar dan mulai petualangan belajarmu.": "Sign up and start your learning adventure.", "Saya setuju dengan ketentuan WORDLY": "I agree to WORDLY's terms", "Daftar Sekarang": "Sign up now", "Sudah punya akun?": "Already have an account?", "Masuk sekarang": "Log in now", "Pilih Bahasa yang Ingin Dipelajari": "Choose a language to learn", "Tersedia 20 bahasa dari seluruh dunia": "20 languages from around the world", "Bahasa dipilih:": "Selected language:", "Mulai Belajar": "Start learning", "Pilih Bahasa": "Choose language", "Home": "Home", "Learn": "Learn", "Play": "Play", "World": "World", "AI Buddy": "AI Buddy", "Music": "Music", "Progress": "Progress", "Friends": "Friends", "Profile": "Profile", "Good morning,": "Good morning,", "Continue your learning adventure today!": "Continue your learning adventure today!", "Quick Play": "Quick Play", "Choose your game": "Choose your game", "Daily Quest": "Daily Quest", "Learn 1 lesson": "Learn 1 lesson", "Play a game": "Play a game", "Practice speaking": "Practice speaking", "Streak": "Streak", "Learning Stats": "Learning Stats", "This Week": "This Week", "This Month": "This Month", "Achievements": "Achievements", "View All": "View All", "Simpan perubahan": "Save changes", "Foto profil": "Profile photo", "Pilih foto dari galeri perangkatmu.": "Choose a photo from your device gallery.", "Pilih foto": "Choose photo", "Sesuaikan ukuran foto": "Adjust photo size", "Nama tampilan": "Display name", "Target belajar harian": "Daily learning goal", "Teman berhasil ditambahkan.": "Friend added successfully.", "Teman berhasil ditambahkan": "Friend added successfully.", "Belum ada teman ditambahkan.": "No friends added yet.", "Tambah teman": "Add friend", "Nama teman belajar": "Friend's name", "Tulis pertanyaan atau kalimat...": "Type a question or sentence...", "Kirim": "Send", "Mainkan": "Play", "Susun huruf menjadi kosakata yang benar.": "Arrange the letters to form the correct word.", "Cocokkan kata dengan artinya.": "Match words with their meanings.", "Baca cerita pendek dan jawab pertanyaan.": "Read a short story and answer questions.", "Selesaikan tantangan harian.": "Complete the daily challenge.", "Jelajahi pulau pembelajaran dan buka area baru seiring progresmu.": "Explore learning islands and unlock new areas as you progress.", "Completed": "Completed", "Current area": "Current area", "Locked": "Locked", "Teman latihan": "Practice friends", "Kelola informasi profil dan preferensi WORDLY.": "Manage your profile information and WORDLY preferences.", "Email": "Email", "5 menit": "5 minutes", "10 menit": "10 minutes", "15 menit": "15 minutes", "20 menit": "20 minutes", "Halaman WORDLY.": "WORDLY page.", "Level 1": "Level 1", "Belum ada teman ditambahkan": "No friends added yet.", "Pilih bahasa": "Choose language", "Bahasa aplikasi": "App language", "App Language": "App language", "Selesai": "Complete", "Mulai latihan": "Start practice", "Putar suara": "Play audio", "Lihat semua": "View all", "Cari bahasa...": "Search languages...", "Continue Learning": "Continue Learning", "Start learning": "Start learning", "Choose a language to learn": "Choose a language to learn", "Selected language:": "Selected language:", "Back": "Back", "Save changes": "Save changes", "Profile photo": "Profile photo", "Choose photo": "Choose photo", "Adjust photo size": "Adjust photo size", "Daily learning goal": "Daily learning goal", "Senang bertemu lagi!": "Nice to see you again!", "Masuk dan lanjutkan perjalananmu menjelajahi dunia bahasa bersama WORDLY.": "Log in and continue exploring the world of languages with WORDLY.", "Petualangan baru menantimu!": "A new adventure awaits!", "Buat akun WORDLY dan mulai belajar bahasa dengan cara yang seru dan interaktif.": "Create a WORDLY account and start learning languages in a fun, interactive way.", "← Kembali ke Welcome": "← Back to Welcome", "Nama lengkap": "Full name", "Alamat email": "Email address", "Buat password": "Create password", "Konfirmasi password": "Confirm password", "NIM (opsional)": "Student ID (optional)", "Search languages, lessons, or topics...": "Search languages, lessons, or topics..."}, "ko": {"Pilih bahasa untuk tampilan aplikasi": "앱 인터페이스 언어를 선택하세요", "Lanjutkan": "계속", "Kamu bisa mengubahnya lagi kapan saja melalui Settings.": "설정에서 언제든지 변경할 수 있습니다.", "Masuk (Login)": "로그인", "Daftar (Sign Up)": "회원가입", "Masuk ke Akunmu": "계정에 로그인", "Lanjutkan petualangan belajar bahasamu.": "언어 학습 모험을 계속하세요.", "Ingat saya": "로그인 유지", "Lupa Password?": "비밀번호를 잊으셨나요?", "Masuk": "로그인", "Belum punya akun?": "계정이 없으신가요?", "Daftar sekarang": "지금 가입", "Buat Akun WORDLY": "WORDLY 계정 만들기", "Daftar dan mulai petualangan belajarmu.": "가입하고 학습 모험을 시작하세요.", "Saya setuju dengan ketentuan WORDLY": "WORDLY 이용약관에 동의합니다", "Daftar Sekarang": "지금 가입하기", "Sudah punya akun?": "이미 계정이 있으신가요?", "Masuk sekarang": "지금 로그인", "Pilih Bahasa yang Ingin Dipelajari": "배울 언어 선택", "Tersedia 20 bahasa dari seluruh dunia": "전 세계 20개 언어 제공", "Bahasa dipilih:": "선택한 언어:", "Mulai Belajar": "학습 시작", "Home": "홈", "Learn": "학습", "Play": "게임", "World": "월드", "AI Buddy": "AI 친구", "Music": "음악", "Progress": "학습 진도", "Friends": "친구", "Profile": "프로필", "Quick Play": "빠른 게임", "Choose your game": "게임을 선택하세요", "Daily Quest": "일일 퀘스트", "Learn 1 lesson": "레슨 1개 학습하기", "Play a game": "게임 플레이하기", "Practice speaking": "말하기 연습하기", "Streak": "연속 학습", "Learning Stats": "학습 통계", "This Week": "이번 주", "This Month": "이번 달", "Achievements": "업적", "View All": "모두 보기", "Simpan perubahan": "변경사항 저장", "Foto profil": "프로필 사진", "Pilih foto dari galeri perangkatmu.": "기기 갤러리에서 사진을 선택하세요.", "Pilih foto": "사진 선택", "Sesuaikan ukuran foto": "사진 크기 조정", "Nama tampilan": "표시 이름", "Target belajar harian": "일일 학습 목표", "Tambah teman": "친구 추가", "Nama teman belajar": "학습 친구 이름", "Tulis pertanyaan atau kalimat...": "질문이나 문장을 입력하세요...", "Kirim": "보내기", "Mainkan": "플레이", "Completed": "완료", "Current area": "현재 지역", "Locked": "잠김", "Belum ada teman ditambahkan.": "아직 추가된 친구가 없습니다.", "Halaman WORDLY.": "WORDLY 페이지입니다.", "Pilih Bahasa": "언어 선택", "Bahasa aplikasi": "앱 언어", "Selesai": "완료", "Mulai latihan": "연습 시작", "Putar suara": "음성 재생", "Lihat semua": "모두 보기", "Cari bahasa...": "언어 검색...", "Good morning,": "좋은 아침이에요,", "Continue your learning adventure today!": "오늘도 언어 학습 모험을 이어가세요!", "Continue Learning": "이어서 학습하기", "Start learning": "학습 시작", "Choose a language to learn": "배울 언어 선택", "Selected language:": "선택한 언어:", "Back": "뒤로", "Save changes": "변경사항 저장", "Profile photo": "프로필 사진", "Choose photo": "사진 선택", "Adjust photo size": "사진 크기 조정", "Daily learning goal": "일일 학습 목표", "Senang bertemu lagi!": "다시 만나 반가워요!", "Masuk dan lanjutkan perjalananmu menjelajahi dunia bahasa bersama WORDLY.": "로그인하고 WORDLY와 함께 언어의 세계를 계속 탐험하세요.", "Petualangan baru menantimu!": "새로운 모험이 기다리고 있어요!", "Buat akun WORDLY dan mulai belajar bahasa dengan cara yang seru dan interaktif.": "WORDLY 계정을 만들고 재미있고 인터랙티브하게 언어 학습을 시작하세요.", "← Kembali ke Welcome": "← 시작 화면으로 돌아가기", "Nama lengkap": "이름", "Alamat email": "이메일 주소", "Buat password": "비밀번호 만들기", "Konfirmasi password": "비밀번호 확인", "NIM (opsional)": "학번 (선택 사항)", "Search languages, lessons, or topics...": "언어, 레슨 또는 주제 검색..."}, "ja": {"Pilih bahasa untuk tampilan aplikasi": "アプリの表示言語を選択してください", "Lanjutkan": "続ける", "Kamu bisa mengubahnya lagi kapan saja melalui Settings.": "設定からいつでも変更できます。", "Masuk (Login)": "ログイン", "Daftar (Sign Up)": "新規登録", "Masuk ke Akunmu": "アカウントにログイン", "Lanjutkan petualangan belajar bahasamu.": "語学学習の冒険を続けましょう。", "Ingat saya": "ログイン状態を保持する", "Lupa Password?": "パスワードをお忘れですか？", "Masuk": "ログイン", "Belum punya akun?": "アカウントをお持ちでないですか？", "Daftar sekarang": "今すぐ登録", "Buat Akun WORDLY": "WORDLYアカウントを作成", "Daftar dan mulai petualangan belajarmu.": "登録して学習の冒険を始めましょう。", "Saya setuju dengan ketentuan WORDLY": "WORDLYの利用規約に同意します", "Daftar Sekarang": "今すぐ登録", "Sudah punya akun?": "すでにアカウントをお持ちですか？", "Masuk sekarang": "今すぐログイン", "Pilih Bahasa yang Ingin Dipelajari": "学習する言語を選択", "Tersedia 20 bahasa dari seluruh dunia": "世界中の20言語から選べます", "Bahasa dipilih:": "選択中の言語：", "Mulai Belajar": "学習を始める", "Home": "ホーム", "Learn": "学習", "Play": "ゲーム", "World": "ワールド", "AI Buddy": "AIバディ", "Music": "音楽", "Progress": "進捗", "Friends": "友達", "Profile": "プロフィール", "Quick Play": "クイックプレイ", "Choose your game": "ゲームを選択", "Daily Quest": "デイリークエスト", "Learn 1 lesson": "レッスンを1つ学ぶ", "Play a game": "ゲームをプレイ", "Practice speaking": "会話を練習", "Streak": "連続学習", "Learning Stats": "学習統計", "This Week": "今週", "This Month": "今月", "Achievements": "実績", "View All": "すべて表示", "Simpan perubahan": "変更を保存", "Foto profil": "プロフィール写真", "Pilih foto dari galeri perangkatmu.": "端末のギャラリーから写真を選択してください。", "Pilih foto": "写真を選択", "Sesuaikan ukuran foto": "写真サイズを調整", "Nama tampilan": "表示名", "Target belajar harian": "毎日の学習目標", "Tambah teman": "友達を追加", "Nama teman belajar": "学習仲間の名前", "Tulis pertanyaan atau kalimat...": "質問や文章を入力してください...", "Kirim": "送信", "Mainkan": "プレイ", "Completed": "完了", "Current area": "現在のエリア", "Locked": "ロック中", "Belum ada teman ditambahkan.": "まだ友達が追加されていません。", "Halaman WORDLY.": "WORDLYのページです。", "Pilih Bahasa": "言語を選択", "Bahasa aplikasi": "アプリの言語", "Selesai": "完了", "Mulai latihan": "練習を始める", "Putar suara": "音声を再生", "Lihat semua": "すべて表示", "Cari bahasa...": "言語を検索...", "Good morning,": "おはようございます、", "Continue your learning adventure today!": "今日も語学学習の冒険を続けましょう！", "Continue Learning": "学習を続ける", "Start learning": "学習を始める", "Choose a language to learn": "学習する言語を選択", "Selected language:": "選択中の言語：", "Back": "戻る", "Save changes": "変更を保存", "Profile photo": "プロフィール写真", "Choose photo": "写真を選択", "Adjust photo size": "写真サイズを調整", "Daily learning goal": "毎日の学習目標", "Senang bertemu lagi!": "また会えてうれしいです！", "Masuk dan lanjutkan perjalananmu menjelajahi dunia bahasa bersama WORDLY.": "ログインして、WORDLYと一緒に言語の世界を旅し続けましょう。", "Petualangan baru menantimu!": "新しい冒険があなたを待っています！", "Buat akun WORDLY dan mulai belajar bahasa dengan cara yang seru dan interaktif.": "WORDLYのアカウントを作成して、楽しくインタラクティブに言語を学びましょう。", "Belum punya akun? Daftar": "アカウントをお持ちでないですか？ 登録", "Sudah punya akun? Masuk": "すでにアカウントをお持ちですか？ ログイン", "← Kembali": "← 戻る", "← Kembali ke Welcome": "← ウェルカム画面に戻る", "Jelajahi berbagai bahasa, belajar dengan cara yang seru dan interaktif!": "さまざまな言語を、楽しくインタラクティブに学びましょう！", "Belajar sambil bermain dan kumpulkan coins serta XP.": "遊びながら学び、コインとXPを集めましょう。", "Susun huruf menjadi kosakata yang benar.": "文字を並べ替えて正しい単語を作りましょう。", "Cocokkan kata dengan artinya.": "単語と意味をマッチさせましょう。", "Baca cerita pendek dan jawab pertanyaan.": "短い物語を読んで質問に答えましょう。", "Selesaikan tantangan harian.": "毎日のチャレンジをクリアしましょう。", "Jelajahi pulau pembelajaran dan buka area baru seiring progresmu.": "学習の島を探検し、進捗に合わせて新しいエリアを開放しましょう。", "Teman latihan bahasa untuk membantumu memahami kosakata dan kalimat.": "単語や文章の理解をサポートする語学練習パートナーです。", "Gunakan pembaca suara perangkat untuk mendengarkan contoh kalimat.": "端末の音声読み上げ機能で例文を聞きましょう。", "Lihat pencapaian dan aktivitas belajarmu.": "学習の成果とアクティビティを確認しましょう。", "Tambahkan teman belajar dan bangun motivasi bersama.": "学習仲間を追加して、一緒にやる気を高めましょう。", "Kelola informasi profil dan preferensi WORDLY.": "プロフィール情報とWORDLYの設定を管理します。", "Nama lengkap": "氏名", "Alamat email": "メールアドレス", "NIM (opsional)": "学生番号（任意）", "Buat password": "パスワードを作成", "Konfirmasi password": "パスワードを確認", "Memeriksa akun WORDLY...": "WORDLYアカウントを確認しています…", "PLAY TO PRACTICE": "遊んで練習しよう", "Word Puzzle": "ワードパズル", "Word Matching": "ワードマッチ", "Story Mode": "ストーリーモード", "Daily Challenge": "デイリーチャレンジ", "Battle": "バトル", "EXPLORE THE WORDLY WORLD": "WORDLYの世界を探検", "Learning World": "学習ワールド", "Basics Island": "基礎の島", "Daily Life Bay": "日常生活の湾", "Travel Kingdom": "旅行の王国", "Work City": "仕事の街", "Culture Island": "文化の島", "YOUR LANGUAGE COMPANION": "あなたの語学パートナー", "WORDLY Buddy": "WORDLYバディ", "Hai! 👋 Aku bisa bantu latihan kosakata": "こんにちは！👋 単語の練習をお手伝いします。", "Tolong ajari salam dasar dalam": "基本的な挨拶を教えてください：", "Berikan contoh kalimat sederhana dalam": "簡単な例文を教えてください：", "Berikan kosakata perjalanan dalam": "旅行で使う単語を教えてください：", "Introduce myself": "自己紹介", "Grammar help": "文法のヒント", "Travel words": "旅行の単語", "LISTEN AND LEARN": "聞いて学ぼう", "Music & Listening": "音楽とリスニング", "Pronunciation Player": "発音プレーヤー", "Masukkan kalimat untuk didengarkan dengan suara perangkat.": "文章を入力して端末の音声で聞いてみましょう。", "Listening Routine": "リスニング練習", "Dengarkan, tirukan, lalu ulangi kalimat sederhana.": "聞いて、まねして、簡単な文を繰り返しましょう。", "YOUR ACHIEVEMENTS": "あなたの実績", "Learning Progress": "学習の進捗", "Total XP": "合計XP", "Day streak": "連続学習日数", "Daily achievements": "毎日の実績", "LEARN TOGETHER": "一緒に学ぼう", "YOUR ACCOUNT": "あなたのアカウント", "Profile & Settings": "プロフィールと設定", "Search languages, lessons, or topics...": "言語、レッスン、トピックを検索...", "Search languages, lessons, or topics": "言語、レッスン、トピックを検索", "Your learning adventure": "あなたの学習の冒険", "View all →": "すべて表示 →", "Explore path →": "学習ルートを見る →", "Start": "開始", "Travel Basics": "旅行の基本", "Unit 2 · Lesson 3": "ユニット2・レッスン3", "Learning Path": "学習ルート", "12 Days": "12日間", "WORDLY LANGUAGE ADVENTURE": "WORDLY 語学アドベンチャー", "Choose App Language": "アプリの言語を選択"}, "zh": {"Pilih bahasa untuk tampilan aplikasi": "选择应用界面语言", "Lanjutkan": "继续", "Kamu bisa mengubahnya lagi kapan saja melalui Settings.": "你可以随时在设置中更改。", "Masuk (Login)": "登录", "Daftar (Sign Up)": "注册", "Masuk ke Akunmu": "登录你的账户", "Lanjutkan petualangan belajar bahasamu.": "继续你的语言学习之旅。", "Ingat saya": "记住我", "Lupa Password?": "忘记密码？", "Masuk": "登录", "Belum punya akun?": "还没有账户？", "Daftar sekarang": "立即注册", "Buat Akun WORDLY": "创建 WORDLY 账户", "Daftar dan mulai petualangan belajarmu.": "注册并开始学习之旅。", "Saya setuju dengan ketentuan WORDLY": "我同意 WORDLY 的条款", "Daftar Sekarang": "立即注册", "Sudah punya akun?": "已有账户？", "Masuk sekarang": "立即登录", "Pilih Bahasa yang Ingin Dipelajari": "选择要学习的语言", "Tersedia 20 bahasa dari seluruh dunia": "提供来自世界各地的 20 种语言", "Bahasa dipilih:": "已选择语言：", "Mulai Belajar": "开始学习", "Home": "首页", "Learn": "学习", "Play": "游戏", "World": "世界", "AI Buddy": "AI学习伙伴", "Music": "音乐", "Progress": "学习进度", "Friends": "好友", "Profile": "个人资料", "Quick Play": "快速游戏", "Choose your game": "选择游戏", "Daily Quest": "每日任务", "Learn 1 lesson": "学习一节课程", "Play a game": "玩一个游戏", "Practice speaking": "练习口语", "Streak": "连续学习", "Learning Stats": "学习统计", "This Week": "本周", "This Month": "本月", "Achievements": "成就", "View All": "查看全部", "Simpan perubahan": "保存更改", "Foto profil": "头像照片", "Pilih foto dari galeri perangkatmu.": "从设备相册选择照片。", "Pilih foto": "选择照片", "Sesuaikan ukuran foto": "调整照片大小", "Nama tampilan": "显示名称", "Target belajar harian": "每日学习目标", "Tambah teman": "添加好友", "Nama teman belajar": "学习伙伴名称", "Tulis pertanyaan atau kalimat...": "请输入问题或句子...", "Kirim": "发送", "Mainkan": "开始", "Completed": "已完成", "Current area": "当前区域", "Locked": "已锁定", "Belum ada teman ditambahkan.": "尚未添加好友。", "Halaman WORDLY.": "WORDLY 页面。", "Pilih Bahasa": "选择语言", "Bahasa aplikasi": "应用语言", "Selesai": "完成", "Mulai latihan": "开始练习", "Putar suara": "播放语音", "Lihat semua": "查看全部", "Cari bahasa...": "搜索语言...", "Good morning,": "早上好，", "Continue your learning adventure today!": "今天继续你的语言学习之旅吧！", "Continue Learning": "继续学习", "Start learning": "开始学习", "Choose a language to learn": "选择要学习的语言", "Selected language:": "已选择语言：", "Back": "返回", "Save changes": "保存更改", "Profile photo": "头像照片", "Choose photo": "选择照片", "Adjust photo size": "调整照片大小", "Daily learning goal": "每日学习目标", "Senang bertemu lagi!": "很高兴再次见到你！", "Masuk dan lanjutkan perjalananmu menjelajahi dunia bahasa bersama WORDLY.": "登录并继续与 WORDLY 一起探索语言世界。", "Petualangan baru menantimu!": "新的冒险正在等着你！", "Buat akun WORDLY dan mulai belajar bahasa dengan cara yang seru dan interaktif.": "创建 WORDLY 账户，以有趣且互动的方式开始学习语言。", "← Kembali ke Welcome": "← 返回欢迎页", "Nama lengkap": "姓名", "Alamat email": "电子邮箱", "Buat password": "设置密码", "Konfirmasi password": "确认密码", "NIM (opsional)": "学号（可选）", "Search languages, lessons, or topics...": "搜索语言、课程或主题..."}, "es": {"Pilih bahasa untuk tampilan aplikasi": "Elige el idioma de la interfaz", "Lanjutkan": "Continuar", "Kamu bisa mengubahnya lagi kapan saja melalui Settings.": "Puedes cambiarlo cuando quieras en Ajustes.", "Masuk (Login)": "Iniciar sesión", "Daftar (Sign Up)": "Registrarse", "Masuk ke Akunmu": "Inicia sesión en tu cuenta", "Lanjutkan petualangan belajar bahasamu.": "Continúa tu aventura de aprendizaje de idiomas.", "Ingat saya": "Recordarme", "Lupa Password?": "¿Olvidaste tu contraseña?", "Masuk": "Entrar", "Belum punya akun?": "¿No tienes una cuenta?", "Daftar sekarang": "Regístrate ahora", "Buat Akun WORDLY": "Crear una cuenta WORDLY", "Daftar dan mulai petualangan belajarmu.": "Regístrate y comienza tu aventura de aprendizaje.", "Saya setuju dengan ketentuan WORDLY": "Acepto los términos de WORDLY", "Daftar Sekarang": "Registrarse ahora", "Sudah punya akun?": "¿Ya tienes una cuenta?", "Masuk sekarang": "Inicia sesión ahora", "Pilih Bahasa yang Ingin Dipelajari": "Elige el idioma que quieres aprender", "Tersedia 20 bahasa dari seluruh dunia": "20 idiomas de todo el mundo", "Bahasa dipilih:": "Idioma seleccionado:", "Mulai Belajar": "Empezar a aprender", "Home": "Inicio", "Learn": "Aprender", "Play": "Jugar", "World": "Mundo", "AI Buddy": "Compañero IA", "Music": "Música", "Progress": "Progreso", "Friends": "Amigos", "Profile": "Perfil", "Quick Play": "Juego rápido", "Choose your game": "Elige tu juego", "Daily Quest": "Misión diaria", "Learn 1 lesson": "Aprende una lección", "Play a game": "Juega una partida", "Practice speaking": "Practica conversación", "Streak": "Racha", "Learning Stats": "Estadísticas de aprendizaje", "This Week": "Esta semana", "This Month": "Este mes", "Achievements": "Logros", "View All": "Ver todo", "Simpan perubahan": "Guardar cambios", "Foto profil": "Foto de perfil", "Pilih foto dari galeri perangkatmu.": "Elige una foto de la galería de tu dispositivo.", "Pilih foto": "Elegir foto", "Sesuaikan ukuran foto": "Ajustar tamaño de foto", "Nama tampilan": "Nombre visible", "Target belajar harian": "Objetivo diario de aprendizaje", "Tambah teman": "Añadir amigo", "Nama teman belajar": "Nombre del compañero", "Tulis pertanyaan atau kalimat...": "Escribe una pregunta o frase...", "Kirim": "Enviar", "Mainkan": "Jugar", "Completed": "Completado", "Current area": "Zona actual", "Locked": "Bloqueado", "Belum ada teman ditambahkan.": "Aún no hay amigos añadidos.", "Halaman WORDLY.": "Página de WORDLY.", "Pilih Bahasa": "Elegir idioma", "Bahasa aplikasi": "Idioma de la aplicación", "Selesai": "Completar", "Mulai latihan": "Empezar práctica", "Putar suara": "Reproducir audio", "Lihat semua": "Ver todo", "Cari bahasa...": "Buscar idiomas...", "Good morning,": "Buenos días,", "Continue your learning adventure today!": "¡Continúa hoy tu aventura de aprendizaje!", "Continue Learning": "Seguir aprendiendo", "Start learning": "Empezar a aprender", "Choose a language to learn": "Elige el idioma que quieres aprender", "Selected language:": "Idioma seleccionado:", "Back": "Volver", "Save changes": "Guardar cambios", "Profile photo": "Foto de perfil", "Choose photo": "Elegir foto", "Adjust photo size": "Ajustar tamaño de foto", "Daily learning goal": "Objetivo diario de aprendizaje", "Senang bertemu lagi!": "¡Qué alegría verte de nuevo!", "Masuk dan lanjutkan perjalananmu menjelajahi dunia bahasa bersama WORDLY.": "Inicia sesión y continúa explorando el mundo de los idiomas con WORDLY.", "Petualangan baru menantimu!": "¡Te espera una nueva aventura!", "Buat akun WORDLY dan mulai belajar bahasa dengan cara yang seru dan interaktif.": "Crea una cuenta WORDLY y empieza a aprender idiomas de forma divertida e interactiva.", "← Kembali ke Welcome": "← Volver a bienvenida", "Nama lengkap": "Nombre completo", "Alamat email": "Correo electrónico", "Buat password": "Crear contraseña", "Konfirmasi password": "Confirmar contraseña", "NIM (opsional)": "Número de estudiante (opcional)", "Search languages, lessons, or topics...": "Buscar idiomas, lecciones o temas..."}, "fr": {"Pilih bahasa untuk tampilan aplikasi": "Choisissez la langue de l’interface", "Lanjutkan": "Continuer", "Kamu bisa mengubahnya lagi kapan saja melalui Settings.": "Vous pouvez modifier ce choix à tout moment dans les paramètres.", "Masuk (Login)": "Se connecter", "Daftar (Sign Up)": "S’inscrire", "Masuk ke Akunmu": "Connectez-vous à votre compte", "Lanjutkan petualangan belajar bahasamu.": "Continuez votre aventure d’apprentissage des langues.", "Ingat saya": "Se souvenir de moi", "Lupa Password?": "Mot de passe oublié ?", "Masuk": "Connexion", "Belum punya akun?": "Vous n’avez pas de compte ?", "Daftar sekarang": "Inscrivez-vous", "Buat Akun WORDLY": "Créer un compte WORDLY", "Daftar dan mulai petualangan belajarmu.": "Inscrivez-vous et commencez votre aventure d’apprentissage.", "Saya setuju dengan ketentuan WORDLY": "J’accepte les conditions de WORDLY", "Daftar Sekarang": "S’inscrire maintenant", "Sudah punya akun?": "Vous avez déjà un compte ?", "Masuk sekarang": "Connectez-vous", "Pilih Bahasa yang Ingin Dipelajari": "Choisissez la langue à apprendre", "Tersedia 20 bahasa dari seluruh dunia": "20 langues du monde entier", "Bahasa dipilih:": "Langue sélectionnée :", "Mulai Belajar": "Commencer à apprendre", "Home": "Accueil", "Learn": "Apprendre", "Play": "Jouer", "World": "Monde", "AI Buddy": "Compagnon IA", "Music": "Musique", "Progress": "Progression", "Friends": "Amis", "Profile": "Profil", "Quick Play": "Jeu rapide", "Choose your game": "Choisissez votre jeu", "Daily Quest": "Défi quotidien", "Learn 1 lesson": "Apprendre une leçon", "Play a game": "Jouer à un jeu", "Practice speaking": "Pratiquer l’oral", "Streak": "Série", "Learning Stats": "Statistiques d’apprentissage", "This Week": "Cette semaine", "This Month": "Ce mois-ci", "Achievements": "Succès", "View All": "Tout voir", "Simpan perubahan": "Enregistrer", "Foto profil": "Photo de profil", "Pilih foto dari galeri perangkatmu.": "Choisissez une photo dans la galerie de votre appareil.", "Pilih foto": "Choisir une photo", "Sesuaikan ukuran foto": "Ajuster la taille de la photo", "Nama tampilan": "Nom affiché", "Target belajar harian": "Objectif quotidien", "Tambah teman": "Ajouter un ami", "Nama teman belajar": "Nom de l’ami", "Tulis pertanyaan atau kalimat...": "Écrivez une question ou une phrase...", "Kirim": "Envoyer", "Mainkan": "Jouer", "Completed": "Terminé", "Current area": "Zone actuelle", "Locked": "Verrouillé", "Belum ada teman ditambahkan.": "Aucun ami ajouté pour le moment.", "Halaman WORDLY.": "Page WORDLY.", "Pilih Bahasa": "Choisir la langue", "Bahasa aplikasi": "Langue de l’application", "Selesai": "Terminer", "Mulai latihan": "Commencer l’exercice", "Putar suara": "Lire l’audio", "Lihat semua": "Tout voir", "Cari bahasa...": "Rechercher des langues...", "Good morning,": "Bonjour,", "Continue your learning adventure today!": "Continuez votre aventure d’apprentissage aujourd’hui !", "Continue Learning": "Continuer l’apprentissage", "Start learning": "Commencer à apprendre", "Choose a language to learn": "Choisissez la langue à apprendre", "Selected language:": "Langue sélectionnée :", "Back": "Retour", "Save changes": "Enregistrer les modifications", "Profile photo": "Photo de profil", "Choose photo": "Choisir une photo", "Adjust photo size": "Ajuster la taille de la photo", "Daily learning goal": "Objectif quotidien", "Senang bertemu lagi!": "Ravi de vous revoir !", "Masuk dan lanjutkan perjalananmu menjelajahi dunia bahasa bersama WORDLY.": "Connectez-vous et continuez à explorer le monde des langues avec WORDLY.", "Petualangan baru menantimu!": "Une nouvelle aventure vous attend !", "Buat akun WORDLY dan mulai belajar bahasa dengan cara yang seru dan interaktif.": "Créez un compte WORDLY et commencez à apprendre les langues de façon ludique et interactive.", "← Kembali ke Welcome": "← Retour à l’accueil", "Nama lengkap": "Nom complet", "Alamat email": "Adresse e-mail", "Buat password": "Créer un mot de passe", "Konfirmasi password": "Confirmer le mot de passe", "NIM (opsional)": "Numéro étudiant (facultatif)", "Search languages, lessons, or topics...": "Rechercher des langues, leçons ou sujets..."}, "de": {"Pilih bahasa untuk tampilan aplikasi": "Sprache der App-Oberfläche auswählen", "Lanjutkan": "Weiter", "Kamu bisa mengubahnya lagi kapan saja melalui Settings.": "Du kannst dies jederzeit in den Einstellungen ändern.", "Masuk (Login)": "Anmelden", "Daftar (Sign Up)": "Registrieren", "Masuk ke Akunmu": "Bei deinem Konto anmelden", "Lanjutkan petualangan belajar bahasamu.": "Setze dein Sprachlern-Abenteuer fort.", "Ingat saya": "Angemeldet bleiben", "Lupa Password?": "Passwort vergessen?", "Masuk": "Anmelden", "Belum punya akun?": "Noch kein Konto?", "Daftar sekarang": "Jetzt registrieren", "Buat Akun WORDLY": "WORDLY-Konto erstellen", "Daftar dan mulai petualangan belajarmu.": "Registriere dich und beginne dein Lernabenteuer.", "Saya setuju dengan ketentuan WORDLY": "Ich stimme den WORDLY-Bedingungen zu", "Daftar Sekarang": "Jetzt registrieren", "Sudah punya akun?": "Du hast bereits ein Konto?", "Masuk sekarang": "Jetzt anmelden", "Pilih Bahasa yang Ingin Dipelajari": "Wähle die Sprache, die du lernen möchtest", "Tersedia 20 bahasa dari seluruh dunia": "20 Sprachen aus aller Welt", "Bahasa dipilih:": "Ausgewählte Sprache:", "Mulai Belajar": "Lernen starten", "Home": "Startseite", "Learn": "Lernen", "Play": "Spielen", "World": "Welt", "AI Buddy": "KI-Begleiter", "Music": "Musik", "Progress": "Fortschritt", "Friends": "Freunde", "Profile": "Profil", "Quick Play": "Schnellspiel", "Choose your game": "Wähle dein Spiel", "Daily Quest": "Tägliche Aufgabe", "Learn 1 lesson": "Eine Lektion lernen", "Play a game": "Ein Spiel spielen", "Practice speaking": "Sprechen üben", "Streak": "Lernserie", "Learning Stats": "Lernstatistik", "This Week": "Diese Woche", "This Month": "Dieser Monat", "Achievements": "Erfolge", "View All": "Alle anzeigen", "Simpan perubahan": "Änderungen speichern", "Foto profil": "Profilfoto", "Pilih foto dari galeri perangkatmu.": "Wähle ein Foto aus deiner Gerätegalerie.", "Pilih foto": "Foto auswählen", "Sesuaikan ukuran foto": "Fotogröße anpassen", "Nama tampilan": "Anzeigename", "Target belajar harian": "Tägliches Lernziel", "Tambah teman": "Freund hinzufügen", "Nama teman belajar": "Name des Lernpartners", "Tulis pertanyaan atau kalimat...": "Schreibe eine Frage oder einen Satz...", "Kirim": "Senden", "Mainkan": "Spielen", "Completed": "Abgeschlossen", "Current area": "Aktueller Bereich", "Locked": "Gesperrt", "Belum ada teman ditambahkan.": "Noch keine Freunde hinzugefügt.", "Halaman WORDLY.": "WORDLY-Seite.", "Pilih Bahasa": "Sprache auswählen", "Bahasa aplikasi": "App-Sprache", "Selesai": "Abschließen", "Mulai latihan": "Übung starten", "Putar suara": "Audio abspielen", "Lihat semua": "Alle anzeigen", "Cari bahasa...": "Sprachen suchen...", "Good morning,": "Guten Morgen,", "Continue your learning adventure today!": "Setze dein Sprachlern-Abenteuer heute fort!", "Continue Learning": "Weiterlernen", "Start learning": "Lernen starten", "Choose a language to learn": "Wähle die Sprache, die du lernen möchtest", "Selected language:": "Ausgewählte Sprache:", "Back": "Zurück", "Save changes": "Änderungen speichern", "Profile photo": "Profilfoto", "Choose photo": "Foto auswählen", "Adjust photo size": "Fotogröße anpassen", "Daily learning goal": "Tägliches Lernziel", "Senang bertemu lagi!": "Schön, dich wiederzusehen!", "Masuk dan lanjutkan perjalananmu menjelajahi dunia bahasa bersama WORDLY.": "Melde dich an und erkunde mit WORDLY weiter die Welt der Sprachen.", "Petualangan baru menantimu!": "Ein neues Abenteuer wartet auf dich!", "Buat akun WORDLY dan mulai belajar bahasa dengan cara yang seru dan interaktif.": "Erstelle ein WORDLY-Konto und lerne Sprachen auf unterhaltsame und interaktive Weise.", "← Kembali ke Welcome": "← Zurück zur Startseite", "Nama lengkap": "Vollständiger Name", "Alamat email": "E-Mail-Adresse", "Buat password": "Passwort erstellen", "Konfirmasi password": "Passwort bestätigen", "NIM (opsional)": "Matrikelnummer (optional)", "Search languages, lessons, or topics...": "Sprachen, Lektionen oder Themen suchen..."}};

const wordlyOriginalText=new WeakMap();
function wordlyTranslateValue(value){
  const lang=selectedInterface||"id";
  const dict=WORDLY_UI_TRANSLATIONS[lang]||{};
  const raw=String(value||"");
  const trimmed=raw.trim();
  if(!trimmed)return raw;
  const translated=dict[trimmed];
  if(!translated)return raw;
  return raw.replace(trimmed,translated);
}
function applyWordlyUiTranslations(root=document){
  const lang=selectedInterface||"id";
  document.documentElement.lang=lang;
  const copy=interfaceCopy[lang]||interfaceCopy.id;
  const title=document.getElementById("language-title");
  const subtitle=document.getElementById("language-subtitle");
  const cont=document.getElementById("continue-language-label");
  const foot=document.getElementById("language-footnote");
  if(title)title.textContent=copy.title;
  if(subtitle)subtitle.textContent=copy.subtitle;
  if(cont)cont.textContent=copy.continue;
  if(foot)foot.textContent=copy.footnote;
  const walker=document.createTreeWalker(root===document?document.body:root,NodeFilter.SHOW_TEXT);
  const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
  nodes.forEach(node=>{
    const parent=node.parentElement;
    if(!parent||parent.closest("script,style,textarea,input,select,option,[contenteditable='true'],[data-i18n],#wd-profile-name,#dashboard-greeting,#account-email,.learning-language-name,.learning-language-native"))return;
    if(!wordlyOriginalText.has(node))wordlyOriginalText.set(node,node.nodeValue);
    const next=wordlyTranslateValue(wordlyOriginalText.get(node));
    if(next!==node.nodeValue)node.nodeValue=next;
  });
  const attrs=["placeholder","title","aria-label"];
  (root===document?[document.body]:[root]).forEach(base=>{
    if(!base||!base.querySelectorAll)return;
    [base,...base.querySelectorAll("*")].forEach(el=>{
      if(el.matches("input,textarea")&&el.id==="wd-edit-name")return;
      attrs.forEach(attr=>{if(el.hasAttribute(attr)){const key=`data-wordly-original-${attr}`;if(!el.hasAttribute(key))el.setAttribute(key,el.getAttribute(attr));const original=el.getAttribute(key),next=wordlyTranslateValue(original);if(next!==el.getAttribute(attr))el.setAttribute(attr,next)}});
    });
  });
  const selector=document.getElementById("wd-app-language-select");
  if(selector&&selector.value!==lang)selector.value=lang;
}
const WORDLY_CORE_COPY = {"id": {"welcomeTitle": "Selamat datang di WORDLY!", "welcomeTagline": "Jelajahi berbagai bahasa dan belajar dengan cara yang seru dan interaktif!", "loginButton": "Masuk", "signupButton": "Daftar", "welcomeBack": "SELAMAT DATANG KEMBALI, PENJELAJAH!", "loginTitle": "Masuk ke Akunmu", "loginSubtitle": "Lanjutkan petualangan belajar bahasamu.", "identityPlaceholder": "Email / NIM", "passwordPlaceholder": "Kata sandi", "showPassword": "Tampilkan kata sandi", "rememberMe": "Ingat saya", "forgotPassword": "Lupa kata sandi?", "noAccount": "Belum punya akun?", "signupNow": "Daftar sekarang", "backWelcome": "← Kembali ke halaman awal", "signupKicker": "PETUALANGANMU DIMULAI DI SINI!", "signupTitle": "Buat Akun WORDLY", "signupSubtitle": "Daftar dan mulai petualangan belajarmu.", "fullName": "Nama lengkap", "emailAddress": "Alamat email", "studentId": "NIM (opsional)", "createPassword": "Buat kata sandi", "confirmPassword": "Konfirmasi kata sandi", "termsAgree": "Saya setuju dengan ketentuan WORDLY", "haveAccount": "Sudah punya akun?", "loginNow": "Masuk sekarang", "overlayLoginTitle": "Senang bertemu lagi!", "overlayLoginText": "Masuk dan lanjutkan perjalananmu menjelajahi dunia bahasa bersama WORDLY.", "overlaySignupButton": "Belum punya akun? Daftar", "overlaySignupTitle": "Petualangan baru menantimu!", "overlaySignupText": "Buat akun WORDLY dan mulai belajar bahasa dengan cara yang seru dan interaktif.", "overlayLoginButton": "Sudah punya akun? Masuk", "languageKicker": "PETUALANGAN BAHASA WORDLY"}, "en": {"welcomeTitle": "Welcome to WORDLY!", "welcomeTagline": "Explore languages and learn in a fun, interactive way!", "loginButton": "Log in", "signupButton": "Sign up", "welcomeBack": "WELCOME BACK, EXPLORER!", "loginTitle": "Log in to your account", "loginSubtitle": "Continue your language-learning adventure.", "identityPlaceholder": "Email / Student ID", "passwordPlaceholder": "Password", "showPassword": "Show password", "rememberMe": "Remember me", "forgotPassword": "Forgot password?", "noAccount": "Don’t have an account?", "signupNow": "Sign up now", "backWelcome": "← Back to Welcome", "signupKicker": "YOUR ADVENTURE STARTS HERE!", "signupTitle": "Create your WORDLY account", "signupSubtitle": "Sign up and start your learning adventure.", "fullName": "Full name", "emailAddress": "Email address", "studentId": "Student ID (optional)", "createPassword": "Create password", "confirmPassword": "Confirm password", "termsAgree": "I agree to WORDLY’s terms", "haveAccount": "Already have an account?", "loginNow": "Log in now", "overlayLoginTitle": "Nice to see you again!", "overlayLoginText": "Log in and continue exploring the world of languages with WORDLY.", "overlaySignupButton": "Don’t have an account? Sign up", "overlaySignupTitle": "A new adventure awaits!", "overlaySignupText": "Create a WORDLY account and start learning languages in a fun, interactive way.", "overlayLoginButton": "Already have an account? Log in", "languageKicker": "WORDLY LANGUAGE ADVENTURE"}, "ko": {"welcomeTitle": "WORDLY에 오신 것을 환영해요!", "welcomeTagline": "다양한 언어를 탐험하고 재미있고 인터랙티브하게 배워보세요!", "loginButton": "로그인", "signupButton": "회원가입", "welcomeBack": "다시 만나 반가워요, 탐험가님!", "loginTitle": "계정에 로그인", "loginSubtitle": "언어 학습 모험을 계속해 보세요.", "identityPlaceholder": "이메일 / 학번", "passwordPlaceholder": "비밀번호", "showPassword": "비밀번호 표시", "rememberMe": "로그인 상태 유지", "forgotPassword": "비밀번호를 잊으셨나요?", "noAccount": "계정이 없으신가요?", "signupNow": "지금 가입하기", "backWelcome": "← 시작 화면으로 돌아가기", "signupKicker": "여러분의 모험이 여기서 시작됩니다!", "signupTitle": "WORDLY 계정 만들기", "signupSubtitle": "가입하고 학습 모험을 시작하세요.", "fullName": "이름", "emailAddress": "이메일 주소", "studentId": "학번 (선택 사항)", "createPassword": "비밀번호 만들기", "confirmPassword": "비밀번호 확인", "termsAgree": "WORDLY 이용약관에 동의합니다", "haveAccount": "이미 계정이 있으신가요?", "loginNow": "지금 로그인", "overlayLoginTitle": "다시 만나 반가워요!", "overlayLoginText": "로그인하고 WORDLY와 함께 언어의 세계를 계속 탐험하세요.", "overlaySignupButton": "계정이 없으신가요? 회원가입", "overlaySignupTitle": "새로운 모험이 기다리고 있어요!", "overlaySignupText": "WORDLY 계정을 만들고 재미있고 인터랙티브하게 언어 학습을 시작하세요.", "overlayLoginButton": "이미 계정이 있으신가요? 로그인", "languageKicker": "WORDLY 언어 모험"}, "ja": {"welcomeTitle": "WORDLYへようこそ！", "welcomeTagline": "さまざまな言語を探検して、楽しくインタラクティブに学びましょう！", "loginButton": "ログイン", "signupButton": "新規登録", "welcomeBack": "おかえりなさい、探検家さん！", "loginTitle": "アカウントにログイン", "loginSubtitle": "語学学習の冒険を続けましょう。", "identityPlaceholder": "メールアドレス / 学生番号", "passwordPlaceholder": "パスワード", "showPassword": "パスワードを表示", "rememberMe": "ログイン状態を保持", "forgotPassword": "パスワードをお忘れですか？", "noAccount": "アカウントをお持ちでないですか？", "signupNow": "今すぐ登録", "backWelcome": "← スタート画面に戻る", "signupKicker": "あなたの冒険はここから始まります！", "signupTitle": "WORDLYアカウントを作成", "signupSubtitle": "登録して学習の冒険を始めましょう。", "fullName": "氏名", "emailAddress": "メールアドレス", "studentId": "学生番号（任意）", "createPassword": "パスワードを作成", "confirmPassword": "パスワードを確認", "termsAgree": "WORDLYの利用規約に同意します", "haveAccount": "すでにアカウントをお持ちですか？", "loginNow": "ログインする", "overlayLoginTitle": "またお会いできてうれしいです！", "overlayLoginText": "ログインして、WORDLYと一緒に言語の世界を探検しましょう。", "overlaySignupButton": "アカウントをお持ちでないですか？新規登録", "overlaySignupTitle": "新しい冒険が待っています！", "overlaySignupText": "WORDLYアカウントを作成して、楽しくインタラクティブに語学学習を始めましょう。", "overlayLoginButton": "アカウントをお持ちですか？ログイン", "languageKicker": "WORDLY 言語アドベンチャー"}, "zh": {"welcomeTitle": "欢迎来到 WORDLY！", "welcomeTagline": "探索不同的语言，以有趣又互动的方式学习！", "loginButton": "登录", "signupButton": "注册", "welcomeBack": "欢迎回来，探索者！", "loginTitle": "登录你的账户", "loginSubtitle": "继续你的语言学习之旅。", "identityPlaceholder": "电子邮箱 / 学号", "passwordPlaceholder": "密码", "showPassword": "显示密码", "rememberMe": "记住我", "forgotPassword": "忘记密码？", "noAccount": "还没有账户？", "signupNow": "立即注册", "backWelcome": "← 返回欢迎页面", "signupKicker": "你的冒险从这里开始！", "signupTitle": "创建 WORDLY 账户", "signupSubtitle": "注册并开始你的学习之旅。", "fullName": "姓名", "emailAddress": "电子邮箱地址", "studentId": "学号（可选）", "createPassword": "创建密码", "confirmPassword": "确认密码", "termsAgree": "我同意 WORDLY 的使用条款", "haveAccount": "已经有账户了吗？", "loginNow": "立即登录", "overlayLoginTitle": "很高兴再次见到你！", "overlayLoginText": "登录 WORDLY，继续探索语言的世界。", "overlaySignupButton": "还没有账户？立即注册", "overlaySignupTitle": "新的冒险正在等着你！", "overlaySignupText": "创建 WORDLY 账户，以有趣又互动的方式开始学习语言。", "overlayLoginButton": "已有账户？登录", "languageKicker": "WORDLY 语言冒险"}, "es": {"welcomeTitle": "¡Bienvenido a WORDLY!", "welcomeTagline": "¡Explora idiomas y aprende de una forma divertida e interactiva!", "loginButton": "Iniciar sesión", "signupButton": "Registrarse", "welcomeBack": "¡QUÉ ALEGRÍA VERTE DE NUEVO, EXPLORADOR!", "loginTitle": "Inicia sesión en tu cuenta", "loginSubtitle": "Continúa tu aventura de aprendizaje de idiomas.", "identityPlaceholder": "Correo electrónico / ID", "passwordPlaceholder": "Contraseña", "showPassword": "Mostrar contraseña", "rememberMe": "Recordarme", "forgotPassword": "¿Olvidaste tu contraseña?", "noAccount": "¿No tienes una cuenta?", "signupNow": "Regístrate ahora", "backWelcome": "← Volver a la bienvenida", "signupKicker": "¡TU AVENTURA COMIENZA AQUÍ!", "signupTitle": "Crea tu cuenta de WORDLY", "signupSubtitle": "Regístrate y comienza tu aventura de aprendizaje.", "fullName": "Nombre completo", "emailAddress": "Correo electrónico", "studentId": "ID de estudiante (opcional)", "createPassword": "Crear contraseña", "confirmPassword": "Confirmar contraseña", "termsAgree": "Acepto las condiciones de WORDLY", "haveAccount": "¿Ya tienes una cuenta?", "loginNow": "Inicia sesión ahora", "overlayLoginTitle": "¡Qué alegría verte de nuevo!", "overlayLoginText": "Inicia sesión y sigue explorando el mundo de los idiomas con WORDLY.", "overlaySignupButton": "¿No tienes cuenta? Regístrate", "overlaySignupTitle": "¡Te espera una nueva aventura!", "overlaySignupText": "Crea una cuenta WORDLY y empieza a aprender idiomas de forma divertida e interactiva.", "overlayLoginButton": "¿Ya tienes cuenta? Inicia sesión", "languageKicker": "AVENTURA DE IDIOMAS WORDLY"}, "fr": {"welcomeTitle": "Bienvenue sur WORDLY !", "welcomeTagline": "Explorez les langues et apprenez de façon ludique et interactive !", "loginButton": "Se connecter", "signupButton": "S’inscrire", "welcomeBack": "HEUREUX DE VOUS RETROUVER, EXPLORATEUR !", "loginTitle": "Connectez-vous à votre compte", "loginSubtitle": "Continuez votre aventure d’apprentissage des langues.", "identityPlaceholder": "E-mail / Identifiant étudiant", "passwordPlaceholder": "Mot de passe", "showPassword": "Afficher le mot de passe", "rememberMe": "Se souvenir de moi", "forgotPassword": "Mot de passe oublié ?", "noAccount": "Vous n’avez pas de compte ?", "signupNow": "Inscrivez-vous", "backWelcome": "← Retour à l’accueil", "signupKicker": "VOTRE AVENTURE COMMENCE ICI !", "signupTitle": "Créer un compte WORDLY", "signupSubtitle": "Inscrivez-vous et commencez votre aventure d’apprentissage.", "fullName": "Nom complet", "emailAddress": "Adresse e-mail", "studentId": "Identifiant étudiant (facultatif)", "createPassword": "Créer un mot de passe", "confirmPassword": "Confirmer le mot de passe", "termsAgree": "J’accepte les conditions de WORDLY", "haveAccount": "Vous avez déjà un compte ?", "loginNow": "Se connecter", "overlayLoginTitle": "Ravi de vous retrouver !", "overlayLoginText": "Connectez-vous et poursuivez votre exploration du monde des langues avec WORDLY.", "overlaySignupButton": "Pas encore de compte ? Inscrivez-vous", "overlaySignupTitle": "Une nouvelle aventure vous attend !", "overlaySignupText": "Créez un compte WORDLY et commencez à apprendre les langues de façon ludique et interactive.", "overlayLoginButton": "Vous avez déjà un compte ? Connexion", "languageKicker": "L’AVENTURE LINGUISTIQUE WORDLY"}, "de": {"welcomeTitle": "Willkommen bei WORDLY!", "welcomeTagline": "Entdecke Sprachen und lerne auf spielerische und interaktive Weise!", "loginButton": "Anmelden", "signupButton": "Registrieren", "welcomeBack": "SCHÖN, DASS DU WIEDER DA BIST, ENTDECKER!", "loginTitle": "Bei deinem Konto anmelden", "loginSubtitle": "Setze dein Sprachlern-Abenteuer fort.", "identityPlaceholder": "E-Mail / Studierenden-ID", "passwordPlaceholder": "Passwort", "showPassword": "Passwort anzeigen", "rememberMe": "Angemeldet bleiben", "forgotPassword": "Passwort vergessen?", "noAccount": "Du hast noch kein Konto?", "signupNow": "Jetzt registrieren", "backWelcome": "← Zurück zur Startseite", "signupKicker": "DEIN ABENTEUER BEGINNT HIER!", "signupTitle": "WORDLY-Konto erstellen", "signupSubtitle": "Registriere dich und beginne dein Lernabenteuer.", "fullName": "Vollständiger Name", "emailAddress": "E-Mail-Adresse", "studentId": "Studierenden-ID (optional)", "createPassword": "Passwort erstellen", "confirmPassword": "Passwort bestätigen", "termsAgree": "Ich stimme den WORDLY-Bedingungen zu", "haveAccount": "Du hast bereits ein Konto?", "loginNow": "Jetzt anmelden", "overlayLoginTitle": "Schön, dich wiederzusehen!", "overlayLoginText": "Melde dich an und erkunde mit WORDLY weiter die Welt der Sprachen.", "overlaySignupButton": "Noch kein Konto? Jetzt registrieren", "overlaySignupTitle": "Ein neues Abenteuer wartet auf dich!", "overlaySignupText": "Erstelle ein WORDLY-Konto und lerne Sprachen auf spielerische und interaktive Weise.", "overlayLoginButton": "Du hast bereits ein Konto? Anmelden", "languageKicker": "WORDLY SPRACHABENTEUER"}};

function applyWordlyCoreCopy(){
  const dict=WORDLY_CORE_COPY[selectedInterface]||WORDLY_CORE_COPY.id;
  document.querySelectorAll("[data-i18n]").forEach(el=>{
    const key=el.getAttribute("data-i18n");
    if(Object.prototype.hasOwnProperty.call(dict,key))el.textContent=dict[key];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el=>{
    const key=el.getAttribute("data-i18n-placeholder");
    if(Object.prototype.hasOwnProperty.call(dict,key))el.setAttribute("placeholder",dict[key]);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach(el=>{
    const key=el.getAttribute("data-i18n-aria");
    if(Object.prototype.hasOwnProperty.call(dict,key))el.setAttribute("aria-label",dict[key]);
  });
  const langCopy=interfaceCopy[selectedInterface]||interfaceCopy.id;
  const eyebrow=document.querySelector(".language-eyebrow[data-i18n='languageKicker']");
  if(eyebrow)eyebrow.textContent=dict.languageKicker;
}

function applyInterfaceLanguage(){applyWordlyUiTranslations();applyWordlyCoreCopy();}
let wordlyTranslationObserver;
function startWordlyTranslationObserver(){
  if(wordlyTranslationObserver)wordlyTranslationObserver.disconnect();
  wordlyTranslationObserver=new MutationObserver(records=>{
    for(const record of records){
      if(record.type==="childList"){
        record.addedNodes.forEach(node=>{
          if(node.nodeType===Node.ELEMENT_NODE)applyWordlyUiTranslations(node);
          else if(node.nodeType===Node.TEXT_NODE){if(!wordlyOriginalText.has(node))wordlyOriginalText.set(node,node.nodeValue);const next=wordlyTranslateValue(wordlyOriginalText.get(node));if(next!==node.nodeValue)node.nodeValue=next;}
        });
      }else if(record.type==="characterData"){
        if(record.target.parentElement && record.target.parentElement.closest("[data-i18n]")) continue;
        if(!wordlyOriginalText.has(record.target))wordlyOriginalText.set(record.target,record.target.nodeValue);
        const next=wordlyTranslateValue(wordlyOriginalText.get(record.target));
        if(next!==record.target.nodeValue)record.target.nodeValue=next;
      }
    }
  });
  wordlyTranslationObserver.observe(document.body,{subtree:true,childList:true,characterData:true});
}


function updateInterfaceLanguageSelection() {
  document.querySelectorAll(".interface-language-option").forEach(button => {
    const isSelected = button.dataset.code === selectedInterface;
    button.classList.toggle("selected", isSelected);
    button.setAttribute("aria-pressed", String(isSelected));
  });
  applyInterfaceLanguage();
}

document.querySelectorAll(".interface-language-option").forEach(button => {
  button.addEventListener("click", () => {
    selectedInterface = button.dataset.code;
    localStorage.setItem("wordly_app_language", selectedInterface);
    updateInterfaceLanguageSelection();
  });
});

function renderLanguages(targetId, list, selectedCode, onSelect) {
  const target = document.getElementById(targetId);
  target.innerHTML = "";
  if (!list.length) {
    target.innerHTML = '<div class="learning-empty">Bahasa tidak ditemukan. Coba kata kunci lain.</div>';
    return;
  }
  list.forEach(([flag, name, code, nativeName]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "learning-language-card" + (code === selectedCode ? " selected" : "");
    button.setAttribute("role", "option");
    button.setAttribute("aria-selected", String(code === selectedCode));
    button.dataset.code = code;
    button.innerHTML = `
      <span class="learning-flag-circle" aria-hidden="true">
        <img src="../assets/flags/${code}.png" alt="${name} flag" loading="eager">
      </span>
      <span class="learning-language-name">${name}</span>
      ${nativeName ? `<span class="learning-language-native">${nativeName}</span>` : ""}
      <span class="learning-language-check" aria-hidden="true">✓</span>`;
    button.addEventListener("click", () => onSelect(code));
    target.appendChild(button);
  });
}
function refreshInterface() { updateInterfaceLanguageSelection(); }
function syncDashboardLearningLanguage() {
  const selected = learningLanguages.find(item => item[2] === selectedLearning);
  if (!selected) return;
  const name = document.getElementById("wd-language-name");
  const flag = document.getElementById("wd-language-flag");
  if (name) name.textContent = selected[1];
  if (flag) {
    flag.src = `../assets/flags/${selected[2]}.png`;
    flag.alt = `${selected[1]} flag`;
  }
}
function refreshLearning() {
  const searchInput = document.getElementById("language-search");
  const query = (searchInput.value || "").trim().toLocaleLowerCase();
  const filtered = learningLanguages.filter(([flag, name, code]) => {
    const searchable = `${name} ${code}`.toLocaleLowerCase();
    return searchable.includes(query);
  });
  renderLanguages("learning-languages", filtered, selectedLearning, code => {
    selectedLearning = code;
    localStorage.setItem("wordly_learning_language", code);
    refreshLearning();
    syncDashboardLearningLanguage();
  wdRenderLearningPath();
    if(document.getElementById("wd-page-view")&&!document.getElementById("wd-page-view").hidden&&document.querySelector('.wd-nav-item.active[data-view="Learn"]'))wdShowPage("Learn");
  });
  const selected = learningLanguages.find(item => item[2] === selectedLearning);
  const note = document.getElementById("learning-selection-note");
  if (selected) {
    note.innerHTML = `Bahasa dipilih: <strong>${selected[1]}</strong>`;
  }
}
document.getElementById("continue-language").addEventListener("click", () => {
  localStorage.setItem("wordly_app_language", selectedInterface);
  showScreen("welcome");
});
document.getElementById("start-learning").addEventListener("click", () => {
  localStorage.setItem("wordly_learning_language", selectedLearning);
  syncDashboardLearningLanguage();
  showScreen("dashboard");
});
document.getElementById("clear-language-search").addEventListener("click", () => {
  const input = document.getElementById("language-search");
  input.value = "";
  refreshLearning();
  input.focus();
});
document.getElementById("back-from-language").addEventListener("click", () => {
  syncDashboardLearningLanguage();
  showScreen("dashboard");
});
document.getElementById("choose-learning-language").addEventListener("click", () => {
  document.getElementById("language-search").value = "";
  refreshLearning();
  showScreen("learning-language");
});
document.getElementById("language-search").addEventListener("input", refreshLearning);
let authMode = "login";
const authShell = document.getElementById("auth-shell");

function setAuthMode(mode) {
  authMode = mode === "signup" ? "signup" : "login";
  authShell.classList.toggle("auth-register", authMode === "signup");
  const authScreen = document.getElementById("auth");
  if (!authScreen.classList.contains("active")) showScreen("auth");
}

document.querySelectorAll("[data-auth-open]").forEach(btn => {
  btn.addEventListener("click", () => setAuthMode(btn.dataset.authOpen));
});
document.querySelectorAll("[data-auth-switch]").forEach(btn => {
  btn.addEventListener("click", () => setAuthMode(btn.dataset.authSwitch));
});
document.querySelectorAll("[data-go]").forEach(btn => btn.addEventListener("click", () => {
  if (btn.dataset.go === "signup") {
    setAuthMode("signup");
    return;
  }
  if (btn.dataset.go === "auth") {
    setAuthMode("login");
    return;
  }
  showScreen(btn.dataset.go);
}));

document.querySelectorAll("[data-toggle-password]").forEach(btn => {
  btn.addEventListener("click", () => {
    const input = document.getElementById(btn.dataset.togglePassword);
    if (!input) return;
    input.type = input.type === "password" ? "text" : "password";
    btn.textContent = input.type === "password" ? "◉" : "◎";
  });
});

document.getElementById("remember-login").checked =
  localStorage.getItem("wordly_remember_login") === "true";
document.getElementById("remember-login").addEventListener("change", e => {
  localStorage.setItem("wordly_remember_login", String(e.target.checked));
});

// Authentication API: PHP + MySQL. The API runs through XAMPP Apache.
const WORDLY_API = "/wordly/backend/api/auth.php";
const apiRequest = async (action, payload = {}, token = "") => {
  const headers = { "Content-Type": "application/json" };
  if (token) headers.Authorization = `Bearer ${token}`;
  const response = await fetch(`${WORDLY_API}?action=${encodeURIComponent(action)}`, {
    method: action === "me" ? "GET" : "POST", headers,
    ...(action === "me" ? {} : { body: JSON.stringify(payload) })
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data.ok) throw new Error(data.message || "Permintaan gagal. Periksa koneksi server.");
  return data;
};
function setAuthFeedback(id, message, isError = false) {
  const el = document.getElementById(id); el.textContent = message;
  el.style.color = isError ? "#bd3b3b" : "#176bb5";
}
function enterWordly(user) {
  localStorage.setItem("wordly_auth_user", JSON.stringify(user));
  if (typeof wdLoad === "function") { wdState = wdLoad(); wdRender(); wdSync(); wdSyncProfileLoad(); }
  document.getElementById("dashboard-greeting").textContent = user.name || "Explorer";
  document.getElementById("account-email").textContent = user.email || "Akun WORDLY";
  const profileName = document.getElementById("wd-profile-name");
  if (profileName) profileName.textContent = user.name || "Explorer";

  // Setelah login/daftar berhasil, arahkan pengguna ke pemilihan bahasa belajar.
  // Halaman ini berisi 20 bahasa, kolom pencarian, dan kartu bendera.
  const search = document.getElementById("language-search");
  if (search) search.value = "";
  refreshLearning();
  showScreen("learning-language");
}

document.getElementById("forgot-password").addEventListener("click", async () => {
  const email = window.prompt("Masukkan email yang kamu gunakan untuk mendaftar:");
  if (!email) return;
  try { const result = await apiRequest("forgot", { email }); setAuthFeedback("login-feedback", result.message); }
  catch (err) { setAuthFeedback("login-feedback", err.message, true); }
});

document.getElementById("login-form").addEventListener("submit", async e => {
  e.preventDefault();
  const button = e.currentTarget.querySelector("button[type=submit]"); button.disabled = true;
  setAuthFeedback("login-feedback", "Memeriksa akun WORDLY...");
  try {
    const result = await apiRequest("login", {
      identity: document.getElementById("login-identity").value.trim(),
      password: document.getElementById("login-password").value
    });
    localStorage.setItem("wordly_access_token", result.token);
    enterWordly(result.user);
  } catch (err) { setAuthFeedback("login-feedback", err.message, true); }
  finally { button.disabled = false; }
});

document.getElementById("signup-form").addEventListener("submit", async e => {
  e.preventDefault();
  const password = document.getElementById("signup-password").value;
  const confirm = document.getElementById("signup-confirm").value;
  if (password !== confirm) { setAuthFeedback("signup-feedback", "Konfirmasi password belum sama.", true); document.getElementById("signup-confirm").focus(); return; }
  const button = e.currentTarget.querySelector("button[type=submit]"); button.disabled = true;
  setAuthFeedback("signup-feedback", "Membuat akun WORDLY...");
  try {
    const result = await apiRequest("register", {
      name: document.getElementById("signup-name").value.trim(),
      email: document.getElementById("signup-identity").value.trim(),
      nim: document.getElementById("signup-nim").value.trim(),
      password
    });
    localStorage.setItem("wordly_access_token", result.token);
    setAuthFeedback("signup-feedback", result.message || "Akun berhasil dibuat.");
    enterWordly(result.user);
  } catch (err) { setAuthFeedback("signup-feedback", err.message, true); }
  finally { button.disabled = false; }
});

// Login provider eksternal dinonaktifkan; WORDLY menggunakan email/password.

document.getElementById("wd-avatar-file")?.addEventListener("change",e=>{
 const file=e.target.files?.[0];if(!file)return;
 if(!file.type.startsWith("image/")){wdToast("Pilih file gambar ya.");return;}
 const reader=new FileReader();
 reader.onload=()=>{
  const image=new Image();
  image.onload=()=>{
   const canvas=document.createElement("canvas"),size=512;canvas.width=size;canvas.height=size;
   const ctx=canvas.getContext("2d"),scale=Math.max(size/image.width,size/image.height),w=image.width*scale,h=image.height*scale;
   ctx.drawImage(image,(size-w)/2,(size-h)/2,w,h);
   const u=wdUser();u.avatarData=canvas.toDataURL("image/jpeg",.86);u.avatarZoom=1;
   localStorage.setItem("wordly_auth_user",JSON.stringify(u));wdSyncAvatar();
   const preview=document.getElementById("wd-avatar-preview");if(preview)preview.src=u.avatarData;
   const slider=document.getElementById("wd-avatar-zoom");if(slider)slider.value=1;
   wdToast("Foto profil berhasil diperbarui.");
  };
  image.src=reader.result;
 };
 reader.readAsDataURL(file);e.target.value="";
});
document.getElementById("logout-button").addEventListener("click", async () => {
  const token = localStorage.getItem("wordly_access_token");
  try { if (token) await apiRequest("logout", {}, token); } catch (_) {}
  localStorage.removeItem("wordly_access_token"); localStorage.removeItem("wordly_auth_user");
  showScreen("welcome"); setAuthMode("login");
});

// Restore an existing valid session when WORDLY starts.
(async () => {
  const token = localStorage.getItem("wordly_access_token");
  if (!token) return;
  try { const result = await apiRequest("me", {}, token); enterWordly({id:result.user.id,name:result.user.display_name,email:result.user.email}); }
  catch (_) { localStorage.removeItem("wordly_access_token"); localStorage.removeItem("wordly_auth_user"); }
})();

refreshInterface();
refreshLearning();


// WORDLY dashboard state, navigation and feature modules.
const wdToast = (message) => {
  const toast = document.getElementById("wd-toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(wdToast.timer);
  wdToast.timer = setTimeout(() => toast.classList.remove("show"), 2600);
};
const wdUser = () => { try{return JSON.parse(localStorage.getItem("wordly_auth_user")||"{}")}catch(_){return {}} };
const wdKey = () => `wordly_dashboard_${String(wdUser().id||wdUser().email||"guest").replace(/[^a-z0-9_-]/gi,"_")}`;
const wdDefaults = () => ({coins:0,streak:0,lesson:0,game:0,speaking:0,lessonProgress:0,xp:0,streakDailyXP:0,streakDay:"",lastStreakDate:"",activities:[0,0,0,0,0,0,0]});
const wdLoad = () => {try{return {...wdDefaults(),...JSON.parse(localStorage.getItem(wdKey())||"{}")}}catch(_){return wdDefaults()}};
let wdState=wdLoad();
let wdXpSnapshot=Number(wdState.xp||0);
const WD_DAILY_STREAK_XP=10;
const wdLocalDate=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`};
const wdYesterday=(date)=>{const d=new Date(`${date}T12:00:00`);d.setDate(d.getDate()-1);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`};
const wdTrackStreak=()=>{const today=wdLocalDate();if(wdState.streakDay!==today){wdState.streakDay=today;wdState.streakDailyXP=0;}const gained=Math.max(0,Number(wdState.xp||0)-wdXpSnapshot);wdXpSnapshot=Number(wdState.xp||0);if(gained){wdState.streakDailyXP=Number(wdState.streakDailyXP||0)+gained;if(wdState.streakDailyXP>=WD_DAILY_STREAK_XP&&wdState.lastStreakDate!==today){wdState.streak=wdState.lastStreakDate===wdYesterday(today)?Number(wdState.streak||0)+1:1;wdState.lastStreakDate=today;}}};
const wdSyncUrl="/wordly/backend/api/dashboard.php";
const wdSync=async()=>{
  const token=localStorage.getItem("wordly_access_token");if(!token)return;
  try{
    const res=await fetch(wdSyncUrl,{headers:{Authorization:`Bearer ${token}`}});
    const data=await res.json();if(!res.ok||!data.ok)return;
    if(data.progress?.state){wdState={...wdDefaults(),...data.progress.state};}
    else {wdState={...wdDefaults(),coins:Number(data.progress.coins||0),xp:Number(data.progress.xp||0),streak:Number(data.progress.streak||0)};}
    if(Array.isArray(data.progress?.activities))wdState.activities=data.progress.activities;
    if(data.progress?.counts){wdState.lesson=Number(data.progress.counts.lesson||0);wdState.game=Number(data.progress.counts.game||0);wdState.speaking=Number(data.progress.counts.speaking||0);}
    wdXpSnapshot=Number(wdState.xp||0);localStorage.setItem(wdKey(),JSON.stringify(wdState));wdRender();
  }catch(_){}
};
const wdSyncSave=async()=>{
  const token=localStorage.getItem("wordly_access_token");if(!token)return;
  try{
    await fetch(wdSyncUrl,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${token}`},
      body:JSON.stringify({language:localStorage.getItem("wordly_learning_language")||"en",coins:wdState.coins,xp:wdState.xp,streak:wdState.streak,state:wdState,activity:wdState.lastActivity||null})});
  }catch(_){}
};
const wdSave=()=>{wdTrackStreak();localStorage.setItem(wdKey(),JSON.stringify(wdState));wdRender();wdSyncSave();};
const wdLogActivity=(type="practice",title="Aktivitas WORDLY",detail="Aktivitas belajar dicatat")=>{
  const now=new Date(),mondayIndex=(now.getDay()+6)%7;
  wdState.activities=wdState.activities||wdDefaults().activities;
  wdState.activities[mondayIndex]=Math.min(99,Number(wdState.activities[mondayIndex]||0)+1);
  const event={eventKey:(window.crypto?.randomUUID?.()||("evt_"+Date.now()+"_"+Math.random().toString(36).slice(2))),type,title,detail,at:now.toISOString(),language:localStorage.getItem("wordly_learning_language")||"en"};
  wdState.lastActivity=event;
  const histKey="wordly_activity_history_"+String(wdUser().id||wdUser().email||"guest").replace(/[^a-z0-9_-]/gi,"_");
  let history=[];try{history=JSON.parse(localStorage.getItem(histKey)||"[]")}catch(_){}
  history.push({type,title,detail,minutes:0,language:event.language,at:event.at});
  localStorage.setItem(histKey,JSON.stringify(history.slice(-200)));
};
const wdPut=(id,v)=>{const el=document.getElementById(id);if(el)el.textContent=v};
function wdSyncAvatar(){
  const u=wdUser(),src=u.avatarData||"../assets/characters/wordly-fox-wave.gif";
  const img=document.getElementById("wd-sidebar-avatar");
  if(img){img.src=src;img.style.transform=`scale(${Number(u.avatarZoom||1)})`;}
}
function wdRenderLearningPath(){
  const host=document.getElementById("wd-learning-path");if(!host)return;
  const cp=wdCourseProgress(),done=new Set(Array.isArray(cp.done)?cp.done.map(Number):[]);
  const groups=[
    {name:"Basics",start:0,end:3},
    {name:"Daily Life",start:4,end:7},
    {name:"Travel",start:8,end:11},
    {name:"Work",start:12,end:15},
    {name:"Culture",start:16,end:19}
  ];
  const completedUnits=done.size,totalUnits=20;
  const firstIncomplete=groups.findIndex(g=>Array.from({length:g.end-g.start+1},(_,n)=>g.start+n).some(i=>!done.has(i)));
  const currentIndex=firstIncomplete<0?groups.length-1:firstIncomplete;
  const percent=Math.min(100,Math.round(completedUnits/totalUnits*100));
  host.innerHTML=`<div class="wd-path-line"><span style="width:${percent}%"></span></div>`+groups.map((g,i)=>{
    const count=Array.from({length:g.end-g.start+1},(_,n)=>g.start+n).filter(n=>done.has(n)).length;
    const isDone=count===g.end-g.start+1,isCurrent=!isDone&&i===currentIndex,isLocked=i>currentIndex;
    const state=isDone?"done":isCurrent?"current":"locked";
    const symbol=isDone?"✓":isCurrent?"▶":"🔒";
    const status=isDone?"Selesai":isCurrent?`${count}/4 unit`:"Terkunci";
    return `<button type="button" class="wd-path-step ${state}" data-path-unit="${g.start}" ${isLocked?'disabled aria-disabled="true"':`aria-label="Buka jalur ${g.name}, ${status}"`}><b>${symbol}</b><strong>${g.name}</strong><small>${status}</small></button>`;
  }).join("");
  host.setAttribute("data-progress",`${completedUnits}/${totalUnits}`);
  host.querySelectorAll("[data-path-unit]:not(:disabled)").forEach(btn=>btn.addEventListener("click",()=>{
    const start=Number(btn.dataset.pathUnit),next=Array.from({length:4},(_,n)=>start+n).find(i=>!done.has(i));
    wdShowPage("Learn");
    if(Number.isInteger(next))setTimeout(()=>wdRenderUnit(next),0);
  }));
}
function wdRender(){
  wdPut("wd-coins",wdState.coins);
  const today=wdLocalDate(),effectiveStreak=(wdState.lastStreakDate===today||wdState.lastStreakDate===wdYesterday(today))?Number(wdState.streak||0):0;
  wdPut("wd-streak",effectiveStreak);wdPut("wd-streak-label",`${effectiveStreak} Days`);
  const dailyXP=Math.min(WD_DAILY_STREAK_XP,Number(wdState.streakDay===today?wdState.streakDailyXP:0)||0);
  wdPut("wd-streak-goal-text",`Target hari ini: ${dailyXP}/${WD_DAILY_STREAK_XP} XP`);
  const streakFill=document.getElementById("wd-streak-goal-fill");if(streakFill)streakFill.style.width=`${dailyXP/WD_DAILY_STREAK_XP*100}%`;
  wdPut("wd-quest-lesson",`${wdState.lesson?1:0}/1`);wdPut("wd-quest-game",`${wdState.game?1:0}/1`);wdPut("wd-quest-speaking",`${wdState.speaking?1:0}/1`);
  document.querySelectorAll(".wd-quest-row").forEach(row=>{const done=!!wdState[row.dataset.quest];row.classList.toggle("completed",done);row.querySelector(".wd-quest-check").textContent=done?"✓":""});
  const pct=Math.min(100,Math.round((wdState.lesson+wdState.game+wdState.speaking)/3*100));
  wdPut("wd-overall-progress",`${pct}%`);wdPut("wd-profile-name",wdUser().name||"Explorer");
  wdPut("wd-profile-level",`Level ${Math.max(1,Math.floor(wdState.xp/100)+1)}`);wdSyncAvatar();
  const bar=document.getElementById("wd-lesson-progress");if(bar)bar.style.width=`${wdState.lessonProgress}%`;
  wdPut("wd-lesson-percent",`${wdState.lessonProgress}%`);
  document.querySelectorAll(".wd-bars > div i").forEach((el,i)=>{const v=(wdState.activities||wdDefaults().activities)[i]||0;el.style.setProperty("--bar",`${Math.max(8,Math.min(100,v*25))}%`)});
  const code=localStorage.getItem("wordly_learning_language")||"en";
  const lang=(learningLanguages||[]).find(x=>x[2]===code)||(learningLanguages||[])[0];
  if(lang){wdPut("wd-language-name",lang[1]);const flag=document.getElementById("wd-language-flag");if(flag){flag.src=`../assets/flags/${lang[2]}.png`;flag.alt=`${lang[1]} flag`}}
  syncDashboardLearningLanguage();
  const greet=document.getElementById("dashboard-greeting");if(greet&&wdUser().name)greet.textContent=wdUser().name;
}
wdRender();
wdSync();
wdSyncProfileLoad();


// WORDLY MULTI-LANGUAGE COURSE CONTENT — 20 target languages, expanded units.
const wdCourseWords = {
  en:["Hello","Goodbye","Thank you","Please","Yes","No","Water","Food","Friend","Book","School","Good morning"],
  ko:["안녕하세요","안녕히 가세요","감사합니다","주세요","네","아니요","물","음식","친구","책","학교","좋은 아침"],
  ja:["こんにちは","さようなら","ありがとう","お願いします","はい","いいえ","水","食べ物","友達","本","学校","おはようございます"],
  zh:["你好","再见","谢谢","请","是","不","水","食物","朋友","书","学校","早上好"],
  es:["Hola","Adiós","Gracias","Por favor","Sí","No","Agua","Comida","Amigo","Libro","Escuela","Buenos días"],
  fr:["Bonjour","Au revoir","Merci","S’il vous plaît","Oui","Non","Eau","Nourriture","Ami","Livre","École","Bonjour"],
  de:["Hallo","Auf Wiedersehen","Danke","Bitte","Ja","Nein","Wasser","Essen","Freund","Buch","Schule","Guten Morgen"],
  it:["Ciao","Arrivederci","Grazie","Per favore","Sì","No","Acqua","Cibo","Amico","Libro","Scuola","Buongiorno"],
  pt:["Olá","Adeus","Obrigado/a","Por favor","Sim","Não","Água","Comida","Amigo","Livro","Escola","Bom dia"],
  ar:["مرحبًا","إلى اللقاء","شكرًا","من فضلك","نعم","لا","ماء","طعام","صديق","كتاب","مدرسة","صباح الخير"],
  th:["สวัสดี","ลาก่อน","ขอบคุณ","กรุณา","ใช่","ไม่ใช่","น้ำ","อาหาร","เพื่อน","หนังสือ","โรงเรียน","สวัสดีตอนเช้า"],
  vi:["Xin chào","Tạm biệt","Cảm ơn","Làm ơn","Có","Không","Nước","Thức ăn","Bạn bè","Sách","Trường học","Chào buổi sáng"],
  ru:["Здравствуйте","До свидания","Спасибо","Пожалуйста","Да","Нет","Вода","Еда","Друг","Книга","Школа","Доброе утро"],
  nl:["Hallo","Tot ziens","Dank je","Alsjeblieft","Ja","Nee","Water","Eten","Vriend","Boek","School","Goedemorgen"],
  tr:["Merhaba","Hoşça kal","Teşekkürler","Lütfen","Evet","Hayır","Su","Yemek","Arkadaş","Kitap","Okul","Günaydın"],
  el:["Γεια σας","Αντίο","Ευχαριστώ","Παρακαλώ","Ναι","Όχι","Νερό","Φαγητό","Φίλος","Βιβλίο","Σχολείο","Καλημέρα"],
  pl:["Cześć","Do widzenia","Dziękuję","Proszę","Tak","Nie","Woda","Jedzenie","Przyjaciel","Książka","Szkoła","Dzień dobry"],
  hi:["नमस्ते","अलविदा","धन्यवाद","कृपया","हाँ","नहीं","पानी","खाना","दोस्त","किताब","स्कूल","सुप्रभात"],
  fa:["سلام","خداحافظ","متشکرم","لطفاً","بله","نه","آب","غذا","دوست","کتاب","مدرسه","صبح بخیر"],
  id:["Halo","Sampai jumpa","Terima kasih","Tolong","Ya","Tidak","Air","Makanan","Teman","Buku","Sekolah","Selamat pagi"]
};
const wdWordMeanings = ["Halo","Sampai jumpa","Terima kasih","Tolong / silakan","Ya","Tidak","Air","Makanan","Teman","Buku","Sekolah","Selamat pagi"];

const wdExtraWords = {
 en:["Sorry","Excuse me","Family","Mother","Father","Home","Money","Time"],
 ko:["죄송합니다","실례합니다","가족","어머니","아버지","집","돈","시간"],
 ja:["ごめんなさい","すみません","家族","母","父","家","お金","時間"],
 zh:["对不起","不好意思","家人","母亲","父亲","家","钱","时间"],
 es:["Lo siento","Disculpe","Familia","Madre","Padre","Hogar","Dinero","Tiempo"],
 fr:["Désolé","Excusez-moi","Famille","Mère","Père","Maison","Argent","Temps"],
 de:["Entschuldigung","Entschuldigen Sie","Familie","Mutter","Vater","Zuhause","Geld","Zeit"],
 it:["Mi dispiace","Mi scusi","Famiglia","Madre","Padre","Casa","Denaro","Tempo"],
 pt:["Desculpe","Com licença","Família","Mãe","Pai","Casa","Dinheiro","Tempo"],
 ar:["آسف","عذرًا","عائلة","أم","أب","منزل","مال","وقت"],
 th:["ขอโทษ","ขออนุญาต","ครอบครัว","แม่","พ่อ","บ้าน","เงิน","เวลา"],
 vi:["Xin lỗi","Xin phép","Gia đình","Mẹ","Bố","Nhà","Tiền","Thời gian"],
 ru:["Извините","Простите","Семья","Мать","Отец","Дом","Деньги","Время"],
 nl:["Sorry","Pardon","Familie","Moeder","Vader","Thuis","Geld","Tijd"],
 tr:["Özür dilerim","Affedersiniz","Aile","Anne","Baba","Ev","Para","Zaman"],
 el:["Συγγνώμη","Με συγχωρείτε","Οικογένεια","Μητέρα","Πατέρας","Σπίτι","Χρήματα","Χρόνος"],
 pl:["Przepraszam","Przepraszam","Rodzina","Matka","Ojciec","Dom","Pieniądze","Czas"],
 hi:["माफ़ कीजिए","क्षमा कीजिए","परिवार","माँ","पिता","घर","पैसा","समय"],
 fa:["متأسفم","ببخشید","خانواده","مادر","پدر","خانه","پول","زمان"],
 id:["Maaf","Permisi","Keluarga","Ibu","Ayah","Rumah","Uang","Waktu"]
};
const wdExtraMeanings=["Maaf","Permisi","Keluarga","Ibu","Ayah","Rumah","Uang","Waktu"];
Object.keys(wdCourseWords).forEach(code=>wdCourseWords[code].push(...(wdExtraWords[code]||wdExtraWords.en)));
wdWordMeanings.push(...wdExtraMeanings);

const wdWordExamples = {
 en:["Hello, how are you?","Goodbye, see you tomorrow.","Thank you for your help.","Please open the door.","Yes, I understand.","No, thank you.","I drink water.","The food is delicious.","She is my friend.","This is my book.","I go to school.","Good morning, everyone."],
 ko:["안녕하세요, 잘 지내세요?","안녕히 가세요. 내일 봐요.","도와주셔서 감사합니다.","문을 열어 주세요.","네, 이해했어요.","아니요, 괜찮습니다.","물을 마셔요.","음식이 맛있어요.","그녀는 제 친구예요.","이것은 제 책이에요.","저는 학교에 가요.","좋은 아침이에요."],
 ja:["こんにちは、お元気ですか。","さようなら、また明日。","手伝ってくれてありがとう。","ドアを開けてください。","はい、分かりました。","いいえ、結構です。","水を飲みます。","食べ物がおいしいです。","彼女は私の友達です。","これは私の本です。","学校へ行きます。","皆さん、おはようございます。"],
 zh:["你好，你好吗？","再见，明天见。","谢谢你的帮助。","请打开门。","是的，我明白了。","不用了，谢谢。","我喝水。","食物很好吃。","她是我的朋友。","这是我的书。","我去学校。","大家早上好。"],
 es:["Hola, ¿cómo estás?","Adiós, hasta mañana.","Gracias por tu ayuda.","Por favor, abre la puerta.","Sí, entiendo.","No, gracias.","Bebo agua.","La comida está rica.","Ella es mi amiga.","Este es mi libro.","Voy a la escuela.","Buenos días a todos."],
 fr:["Bonjour, comment ça va ?","Au revoir, à demain.","Merci pour votre aide.","Veuillez ouvrir la porte.","Oui, je comprends.","Non, merci.","Je bois de l’eau.","La nourriture est délicieuse.","Elle est mon amie.","C’est mon livre.","Je vais à l’école.","Bonjour à tous."],
 de:["Hallo, wie geht es dir?","Auf Wiedersehen, bis morgen.","Danke für deine Hilfe.","Bitte öffne die Tür.","Ja, ich verstehe.","Nein, danke.","Ich trinke Wasser.","Das Essen ist lecker.","Sie ist meine Freundin.","Das ist mein Buch.","Ich gehe zur Schule.","Guten Morgen zusammen."],
 it:["Ciao, come stai?","Arrivederci, a domani.","Grazie per il tuo aiuto.","Per favore, apri la porta.","Sì, capisco.","No, grazie.","Bevo acqua.","Il cibo è delizioso.","Lei è mia amica.","Questo è il mio libro.","Vado a scuola.","Buongiorno a tutti."],
 pt:["Olá, como você está?","Adeus, até amanhã.","Obrigado pela sua ajuda.","Por favor, abra a porta.","Sim, eu entendo.","Não, obrigado.","Eu bebo água.","A comida está deliciosa.","Ela é minha amiga.","Este é meu livro.","Vou para a escola.","Bom dia a todos."],
 ar:["مرحبًا، كيف حالك؟","إلى اللقاء، أراك غدًا.","شكرًا على مساعدتك.","من فضلك افتح الباب.","نعم، أفهم.","لا، شكرًا.","أنا أشرب الماء.","الطعام لذيذ.","هي صديقتي.","هذا كتابي.","أذهب إلى المدرسة.","صباح الخير جميعًا."],
 th:["สวัสดี คุณสบายดีไหม","ลาก่อน แล้วพบกันพรุ่งนี้","ขอบคุณสำหรับความช่วยเหลือ","กรุณาเปิดประตู","ใช่ ฉันเข้าใจ","ไม่ ขอบคุณ","ฉันดื่มน้ำ","อาหารอร่อย","เธอเป็นเพื่อนของฉัน","นี่คือหนังสือของฉัน","ฉันไปโรงเรียน","สวัสดีตอนเช้าทุกคน"],
 vi:["Xin chào, bạn khỏe không?","Tạm biệt, hẹn gặp ngày mai.","Cảm ơn vì đã giúp tôi.","Làm ơn mở cửa.","Có, tôi hiểu.","Không, cảm ơn.","Tôi uống nước.","Món ăn rất ngon.","Cô ấy là bạn của tôi.","Đây là sách của tôi.","Tôi đi học.","Chào buổi sáng mọi người."],
 ru:["Здравствуйте, как дела?","До свидания, до завтра.","Спасибо за помощь.","Пожалуйста, откройте дверь.","Да, я понимаю.","Нет, спасибо.","Я пью воду.","Еда очень вкусная.","Она моя подруга.","Это моя книга.","Я иду в школу.","Доброе утро всем."],
 nl:["Hallo, hoe gaat het?","Tot ziens, tot morgen.","Dank je voor je hulp.","Doe alsjeblieft de deur open.","Ja, ik begrijp het.","Nee, dank je.","Ik drink water.","Het eten is heerlijk.","Zij is mijn vriendin.","Dit is mijn boek.","Ik ga naar school.","Goedemorgen allemaal."],
 tr:["Merhaba, nasılsın?","Hoşça kal, yarın görüşürüz.","Yardımın için teşekkürler.","Lütfen kapıyı aç.","Evet, anlıyorum.","Hayır, teşekkürler.","Su içiyorum.","Yemek lezzetli.","O benim arkadaşım.","Bu benim kitabım.","Okula gidiyorum.","Herkese günaydın."],
 el:["Γεια σας, τι κάνετε;","Αντίο, τα λέμε αύριο.","Ευχαριστώ για τη βοήθειά σου.","Παρακαλώ, άνοιξε την πόρτα.","Ναι, καταλαβαίνω.","Όχι, ευχαριστώ.","Πίνω νερό.","Το φαγητό είναι νόστιμο.","Είναι φίλη μου.","Αυτό είναι το βιβλίο μου.","Πηγαίνω στο σχολείο.","Καλημέρα σε όλους."],
 pl:["Cześć, jak się masz?","Do widzenia, do jutra.","Dziękuję za pomoc.","Proszę, otwórz drzwi.","Tak, rozumiem.","Nie, dziękuję.","Piję wodę.","Jedzenie jest pyszne.","Ona jest moją przyjaciółką.","To moja książka.","Idę do szkoły.","Dzień dobry wszystkim."],
 hi:["नमस्ते, आप कैसे हैं?","अलविदा, कल मिलते हैं।","आपकी मदद के लिए धन्यवाद।","कृपया दरवाज़ा खोलें।","हाँ, मैं समझता हूँ।","नहीं, धन्यवाद।","मैं पानी पीता हूँ।","खाना स्वादिष्ट है।","वह मेरी दोस्त है।","यह मेरी किताब है।","मैं स्कूल जाता हूँ।","सभी को सुप्रभात।"],
 fa:["سلام، حال شما چطور است؟","خداحافظ، فردا می‌بینمت.","از کمک شما متشکرم.","لطفاً در را باز کنید.","بله، متوجه شدم.","نه، ممنون.","من آب می‌نوشم.","غذا خوشمزه است.","او دوست من است.","این کتاب من است.","من به مدرسه می‌روم.","صبح همگی بخیر."],
 id:["Halo, apa kabar?","Sampai jumpa, sampai besok.","Terima kasih atas bantuanmu.","Tolong buka pintunya.","Ya, saya mengerti.","Tidak, terima kasih.","Saya minum air.","Makanannya enak.","Dia teman saya.","Ini buku saya.","Saya pergi ke sekolah.","Selamat pagi semuanya."]
};
Object.keys(wdWordExamples).forEach(code=>wdWordExamples[code].push(...(wdExtraWords[code]||wdExtraWords.en).map((word,i)=>`${word} — ${wdExtraMeanings[i]}.`)));
const wdCourseUnits = [
 ["First Words","Salam dan ungkapan dasar",[0,1,2,3]],
 ["Everyday Answers","Jawaban sederhana: ya, tidak, dan sopan santun",[4,5,2,3]],
 ["Food & Drink","Kosakata makanan dan minuman",[6,7,2,3]],
 ["People & Friendship","Mengenal teman dan orang sekitar",[8,0,2,1]],
 ["School & Study","Benda dan tempat belajar",[9,10,3,2]],
 ["Morning Routine","Sapaan dan kegiatan pagi",[11,0,6,7]],
 ["Useful Sentences","Menyusun kalimat sehari-hari",[0,8,6,7]],
 ["Polite Expressions","Meminta maaf dan berbicara dengan sopan",[12,13,2,3]],
 ["Family & Home","Mengenal keluarga dan rumah",[14,15,16,17]],
 ["Money & Time","Kosakata transaksi dan waktu",[18,19,11,4]],
 ["Confidence Review","Ulangi ungkapan penting untuk percakapan",[0,2,3,8,12,13,14,17,18,19]],
 ["Final Challenge","Uji pemahaman seluruh kosakata pemula",[0,1,2,6,8,9,10,12,14,18,19]],
 ["Travel & Places","Kosakata perjalanan, tempat umum, dan liburan",[14,15,16,17,18,19]],
 ["Shopping & Clothes","Berbelanja, pakaian, ukuran, dan harga",[18,19,14,15,16]],
 ["Weather & Nature","Cuaca, musim, dan lingkungan sekitar",[11,14,15,16,17]],
 ["Health & Body","Bagian tubuh dan ungkapan saat kurang sehat",[12,13,14,15,16]],
 ["Hobbies & Sports","Kegiatan waktu luang dan olahraga",[0,1,8,9,10]],
 ["Transport & Directions","Kendaraan, arah, dan bertanya lokasi",[6,7,14,15,18]],
 ["Work & Daily Tasks","Pekerjaan dan kegiatan sehari-hari",[0,2,3,14,15,18]],
 ["Master Review","Latihan akhir dari seluruh kosakata inti",[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19]]
];
// CURRICULUM CONTENT: every unit has its own topic vocabulary and contextual sentences.
// English A1 course with Indonesian meanings/translations; no cross-unit word-index reuse.
const wdRichUnits = [
 {v:[['hello','halo','Hello, my name is Anna.','Halo, nama saya Anna.'],['good morning','selamat pagi','Good morning, everyone.','Selamat pagi semuanya.'],['good afternoon','selamat siang','Good afternoon, Mr. Lee.','Selamat siang, Pak Lee.'],['good evening','selamat malam','Good evening, welcome home.','Selamat malam, selamat datang di rumah.'],['goodbye','sampai jumpa','Goodbye, see you tomorrow.','Sampai jumpa, sampai besok.'],['see you later','sampai nanti','See you later at school.','Sampai nanti di sekolah.']], sentences:['Hello! How are you today? — I am fine, thank you.','Good morning, Maya. Nice to meet you.','Goodbye! Have a great day.']},
 {v:[['yes','ya','Yes, I understand.','Ya, saya mengerti.'],['no','tidak','No, I do not need help.','Tidak, saya tidak membutuhkan bantuan.'],['maybe','mungkin','Maybe we can study later.','Mungkin kita bisa belajar nanti.'],['of course','tentu saja','Of course, you can sit here.','Tentu saja, kamu bisa duduk di sini.'],['I think so','kurasa begitu','I think so, but I am not sure.','Kurasa begitu, tetapi saya tidak yakin.'],['I don’t know','saya tidak tahu','I don’t know the answer.','Saya tidak tahu jawabannya.']], sentences:['Are you ready? — Yes, I am.','Do you like coffee? — No, I prefer tea.','Can you help me? — Of course!']},
 {v:[['water','air','I drink a glass of water.','Saya minum segelas air.'],['rice','nasi','We eat rice for lunch.','Kami makan nasi untuk makan siang.'],['bread','roti','She buys fresh bread.','Dia membeli roti segar.'],['chicken','ayam','The chicken is delicious.','Ayam itu lezat.'],['vegetables','sayuran','I eat vegetables every day.','Saya makan sayuran setiap hari.'],['juice','jus','Would you like orange juice?','Apakah kamu mau jus jeruk?']], sentences:['I would like a glass of water, please.','The chicken and rice are very good.','Would you like tea or orange juice?']},
 {v:[['friend','teman','Rina is my best friend.','Rina adalah sahabat saya.'],['classmate','teman sekelas','My classmate sits next to me.','Teman sekelas saya duduk di sebelah saya.'],['kind','baik hati','My new friend is very kind.','Teman baru saya sangat baik hati.'],['helpful','suka menolong','Our teacher is helpful.','Guru kami suka menolong.'],['together','bersama-sama','We study together after class.','Kami belajar bersama setelah kelas.'],['invite','mengundang','I want to invite my friends.','Saya ingin mengundang teman-teman saya.']], sentences:['This is my friend, Dika.','We play and study together.','My classmates are friendly and helpful.']},
 {v:[['book','buku','I read a book every night.','Saya membaca buku setiap malam.'],['notebook','buku catatan','Write the answer in your notebook.','Tulis jawabannya di buku catatanmu.'],['pencil','pensil','May I borrow your pencil?','Bolehkah saya meminjam pensilmu?'],['classroom','ruang kelas','Our classroom is clean.','Ruang kelas kami bersih.'],['teacher','guru','The teacher explains the lesson.','Guru menjelaskan pelajaran.'],['homework','pekerjaan rumah','I finish my homework at home.','Saya menyelesaikan PR di rumah.']], sentences:['My English book is in my bag.','The teacher gives us homework.','Please open your notebook to page ten.']},
 {v:[['wake up','bangun tidur','I wake up at six o’clock.','Saya bangun pukul enam.'],['brush my teeth','menggosok gigi','I brush my teeth every morning.','Saya menggosok gigi setiap pagi.'],['take a shower','mandi','She takes a shower before breakfast.','Dia mandi sebelum sarapan.'],['get dressed','berpakaian','I get dressed after my shower.','Saya berpakaian setelah mandi.'],['have breakfast','sarapan','We have breakfast at seven.','Kami sarapan pukul tujuh.'],['go to work','pergi bekerja','My father goes to work by bus.','Ayah saya pergi bekerja naik bus.']], sentences:['I wake up early on weekdays.','After breakfast, I go to school.','I usually get dressed at half past six.']},
 {v:[['I need','saya membutuhkan','I need a glass of water.','Saya membutuhkan segelas air.'],['I want','saya ingin','I want to learn English.','Saya ingin belajar bahasa Inggris.'],['I like','saya suka','I like listening to music.','Saya suka mendengarkan musik.'],['I have','saya memiliki','I have two older brothers.','Saya memiliki dua kakak laki-laki.'],['I can','saya bisa','I can speak a little English.','Saya bisa berbicara sedikit bahasa Inggris.'],['I usually','biasanya saya','I usually walk to school.','Biasanya saya berjalan kaki ke sekolah.']], sentences:['I want to order a cup of tea.','I can help you with this task.','I usually study for one hour every evening.']},
 {v:[['please','tolong / silakan','Please wait for me.','Tolong tunggu saya.'],['excuse me','permisi','Excuse me, where is the station?','Permisi, di mana stasiunnya?'],['sorry','maaf','I am sorry for being late.','Maaf saya terlambat.'],['thank you','terima kasih','Thank you for your kindness.','Terima kasih atas kebaikanmu.'],['you’re welcome','sama-sama','You’re welcome. Have a nice day.','Sama-sama. Semoga harimu menyenangkan.'],['could you','bisakah Anda','Could you speak more slowly?','Bisakah Anda berbicara lebih pelan?']], sentences:['Could you help me, please?','Excuse me, may I ask a question?','I am sorry. I did not hear you.']},
 {v:[['mother','ibu','My mother is a teacher.','Ibu saya seorang guru.'],['father','ayah','My father cooks dinner.','Ayah saya memasak makan malam.'],['sister','saudara perempuan','My sister is twelve years old.','Saudara perempuan saya berusia dua belas tahun.'],['brother','saudara laki-laki','My brother likes football.','Saudara laki-laki saya suka sepak bola.'],['parents','orang tua','My parents live in Surabaya.','Orang tua saya tinggal di Surabaya.'],['bedroom','kamar tidur','My bedroom is small but tidy.','Kamar tidur saya kecil tetapi rapi.']], sentences:['I live with my parents and my younger sister.','My father works in an office.','Our house has three bedrooms.']},
 {v:[['price','harga','What is the price of this bag?','Berapa harga tas ini?'],['cheap','murah','This notebook is cheap.','Buku catatan ini murah.'],['expensive','mahal','That watch is too expensive.','Jam tangan itu terlalu mahal.'],['cash','uang tunai','Can I pay in cash?','Bisakah saya membayar tunai?'],['morning','pagi','I exercise in the morning.','Saya berolahraga pada pagi hari.'],['half past seven','setengah delapan','The class starts at half past seven.','Kelas dimulai pukul setengah delapan.']], sentences:['How much is this shirt?','It costs twenty dollars.','The meeting starts at nine o’clock.']},
 {v:[['introduce','memperkenalkan','Let me introduce my friend.','Izinkan saya memperkenalkan teman saya.'],['describe','menggambarkan','Describe your daily routine.','Gambarkan rutinitas harianmu.'],['usually','biasanya','I usually walk to campus.','Saya biasanya berjalan ke kampus.'],['sometimes','kadang-kadang','Sometimes I study at the library.','Kadang-kadang saya belajar di perpustakaan.'],['always','selalu','She always arrives on time.','Dia selalu datang tepat waktu.'],['never','tidak pernah','I never skip breakfast.','Saya tidak pernah melewatkan sarapan.']], sentences:['My name is Alex and I am a student.','I usually study in the afternoon.','I sometimes play badminton with my friends.']},
 {v:[['question','pertanyaan','Please read the question carefully.','Silakan baca pertanyaannya dengan teliti.'],['answer','jawaban','I know the answer.','Saya tahu jawabannya.'],['choose','memilih','Choose the correct word.','Pilih kata yang benar.'],['complete','melengkapi','Complete the sentence with a verb.','Lengkapi kalimat dengan kata kerja.'],['match','mencocokkan','Match each word with its meaning.','Cocokkan setiap kata dengan artinya.'],['review','mengulang / meninjau','Let’s review the new vocabulary.','Mari kita mengulang kosakata baru.']], sentences:['Read the sentence and choose the best answer.','Write your answer in the space below.','Let’s review the lesson before the test.']},
 {v:[['airport','bandara','The airport is very busy today.','Bandara sangat ramai hari ini.'],['hotel','hotel','We stay at a small hotel.','Kami menginap di hotel kecil.'],['ticket','tiket','I need a ticket to Jakarta.','Saya membutuhkan tiket ke Jakarta.'],['passport','paspor','Keep your passport in a safe place.','Simpan paspormu di tempat aman.'],['luggage','bagasi','My luggage is heavy.','Bagasi saya berat.'],['reservation','reservasi','I have a hotel reservation.','Saya memiliki reservasi hotel.']], sentences:['Where is the airport?','I have a reservation for two nights.','Our flight leaves at ten in the morning.']},
 {v:[['shirt','kemeja','I am looking for a blue shirt.','Saya sedang mencari kemeja biru.'],['trousers','celana panjang','These trousers are too long.','Celana panjang ini terlalu panjang.'],['shoes','sepatu','My shoes are comfortable.','Sepatu saya nyaman.'],['size','ukuran','Do you have this in a larger size?','Apakah ada ukuran yang lebih besar?'],['try on','mencoba pakaian','Can I try on this jacket?','Bolehkah saya mencoba jaket ini?'],['receipt','struk','Please keep the receipt.','Tolong simpan struknya.']], sentences:['How much are these shoes?','I would like to try on the jacket.','Can I pay by card?']},
 {v:[['sunny','cerah','It is sunny this afternoon.','Siang ini cuacanya cerah.'],['cloudy','berawan','The sky is cloudy today.','Langit berawan hari ini.'],['rainy','hujan','It is rainy in the evening.','Sore ini cuacanya hujan.'],['windy','berangin','It is too windy for a picnic.','Terlalu berangin untuk piknik.'],['hot','panas','The weather is hot today.','Cuaca hari ini panas.'],['cold','dingin','It gets cold at night.','Udara menjadi dingin pada malam hari.']], sentences:['What is the weather like today?','Take an umbrella. It may rain.','I like sunny days because I can walk outside.']},
 {v:[['head','kepala','My head hurts.','Kepala saya sakit.'],['stomach','perut','I have a stomach ache.','Perut saya sakit.'],['tooth','gigi','My tooth hurts when I eat.','Gigi saya sakit saat makan.'],['fever','demam','She has a fever today.','Dia demam hari ini.'],['medicine','obat','Take this medicine after meals.','Minum obat ini setelah makan.'],['appointment','janji temu','I have a doctor’s appointment.','Saya punya janji temu dengan dokter.']], sentences:['I do not feel well today.','You should drink water and get some rest.','I need to make an appointment with a doctor.']},
 {v:[['football','sepak bola','We play football every Saturday.','Kami bermain sepak bola setiap Sabtu.'],['swimming','berenang','Swimming is my favourite activity.','Berenang adalah kegiatan favorit saya.'],['drawing','menggambar','She enjoys drawing animals.','Dia senang menggambar hewan.'],['reading','membaca','Reading helps me learn new words.','Membaca membantu saya mempelajari kata baru.'],['cycling','bersepeda','Cycling is good exercise.','Bersepeda adalah olahraga yang baik.'],['photography','fotografi','My hobby is photography.','Hobi saya adalah fotografi.']], sentences:['What do you do in your free time?','I enjoy listening to music and reading.','My brother plays basketball after school.']},
 {v:[['bus stop','halte bus','The bus stop is near the bank.','Halte bus berada dekat bank.'],['turn left','belok kiri','Turn left at the traffic light.','Belok kiri di lampu lalu lintas.'],['turn right','belok kanan','Turn right after the bridge.','Belok kanan setelah jembatan.'],['straight ahead','lurus terus','Go straight ahead for two blocks.','Jalan lurus selama dua blok.'],['near','dekat','The museum is near the station.','Museum berada dekat stasiun.'],['opposite','di seberang','The café is opposite the park.','Kafe berada di seberang taman.']], sentences:['How can I get to the bus station?','Go straight and turn left at the bank.','The library is opposite the school.']},
 {v:[['office','kantor','My mother works in an office.','Ibu saya bekerja di kantor.'],['meeting','rapat','The meeting starts at ten.','Rapat dimulai pukul sepuluh.'],['colleague','rekan kerja','My colleague is very helpful.','Rekan kerja saya sangat suka membantu.'],['schedule','jadwal','Please check your schedule.','Silakan periksa jadwalmu.'],['computer','komputer','I use a computer at work.','Saya menggunakan komputer saat bekerja.'],['deadline','tenggat waktu','The deadline is Friday.','Tenggat waktunya hari Jumat.']], sentences:['I have a meeting this afternoon.','Please send the file before the deadline.','My colleague works on the same project.']},
 {v:[['conversation','percakapan','We have a short conversation in English.','Kami melakukan percakapan singkat dalam bahasa Inggris.'],['opinion','pendapat','In my opinion, this lesson is useful.','Menurut saya, pelajaran ini bermanfaat.'],['because','karena','I study because I want to improve.','Saya belajar karena ingin berkembang.'],['although','meskipun','Although it is difficult, I keep practising.','Meskipun sulit, saya terus berlatih.'],['confident','percaya diri','I feel more confident when I practise.','Saya merasa lebih percaya diri ketika berlatih.'],['improve','meningkatkan','I want to improve my speaking skills.','Saya ingin meningkatkan kemampuan berbicara.']], sentences:['Tell me about your favourite place.','I like this city because it is clean and friendly.','I am learning every day to become more confident.']}
];

const wdLangCode=()=>localStorage.getItem("wordly_learning_language")||"en";
const wdLangName=()=>learningLanguages.find(x=>x[2]===wdLangCode())?.[1]||"English";
const wdWords=()=>wdCourseWords[wdLangCode()]||wdCourseWords.en;
const wdExamples=()=>wdWordExamples[wdLangCode()]||wdWordExamples.en;
const wdVoiceLocales={en:"en-US",ko:"ko-KR",ja:"ja-JP",zh:"zh-CN",es:"es-ES",fr:"fr-FR",de:"de-DE",it:"it-IT",pt:"pt-PT",ar:"ar-SA",th:"th-TH",vi:"vi-VN",ru:"ru-RU",nl:"nl-NL",tr:"tr-TR",el:"el-GR",pl:"pl-PL",hi:"hi-IN",fa:"fa-IR",id:"id-ID"};
const wdVoiceLocaleLabel=()=>wdVoiceLocales[wdLangCode()]||wdLangCode();
const wdUnitVoicePhrases=(unitIndex)=>{const bank=wdWordExamples[wdLangCode()]||wdWordExamples.en;const start=(unitIndex*3)%Math.max(1,bank.length);return [0,1,2].map(n=>bank[(start+n)%bank.length]);};
let wdActiveAudio = null;
const wdSpeak = async (text) => {
 const code=wdLangCode();
 const phrase=String(text||"").trim();
 if(!phrase) return;
 try{
  if(wdActiveAudio){wdActiveAudio.pause();wdActiveAudio.currentTime=0;wdActiveAudio=null;}
  const response=await fetch("http://127.0.0.1:8765/tts",{
   method:"POST",
   headers:{"Content-Type":"application/json"},
   body:JSON.stringify({text:phrase,language:code})
  });
  if(!response.ok){
   let detail="";
   try{const data=await response.json();detail=data.error||"";}catch(e){}
   throw new Error(detail||"Layanan suara online tidak merespons.");
  }
  const blob=await response.blob();
  const audioUrl=URL.createObjectURL(blob);
  const audio=new Audio(audioUrl);
  wdActiveAudio=audio;
  audio.onended=()=>{URL.revokeObjectURL(audioUrl);if(wdActiveAudio===audio)wdActiveAudio=null;};
  audio.onerror=()=>{URL.revokeObjectURL(audioUrl);if(wdActiveAudio===audio)wdActiveAudio=null;wdToast(`Audio ${wdLangName()} gagal diputar.`);};
  await audio.play();
 }catch(error){
  console.error("[WORDLY TTS]",error);
  wdToast(`Audio ${wdLangName()} tidak dapat diputar. Pastikan internet aktif dan WORDLY dibuka melalui python src/main.py.`);
 }
};
let wdActiveCourseUnit=0;
function wdCourseProgress(){
 const who=String(wdUser().id||wdUser().email||"guest").replace(/[^a-z0-9_-]/gi,"_");
 const key="wordly_course_progress_"+who+"_"+wdLangCode();
 try{return JSON.parse(localStorage.getItem(key)||'{"done":[],"scores":{}}')}catch(e){return {done:[],scores:{}}}
}
function wdSaveCourseProgress(data){
 const who=String(wdUser().id||wdUser().email||"guest").replace(/[^a-z0-9_-]/gi,"_");
 localStorage.setItem("wordly_course_progress_"+who+"_"+wdLangCode(),JSON.stringify(data));
}
function wdProgressHistory(){const key="wordly_activity_history_"+String(wdUser().id||wdUser().email||"guest").replace(/[^a-z0-9_-]/gi,"_");try{return JSON.parse(localStorage.getItem(key)||"[]");}catch(_){return [];}}
function wdRecordProgressActivity(type,title,detail,minutes=0){const key="wordly_activity_history_"+String(wdUser().id||wdUser().email||"guest").replace(/[^a-z0-9_-]/gi,"_");const h=wdProgressHistory();h.push({type,title,detail,minutes:Number(minutes)||0,language:wdLangCode(),at:new Date().toISOString()});localStorage.setItem(key,JSON.stringify(h.slice(-100)));}
function wdBuildProgressMarkup(){
 const h=wdProgressHistory(),now=new Date(),today=now.toDateString(),lang=wdLangName(),cp=wdCourseProgress(),units=wdCourseUnits||[],done=cp.done||[],total=units.length||20,pct=Math.min(100,Math.round(done.length/Math.max(1,total)*100));
 const td=h.filter(x=>new Date(x.at).toDateString()===today),mins=td.reduce((n,x)=>n+(x.minutes||0),0);
 const week=Array.from({length:7},(_,i)=>{const d=new Date(now);d.setDate(now.getDate()-6+i);return {day:["Min","Sen","Sel","Rab","Kam","Jum","Sab"][d.getDay()],n:h.filter(x=>new Date(x.at).toDateString()===d.toDateString()).length};}),max=Math.max(1,...week.map(x=>x.n)),recent=[...h].reverse().slice(0,7);
 const ach=[["🌱","Langkah Pertama","Selesaikan aktivitas pertama",h.length>0],["📘","Penjelajah Materi","Selesaikan 5 unit Learn",done.length>=5],["🎮","Game Starter","Selesaikan 1 permainan",h.some(x=>x.type==="game")],["⏱️","Fokus Terjaga","Selesaikan Study Mode",h.some(x=>x.type==="focus")],["🏆","Kolektor Unit","Selesaikan 10 unit Learn",done.length>=10],["🔥","Konsisten Belajar","Bangun streak 7 hari",(wdState.streak||0)>=7]];
 const time=x=>new Date(x).toLocaleString("id-ID",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"});
 return `<section class="wd-progress-page"><header class="wd-progress-hero"><div class="wd-progress-hero-copy"><span class="wd-page-kicker">YOUR WORDLY JOURNEY</span><h1>Learning Progress</h1><p>Pantau perjalanan belajarmu secara langsung. Unit, permainan, dan sesi fokus yang selesai akan tercatat di sini.</p><div class="wd-progress-language">🌐 Bahasa dipelajari: <b>${lang}</b></div></div></header>
 <div class="wd-progress-summary wd-progress-summary-live"><article><i>⭐</i><b>${wdState.xp||0}</b><span>Total XP</span><small>Akumulasi aktivitas</small></article><article><i>🪙</i><b>${wdState.coins||0}</b><span>Coins</span><small>Saldo saat ini</small></article><article><i>🔥</i><b>${wdState.streak||0}</b><span>Day streak</span><small>Hari belajar beruntun</small></article><article><i>⏱️</i><b>${mins}</b><span>Menit fokus hari ini</span><small>Dari sesi selesai</small></article></div>
 <div class="wd-progress-main-grid"><article class="wd-progress-panel"><header><div><small>COURSE COMPLETION</small><h2>Perkembangan Learn</h2></div><b>${pct}%</b></header><div class="wd-progress-track"><span style="width:${pct}%"></span></div><p>${done.length} dari ${total} unit selesai · ${total-done.length} tersisa</p><button class="wd-progress-action" data-view="Learn">Lanjutkan belajar　›</button></article>
 <article class="wd-progress-panel"><header><div><small>ACTIVITY OVERVIEW</small><h2>Aktivitas 7 hari</h2></div><em>● LIVE</em></header><div class="wd-week-chart">${week.map(x=>`<div><i style="height:${Math.max(5,x.n/max*100)}%"></i><b>${x.n}</b><small>${x.day}</small></div>`).join("")}</div><p class="wd-progress-muted">Jumlah aktivitas yang benar-benar selesai per hari.</p></article></div>
 <div class="wd-progress-main-grid"><article class="wd-progress-panel"><header><div><small>RECENT HISTORY</small><h2>Aktivitas terbaru</h2></div><label>${h.length} tercatat</label></header><div class="wd-progress-activity-list">${recent.length?recent.map(x=>`<div><span>${x.type==="lesson"?"📘":x.type==="game"?"🎮":x.type==="focus"?"⏱️":"✨"}</span><section><b>${String(x.title||"Aktivitas").replace(/[<>]/g,"")}</b><small>${String(x.detail||"Selesai").replace(/[<>]/g,"")} · ${x.language||lang}</small></section><time>${time(x.at)}</time></div>`).join(""):`<aside>🦊<b>Belum ada aktivitas tercatat</b><small>Selesaikan unit Learn, permainan, atau Study Mode untuk melihat riwayatmu.</small></aside>`}</div></article>
 <article class="wd-progress-panel"><header><div><small>DAILY SUMMARY</small><h2>Hari ini</h2></div><label>${td.length} aktivitas</label></header><div class="wd-progress-today"><div><b>${td.filter(x=>x.type==="lesson").length}</b><small>Unit selesai</small></div><div><b>${td.filter(x=>x.type==="game").length}</b><small>Game selesai</small></div><div><b>${td.filter(x=>x.type==="focus").length}</b><small>Sesi fokus</small></div></div><p class="wd-progress-muted">Data diperbarui saat aktivitas diselesaikan.</p><button class="wd-progress-action" data-view="Play">Latihan sekarang　›</button></article></div>
 <article class="wd-progress-panel"><header><div><small>MILESTONES</small><h2>Achievements</h2></div><label>${ach.filter(x=>x[3]).length}/${ach.length} terbuka</label></header><div class="wd-progress-achievements">${ach.map(x=>`<div class="${x[3]?"unlocked":"locked"}"><span>${x[0]}</span><section><b>${x[1]}</b><small>${x[2]}</small></section><strong>${x[3]?"✓":"🔒"}</strong></div>`).join("")}</div></article></section>`;
}

function wdRenderCourse(){
 const code=wdLangCode(),words=wdWords();
 const art=["first-words","everyday-answers","food-drink","friendship","school-study","morning-routine","listening","polite-expressions","family-home","money-time","story-mode","achievement","travel-places","shopping-clothes","weather-nature","health-body","hobbies-sports","transport-directions","work-daily-tasks","master-review"];
 const category=["vocabulary","speaking","vocabulary","speaking","vocabulary","listening","listening","grammar","speaking","vocabulary","grammar","grammar","vocabulary","vocabulary","listening","speaking","speaking","vocabulary","grammar","grammar"];
 const courseState=wdCourseProgress();
 const progress=wdCourseUnits.map((_,i)=>courseState.done.includes(i)?100:Math.min(99,Math.round((courseState.scores[i]||0)/(wdRichUnits[i]||wdRichUnits[0]).v.length*100)));
 const total=wdCourseUnits.length;
 const overall=Math.round(progress.reduce((a,b)=>a+b,0)/(total||1));
 wdPage.innerHTML=`<section class="wd-learn-experience">
  <div class="wd-learn-hero">
   <div class="wd-learn-hero-copy">
    <span class="wd-learn-kicker">WORDLY LANGUAGE ACADEMY</span>
    <h1>Let's Learn ${wdLangName()}!</h1>
    <p>Continue your learning adventure and explore new lessons!</p>
    <div class="wd-learn-progress"><div class="wd-learn-progress-top"><b>Learning Progress</b><strong>${overall}%</strong></div><div class="wd-learn-progress-track"><span style="width:${overall}%"></span></div></div>
   </div>
   <button class="wd-learn-continue" data-unit="${Math.max(0,progress.findIndex(v=>v<100))}"><span>▶</span> Continue Learning <i>›</i></button>
  </div>
  <div class="wd-learn-content">
   <nav class="wd-learn-filters" aria-label="Lesson categories">
    <button class="active" data-learn-filter="all"><svg class="learn-cat-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.2"/><rect x="14" y="3" width="7" height="7" rx="1.2"/><rect x="3" y="14" width="7" height="7" rx="1.2"/><rect x="14" y="14" width="7" height="7" rx="1.2"/></svg> All Lessons</button>
    <button data-learn-filter="vocabulary"><svg class="learn-cat-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 5.5c3.7-1.4 6.6-.9 8.5 1.1v13c-1.9-2-4.8-2.5-8.5-1.1z"/><path d="M20.5 5.5c-3.7-1.4-6.6-.9-8.5 1.1v13c1.9-2 4.8-2.5 8.5-1.1z"/></svg> Vocabulary</button>
    <button data-learn-filter="speaking"><svg class="learn-cat-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="2.5" width="6" height="12" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3.5M8.5 21.5h7"/></svg> Speaking</button>
    <button data-learn-filter="listening"><svg class="learn-cat-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 13v-1a9 9 0 0 1 18 0v1"/><path d="M3 13h3.5v7H5a2 2 0 0 1-2-2zM21 13h-3.5v7H19a2 2 0 0 0 2-2z"/></svg> Listening</button>
    <button data-learn-filter="grammar"><svg class="learn-cat-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 9 4.5-9 4.5-9-4.5z"/><path d="m3 12 9 4.5 9-4.5M3 16.5 12 21l9-4.5"/></svg> Grammar</button>
   </nav>
   <div class="wd-learn-section-head"><div><span class="wd-learn-book" aria-hidden="true"><svg viewBox="0 0 32 32"><path d="M3 7.5 13 5v21L3 28z" fill="#29a8ff" stroke="#1761bd" stroke-width="1.5"/><path d="m29 7.5-10-2.5v21l10 2z" fill="#fff" stroke="#1761bd" stroke-width="1.5"/><path d="M16 8v20" stroke="#e9a52b" stroke-width="2"/><path d="m5 10 6-1.5M5 14l6-1.5M21 9l6 1.5M21 13l6 1.5" stroke="#65b9ed" stroke-width="1.5" stroke-linecap="round"/><path d="m3 5 10-2v4L3 9z" fill="#35c66a"/><path d="m19 3 10 2v4L19 7z" fill="#f6c844"/></svg></span><h2>Learning Units</h2><small>${total} units · Beginner (A1)</small></div><span class="wd-learn-level">Level pemula · A1⌄</span></div>
   <div class="wd-learn-unit-grid">${wdCourseUnits.map((u,i)=>`<article class="wd-learn-unit-card ${progress[i]===100?"is-complete":progress[i]>0?"is-current":""}" data-learn-category="${category[i]}" data-learn-search="${(u[0]+" "+u[1]).toLowerCase()}">
    <div class="wd-learn-unit-art"><img src="../assets/learn-units/${art[i]}.png" alt="${u[0]} illustration" loading="lazy">${progress[i]===100?'<span class="wd-learn-status status-done" aria-label="Selesai">✓</span>':""}</div>
    <span class="wd-learn-unit-number">UNIT ${String(i+1).padStart(2,"0")}</span>
    <h3>${u[0]}</h3><p>${u[1]}</p>
    <div class="wd-learn-unit-progress"><div><span style="width:${progress[i]}%"></span></div><b>${progress[i]}%</b></div>
    <button class="wd-learn-unit-open" data-unit="${i}">${progress[i]===100?"Ulangi unit":progress[i]>0?"Lanjutkan":"Mulai unit"} <span>›</span></button>
   </article>`).join("")}</div>
  </div>
  <div class="wd-module-card wd-vocab-library"><h2>📚 Vocabulary Library</h2><p>Materi bertema dengan kosakata dan contoh kalimat yang berbeda di setiap unit.</p><div class="wd-vocab-list">${words.map((w,i)=>`<div class="wd-vocab-row"><b>${w}</b><span>${wdWordMeanings[i]}</span><button data-say-word="${i}" title="Dengarkan pengucapan">🔊</button></div>`).join("")}</div></div>
 </section>`;
 const search=document.getElementById("wd-global-search");
 if(search) search.oninput=()=>{const q=search.value.toLowerCase();wdPage.querySelectorAll(".wd-learn-unit-card").forEach(card=>card.hidden=!card.dataset.learnSearch.includes(q));};
}
async function wdSpeakCourseText(sourceText){
 const code=wdLangCode();
 if(code==="en"){wdSpeak(sourceText);return;}
 try{
  const params=new URLSearchParams({client:"gtx",sl:"en",tl:code,dt:"t",q:String(sourceText)});
  const response=await fetch("https://translate.googleapis.com/translate_a/single?"+params.toString());
  if(!response.ok)throw new Error("translation unavailable");
  const data=await response.json();
  const translated=(data?.[0]||[]).map(part=>part?.[0]||"").join("").trim();
  if(!translated)throw new Error("empty translation");
  wdSpeak(translated);
 }catch(error){wdToast(`Terjemahan suara ${wdLangName()} belum tersedia. Periksa koneksi internet, lalu coba lagi.`);}
}
function wdStartSpeakingPractice(expectedText){
 const feedback=document.getElementById("wd-voice-feedback");
 const Recognition=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!Recognition){if(feedback)feedback.textContent=`Fitur pengenalan suara belum didukung oleh browser/Qt WebEngine ini. Kamu tetap bisa menirukan kalimat setelah menekan Dengarkan (${wdVoiceLocaleLabel()}).`;return;}
 try{
  const recognition=new Recognition();recognition.lang=wdVoiceLocales[wdLangCode()]||wdLangCode();recognition.interimResults=false;recognition.maxAlternatives=3;
  if(feedback)feedback.textContent=`Mendengarkan suara kamu dalam ${wdLangName()}… Izinkan akses mikrofon jika diminta.`;
  recognition.onresult=(event)=>{const heard=event.results?.[0]?.[0]?.transcript||"";if(feedback)feedback.textContent=`Kamu mengucapkan: “${heard}”. ${heard.trim()?"Bagus! Coba bandingkan dengan contoh audio dan ulangi jika perlu.":"Belum terdengar jelas, silakan coba lagi."}`;};
  recognition.onerror=(event)=>{if(feedback)feedback.textContent=event.error==="not-allowed"?"Akses mikrofon ditolak. Izinkan mikrofon pada pengaturan aplikasi.":`Suara belum dapat dikenali (${event.error}). Coba Dengarkan lalu ucapkan kembali.`;};
  recognition.onend=()=>{};recognition.start();
 }catch(e){if(feedback)feedback.textContent="Mikrofon belum dapat dimulai. Periksa izin mikrofon dan coba lagi.";}
}
const wdCourseTranslationCache = new Map();
let wdUnitRenderToken = 0;
async function wdTranslateCourseText(sourceText, targetCode){
 const source=String(sourceText||"");
 if(!source.trim() || targetCode==="en") return source;
 const key=targetCode+"|"+source;
 if(wdCourseTranslationCache.has(key)) return wdCourseTranslationCache.get(key);
 const params=new URLSearchParams({client:"gtx",sl:"en",tl:targetCode,dt:"t",q:source});
 const response=await fetch("https://translate.googleapis.com/translate_a/single?"+params.toString());
 if(!response.ok) throw new Error("Terjemahan materi tidak tersedia.");
 const data=await response.json();
 const translated=(data?.[0]||[]).map(part=>part?.[0]||"").join("").trim();
 if(!translated) throw new Error("Hasil terjemahan kosong.");
 wdCourseTranslationCache.set(key,translated);
 return translated;
}
async function wdRenderUnit(index){
 const token=++wdUnitRenderToken;
 const unit=wdCourseUnits[index]||wdCourseUnits[0];
 const content=wdRichUnits[index]||wdRichUnits[0];
 const target=wdLangCode();
 wdPage.innerHTML=`<div class="wd-page-heading"><span class="wd-page-kicker">UNIT ${String(index+1).padStart(2,"0")} · ${wdLangName().toUpperCase()}</span><h1>${unit[0]}</h1><p>Menyiapkan materi dalam ${wdLangName()}…</p></div><div class="wd-module-card"><p>Memuat kosakata, contoh kalimat, dan materi latihan sesuai bahasa pilihanmu.</p></div>`;
 let translatedUnit=unit[0], translatedDescription=unit[1], translatedVocab=content.v, translatedSentences=content.sentences;
 if(target!=="en"){
  try{
   const tasks=[
    wdTranslateCourseText(unit[0],target),
    wdTranslateCourseText(unit[1],target),
    ...content.v.flatMap(v=>[wdTranslateCourseText(v[0],target),wdTranslateCourseText(v[2],target)]),
    ...content.sentences.map(line=>wdTranslateCourseText(line,target))
   ];
   const results=await Promise.all(tasks);
   if(token!==wdUnitRenderToken)return;
   translatedUnit=results[0];
   translatedDescription=results[1];
   let cursor=2;
   translatedVocab=content.v.map(v=>{
    const word=results[cursor++], example=results[cursor++];
    return [word,v[1],example,v[3]];
   });
   translatedSentences=results.slice(cursor);
  }catch(error){
   console.warn("[WORDLY course translation]",error);
   if(token!==wdUnitRenderToken)return;
   wdPage.innerHTML=`<div class="wd-page-heading"><span class="wd-page-kicker">UNIT ${String(index+1).padStart(2,"0")} · ${wdLangName().toUpperCase()}</span><h1>${unit[0]}</h1><p>Materi ${wdLangName()} belum berhasil dimuat. Periksa koneksi internet, lalu buka kembali unit ini.</p></div><div class="wd-module-card"><button class="wd-module-action" data-unit="${index}">Coba muat ulang materi</button><button class="wd-module-action" data-action="course-back">← Semua unit</button></div>`;
   return;
  }
 }
 if(token!==wdUnitRenderToken)return;
 const vocab=translatedVocab;
 const phrases=wdUnitVoicePhrases(index);
 wdPage.innerHTML=`<div class="wd-page-heading"><span class="wd-page-kicker">UNIT ${String(index+1).padStart(2,"0")} · ${wdLangName().toUpperCase()}</span><h1>${translatedUnit}</h1><p>${translatedDescription} — pelajari kosakata sesuai topik, baca contoh kalimat, dan dengarkan pelafalannya.</p></div>
 <div class="wd-module-card"><h2>🎯 Tujuan belajar</h2><p>Setelah menyelesaikan unit ini, kamu dapat menggunakan kosakata ${translatedUnit.toLowerCase()} dalam situasi nyata. Pelajari arti, perhatikan contoh, dan dengarkan pelafalan setiap kalimat.</p>
 <h2>📚 Kosakata inti (${vocab.length} kata)</h2><div class="wd-unit-words">${vocab.map((v,i)=>`<article class="wd-unit-word"><div><b>${v[0]}</b><span>${v[1]}</span></div><button data-say-rich="${i}">🔊 Dengarkan</button><p><strong>Contoh:</strong> ${v[2]}<br><span>${v[3]}</span></p></article>`).join("")}</div>
 <h2>💬 Contoh kalimat dalam konteks</h2><ol class="wd-unit-sentences">${translatedSentences.map(line=>`<li>${line}</li>`).join("")}</ol>
 <section class="wd-voice-practice"><div class="wd-voice-practice-head"><div><span class="wd-page-kicker">${wdLangName().toUpperCase()} VOICE PRACTICE</span><h2>🎧 Listening Practice</h2><p>Dengarkan contoh pelafalan dalam bahasa yang sedang kamu pelajari.</p></div><span class="wd-voice-locale">${wdVoiceLocaleLabel()}</span></div><div class="wd-voice-phrase-list">${phrases.map((line,i)=>`<article class="wd-voice-phrase"><div><small>PHRASE ${String(i+1).padStart(2,"0")}</small><p>${line}</p></div><div class="wd-voice-phrase-actions"><button type="button" data-say-practice="${i}">🔊 Dengarkan</button></div></article>`).join("")}</div><div class="wd-voice-feedback" id="wd-voice-feedback" aria-live="polite">Tekan Dengarkan untuk memutar contoh suara.</div></section>
 <div class="wd-unit-actions"><button class="wd-module-action" data-action="course-back">← Semua unit</button><button class="wd-module-action" data-action="start-unit-quiz" data-index="${index}">Mulai kuis unit →</button></div></div>`;
}
function wdStartUnitQuiz(index){
 const words=wdWords(),meanings=wdWordMeanings;
 const unit=wdCourseUnits[index]||wdCourseUnits[0];
 const base=(index*4)%words.length;
 const selected=Array.from({length:Math.min(6,words.length)},(_,n)=>(base+n)%words.length);
 wdQuizMode="Course Unit";wdQuizIndex=0;
 wdQuizBank["Course Unit"]=selected.map((wordIndex,n)=>{
  const correct=meanings[wordIndex]||"Arti kata";
  const distractors=[];
  for(let step=1;step<meanings.length&&distractors.length<2;step++){
   const candidate=meanings[(wordIndex+step*3)%meanings.length];
   if(candidate!==correct&&!distractors.includes(candidate))distractors.push(candidate);
  }
  const options=[correct,...distractors];
  const shift=n%options.length,rotated=options.map((_,k)=>options[(k+shift)%options.length]);
  return {q:`Dalam bahasa ${wdLangName()}, apa arti “${word}”?`,opts:rotated,a:rotated.indexOf(correct),tip:`“${word}” berarti “${correct}” dalam bahasa Indonesia.`,wordIndex};
 });
 wdRenderQuestion();
}

const wdDashboardGrid=document.querySelector(".wd-dashboard-grid");
const wdPage=document.getElementById("wd-page-view");
function wdShowHome(){
  wdPage.hidden=true;wdPage.innerHTML="";wdDashboardGrid.hidden=false;
  document.querySelectorAll(".wd-nav-item").forEach(b=>b.classList.toggle("active",b.dataset.view==="Home"));
}
function wdShowPage(name){
  wdDashboardGrid.hidden=true;wdPage.hidden=false;
  document.querySelectorAll(".wd-nav-item").forEach(b=>b.classList.toggle("active",b.dataset.view===name));
  const pages={
    "Learn":`<div id="wd-course-mount"></div>`,
    "Play":`<section class="wd-play-page">
      <header class="wd-play-hero">
        <div class="wd-play-hero-copy">
          <div class="wd-play-title"><img class="wd-play-controller" src="../assets/play/gamepad-icon.png" alt=""><h1>Play</h1></div>
          <p>Belajar sambil bermain! Asah kemampuan bahasamu,<br>kumpulkan coins, dan tingkatkan levelmu!</p>
          <span class="wd-play-swoosh" aria-hidden="true"></span>
        </div>
      </header>
      <div class="wd-play-section-title"><img src="../assets/play/gamepad-icon.png" alt=""><h2>Pilih Mode Permainan</h2></div>
      <div class="wd-play-games">
        <article class="wd-play-card puzzle">
          <div class="wd-play-art"><img src="../assets/play/word-puzzle.png" alt="Balok huruf A, B, C"></div>
          <div class="wd-play-card-content"><h3>Word Puzzle</h3><p>Susun huruf acak menjadi<br>kata yang benar sesuai topik.</p>
            <div class="wd-play-card-bottom">
              <button type="button" class="wd-play-tag" data-game="Word Puzzle" aria-label="Mulai latihan kosakata"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21z"/><path d="M4 5.5v13A2.5 2.5 0 0 1 6.5 16H20M8 7h8M8 10h8"/></svg>Kosakata</button>
              <button type="button" class="wd-play-tag" data-game="Word Puzzle" aria-label="Mulai latihan susun huruf"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3H5v4h4V5h2v2h2V5h2v2h2V3h-4v2H9zM3 9h4v2H5v2h2v4H3v-4h2v-2H3zM13 9h4v2h-2v2h2v4h-4v-4h2v-2h-2zM9 17h4v4H9z"/></svg>Susun Huruf</button>
              <button type="button" class="wd-play-button" data-game="Word Puzzle">Mainkan <b>›</b></button></div>
          </div>
        </article>
        <article class="wd-play-card matching">
          <div class="wd-play-art"><img src="../assets/play/word-matching.png" alt="Kartu huruf dan gambar apel"></div>
          <div class="wd-play-card-content"><h3>Word Matching</h3><p>Cocokkan kosakata dengan<br>arti atau gambar yang tepat.</p>
            <div class="wd-play-card-bottom">
              <button type="button" class="wd-play-tag" data-game="Word Matching" aria-label="Mulai latihan mencocokkan"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="12" r="8"/><circle cx="11" cy="12" r="4.5"/><circle cx="11" cy="12" r="1.4"/><path d="m13 10 7-7m-4 0h4v4"/></svg>Mencocokkan</button>
              <button type="button" class="wd-play-tag" data-game="Word Matching" aria-label="Mulai latihan gambar dan arti"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="9" r="1.6"/><path d="m4 17 5-5 3 3 3-4 5 6"/></svg>Gambar &amp; Arti</button>
              <button type="button" class="wd-play-button" data-game="Word Matching">Mainkan <b>›</b></button></div>
          </div>
        </article>
        <article class="wd-play-card story">
          <div class="wd-play-art"><img src="../assets/play/story-mode.png" alt="Buku cerita terbuka dan lampu belajar"></div>
          <div class="wd-play-card-content"><h3>Story Mode</h3><p>Baca cerita pendek, pahami<br>isinya, dan jawab pertanyaan.</p>
            <div class="wd-play-card-bottom">
              <button type="button" class="wd-play-tag" data-game="Story Mode" aria-label="Mulai latihan membaca"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6.5C9.5 4.5 6 4 3 5v14c3-1 6.5-.5 9 1.5 2.5-2 6-2.5 9-1.5V5c-3-1-6.5-.5-9 1.5Z"/><path d="M12 7v13M6 9h3M6 12h3M15 9h3M15 12h3"/></svg>Membaca</button>
              <button type="button" class="wd-play-tag" data-game="Story Mode" aria-label="Mulai latihan tanya jawab"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A3.5 3.5 0 0 1 7.5 2h9A3.5 3.5 0 0 1 20 5.5v7a3.5 3.5 0 0 1-3.5 3.5H10l-5 4v-5.2A3.5 3.5 0 0 1 4 12.5z"/><circle cx="9" cy="9" r=".8"/><circle cx="12" cy="9" r=".8"/><circle cx="15" cy="9" r=".8"/></svg>Tanya Jawab</button>
              <button type="button" class="wd-play-button" data-game="Story Mode">Mainkan <b>›</b></button></div>
          </div>
        </article>
        <article class="wd-play-card daily">
          <div class="wd-play-art"><img src="../assets/play/daily-challenge.png" alt="Kalender tantangan dengan koin hadiah"></div>
          <div class="wd-play-card-content"><h3>Daily Challenge</h3><p>Selesaikan tantangan harian<br>dan dapatkan reward spesial!</p>
            <div class="wd-play-card-bottom">
              <button type="button" class="wd-play-tag" data-game="Daily Challenge" aria-label="Mulai tantangan harian"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18M7 14h3M7 17h3M14 14h3"/></svg>Tantangan Harian</button>
              <button type="button" class="wd-play-tag" data-game="Daily Challenge" aria-label="Lihat tantangan reward"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v2a4 4 0 0 0 4 4M17 6h3v2a4 4 0 0 1-4 4M12 14v4M8 21h8M9 18h6"/><path d="m12 5 .8 1.6 1.8.3-1.3 1.2.3 1.8L12 9l-1.6.9.3-1.8-1.3-1.2 1.8-.3z"/></svg>Reward</button>
              <button type="button" class="wd-play-button" data-game="Daily Challenge">Mainkan <b>›</b></button></div>
          </div>
        </article>
      </div>
    </section>`,
    "World":`<section class="wd-adventure-page">
      <header class="wd-adventure-heading">
        <div><span class="wd-page-kicker">WORDLY WORLD • ADVENTURE MAP</span><h1>Explore the Islands</h1><p>Ikuti jalur petualangan, selesaikan misi, dan buka pulau baru!</p></div>
        <div class="wd-adventure-wallet"><span>🪙 <b id="wd-world-coins">${wdState.coins}</b></span><span>🔥 <b>${wdState.streak}</b></span></div>
      </header>
      <div class="wd-adventure-map" role="group" aria-label="Peta pulau petualangan WORDLY">
        
        <svg class="wd-map-route" viewBox="0 0 1000 620" preserveAspectRatio="none" aria-hidden="true">
          <path class="wd-route-base" d="M190 420 C250 360 300 370 360 315 S500 250 580 285 S720 360 800 260 S850 155 770 120"/>
          <path class="wd-route-dashes" d="M190 420 C250 360 300 370 360 315 S500 250 580 285 S720 360 800 260 S850 155 770 120"/><path class="wd-route-progress" pathLength="100" d="M190 420 C250 360 300 370 360 315 S500 250 580 285 S720 360 800 260 S850 155 770 120"/>
        </svg>
        <button class="wd-island-stop island-basics" data-world-stop="Basics Island" style="--x:18%;--y:59%"><span class="wd-island-label"><b>1 · Basics Island</b><small>Memuat progres…</small></span></button>
        <button class="wd-island-stop island-daily" data-world-stop="Daily Life Bay" style="--x:37%;--y:43%"><span class="wd-island-label"><b>2 · Daily Life Bay</b><small>Memuat progres…</small></span></button>
        <button class="wd-island-stop island-travel" data-world-stop="Travel Island" style="--x:62%;--y:56%"><span class="wd-island-label"><b>3 · Travel Island</b><small>Memuat progres…</small></span></button>
        <button class="wd-island-stop island-adventure" data-world-stop="Adventure Island" style="--x:78%;--y:22%"><span class="wd-island-label"><b>4 · Adventure Island</b><small>Memuat progres…</small></span></button>
        <button class="wd-island-stop island-culture" data-world-stop="Culture Island" style="--x:78%;--y:78%"><span class="wd-island-label"><b>5 · Culture Island</b><small>Memuat progres…</small></span></button>
        
        <div class="wd-map-caption"><b>🌊 Your adventure awaits!</b><span>Tap an island to see its mission</span></div>
      </div>
      <div class="wd-island-detail" id="wd-island-detail" aria-live="polite"><div class="wd-detail-icon">🧭</div><div><b>Travel Island</b><p>Selesaikan misi perjalanan untuk membuka petualangan berikutnya.</p></div><button class="wd-module-action" data-world-start="Travel Island">Lanjutkan misi →</button></div>
    </section>`,
    "AI Buddy":`<section class="wd-buddy-page">
      <header class="wd-buddy-hero"><div class="wd-buddy-hero-copy"><span class="wd-page-kicker">WORDLY LANGUAGE COMPANION</span><h1>Ngobrol bareng Buddy!</h1><p>Latihan ${wdLangName()} lewat percakapan santai. Tanya arti kata, minta contoh kalimat, belajar tata bahasa, atau mulai simulasi percakapan.</p><div class="wd-buddy-language"><span class="wd-buddy-live-dot"></span> Sedang belajar: <b>${wdLangName()}</b></div></div></header>
      <div class="wd-buddy-workspace"><aside class="wd-buddy-topics"><div class="wd-buddy-topics-title">Mulai dari topik</div><button type="button" data-chat="Ajari aku 5 salam dasar dalam ${wdLangName()}, lengkap dengan artinya."><span>👋</span><b>Salam & perkenalan</b><small>Mulai percakapan</small></button><button type="button" data-chat="Berikan 8 kosakata sehari-hari dalam ${wdLangName()} beserta arti Indonesianya."><span>📚</span><b>Kosakata harian</b><small>Kata dan artinya</small></button><button type="button" data-chat="Jelaskan tata bahasa dasar ${wdLangName()} dengan contoh yang mudah."><span>✏️</span><b>Tata bahasa</b><small>Pahami pola kalimat</small></button><button type="button" data-chat="Ayo simulasi percakapan di kafe dalam ${wdLangName()}. Kamu jadi pelayan dan aku pelanggan."><span>☕</span><b>Role-play</b><small>Latihan situasi nyata</small></button><button type="button" data-chat="Buat kuis 5 soal kosakata ${wdLangName()} untuk pemula. Tanyakan satu per satu."><span>🎯</span><b>Kuis singkat</b><small>Uji pemahamanmu</small></button></aside>
      <section class="wd-chat-panel"><div class="wd-chat-head"><div class="wd-chat-head-avatar"><img src="../assets/characters/wordly-fox-wave.gif" alt="WORDLY Buddy"></div><div><b>WORDLY Buddy</b><span><i></i> Siap menemanimu belajar</span></div><button type="button" id="wd-chat-clear" title="Mulai percakapan baru">↻ Percakapan baru</button></div>
      <div class="wd-chat-messages" id="wd-chat-messages" aria-live="polite"></div>
      <div class="wd-chat-composer-wrap"><div class="wd-chat-hints"><span>Coba tanyakan:</span><button type="button" data-chat="Apa perbedaan kata formal dan informal dalam ${wdLangName()}?">Formal vs informal</button><button type="button" data-chat="Buat 3 contoh kalimat sederhana dalam ${wdLangName()} dan terjemahannya.">Contoh kalimat</button><button type="button" data-chat="Bagaimana cara mengucapkan terima kasih dalam ${wdLangName()}?">Cara mengucapkan</button></div>
      <form id="wd-chat-form"><textarea id="wd-chat-input" rows="1" placeholder="Tulis pertanyaanmu di sini…" required></textarea><button class="wd-chat-send" aria-label="Kirim pesan">➤</button></form><small class="wd-chat-disclaimer">Buddy menggunakan materi latihan lokal WORDLY. Jawaban otomatis ini bukan layanan AI online.</small></div></section></div></section>`,
    "Music":`<section class="wd-music-page">
      <header class="wd-music-hero"><div class="wd-music-hero-copy"><span class="wd-page-kicker">WORDLY STUDY LOUNGE</span><h1>Temukan fokusmu ✨</h1><p>Pilih suasana lofi, tekan play, lalu temani sesi belajarmu dengan musik yang menenangkan.</p><div class="wd-music-live"><i></i> Musik instrumental • Bisa diputar offline</div></div></header>
      <div class="wd-music-layout">
        <section class="wd-music-library"><div class="wd-music-section-title"><div><span class="wd-page-kicker">YOUR STUDY PLAYLIST</span><h2>Playlist untuk menemani belajar</h2></div><span class="wd-music-count">4 suasana</span></div>
          <div class="wd-lofi-grid">
            <button class="wd-lofi-card is-selected" data-music-track="rain" type="button"><span class="wd-lofi-art rain">🌧️<b>☕</b></span><span class="wd-lofi-copy"><b>Rainy Café</b><small>Hujan lembut • Cozy focus</small></span><span class="wd-lofi-play">▶</span></button>
            <button class="wd-lofi-card" data-music-track="library" type="button"><span class="wd-lofi-art library">📚<b>🕯️</b></span><span class="wd-lofi-copy"><b>Cozy Library</b><small>Hangat • Deep concentration</small></span><span class="wd-lofi-play">▶</span></button>
            <button class="wd-lofi-card" data-music-track="sky" type="button"><span class="wd-lofi-art sky">☁️<b>🌤️</b></span><span class="wd-lofi-copy"><b>Blue Sky Chill</b><small>Ringan • Easy studying</small></span><span class="wd-lofi-play">▶</span></button>
            <button class="wd-lofi-card" data-music-track="night" type="button"><span class="wd-lofi-art night">🌙<b>✨</b></span><span class="wd-lofi-copy"><b>Night Study</b><small>Tenang • Late night focus</small></span><span class="wd-lofi-play">▶</span></button>
          </div>
          <div class="wd-music-player" id="wd-music-player"><div class="wd-player-cover" id="wd-player-cover">🌧️</div><div class="wd-player-main"><div class="wd-player-meta"><span>NOW PLAYING</span><b id="wd-player-track">Rainy Café</b><small id="wd-player-status">Siap menemani sesi belajarmu</small></div><div class="wd-player-controls"><button type="button" id="wd-music-toggle" class="wd-player-play" aria-label="Putar musik">▶</button><button type="button" id="wd-music-stop" class="wd-player-stop" aria-label="Hentikan musik">■</button><div class="wd-volume-control"><span>🔊</span><input id="wd-music-volume" type="range" min="0" max="100" value="42" aria-label="Volume musik"></div></div></div></div>
        </section>
        <aside class="wd-study-panel"><div class="wd-study-icon">⏳</div><span class="wd-page-kicker">FOCUS TIME</span><h2>Study Mode</h2><p>Atur waktu fokusmu. Musik akan tetap menemani selama sesi berjalan.</p><div class="wd-study-presets"><button type="button" data-study-min="15">15 menit</button><button type="button" class="is-active" data-study-min="25">25 menit</button><button type="button" data-study-min="45">45 menit</button></div><div class="wd-study-clock" id="wd-study-clock">25:00</div><div class="wd-study-progress"><span id="wd-study-progress"></span></div><div class="wd-study-actions"><button type="button" class="wd-study-start" id="wd-study-start">Mulai fokus</button><button type="button" class="wd-study-reset" id="wd-study-reset">Reset</button></div><small id="wd-study-note">Selesaikan sesi untuk mencatat waktu fokusmu.</small></aside>
      </div><p class="wd-music-footnote">Musik WORDLY dibuat secara instrumental di dalam aplikasi, jadi tidak membutuhkan file lagu atau voice tambahan dari Windows.</p>
    </section>`,
    "Progress":wdBuildProgressMarkup(),
    "Profile":`<section class="wd-profile-page">
<header class="wd-profile-hero">
 <div class="wd-profile-avatar-wrap"><img id="wd-avatar-preview" src="${(wdUser().avatarData||"../assets/characters/wordly-fox-wave.gif")}" alt="Foto profil WORDLY" style="transform:scale(${Number(wdUser().avatarZoom||1)})"><span class="wd-profile-crown">★</span><button type="button" class="wd-profile-edit-avatar" id="wd-profile-edit-avatar" title="Ganti foto profil" aria-label="Ganti foto profil">✎</button></div>
 <div class="wd-profile-identity"><span class="wd-profile-kicker">MY WORDLY JOURNEY</span><h1 id="wd-profile-display-name">${String(wdUser().name||"Explorer").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}</h1><div class="wd-profile-username">@${String(wdUser().username||("wordly"+(wdUser().id||"user"))).replace(/[^a-zA-Z0-9_]/g,"")}</div><div class="wd-profile-level">🏆 Level ${Math.max(1,Math.floor((wdState.xp||0)/100)+1)} <span>• WORDLY Learner</span></div><div class="wd-profile-xp"><div><span>Perjalanan XP</span><b>${Number(wdState.xp||0).toLocaleString("id-ID")} XP</b></div><div class="wd-profile-xp-track"><i style="width:${Math.max(0,Math.min(100,(Number(wdState.xp||0)%100)))}%"></i></div><small>${Number(wdState.xp||0)%100} / 100 XP menuju level berikutnya</small></div></div>
 <div class="wd-profile-fox">🦊<small>Terus berkembang!</small></div>
</header>
<div class="wd-profile-stat-grid">
 <article><span>⭐</span><div><b>${Number(wdState.xp||0).toLocaleString("id-ID")}</b><small>Total XP</small></div></article>
 <article><span>🪙</span><div><b>${Number(wdState.coins||0).toLocaleString("id-ID")}</b><small>Total Coins</small></div></article>
 <article><span>🔥</span><div><b>${Number(wdState.streak||0)} Hari</b><small>Streak Belajar</small></div></article>
 <article><span>📚</span><div><b>${Number(wdState.lesson||0)}</b><small>Pelajaran selesai</small></div></article>
</div>
<div class="wd-profile-content-grid">
 <section class="wd-profile-panel wd-profile-settings"><div class="wd-profile-panel-heading"><span>⚙️</span><div><h2>Pengaturan Akun</h2><p>Atur identitas dan preferensi WORDLY</p></div></div>
  <div class="wd-profile-settings-form"><div class="wd-profile-photo-row"><div><b>Foto profil</b><small>Pilih foto dari perangkatmu</small></div><button type="button" id="wd-pick-avatar" class="wd-profile-small-btn">Ganti foto</button></div><label class="wd-profile-range-label">Sesuaikan ukuran foto <input id="wd-avatar-zoom" type="range" min="1" max="1.8" step="0.05" value="${Number(wdUser().avatarZoom||1)}"></label>
  <label>Nama tampilan<input id="wd-edit-name" value="${String(wdUser().name||"Explorer").replace(/"/g,"&quot;")}"></label><label>Email<input value="${String(wdUser().email||"").replace(/"/g,"&quot;")}" disabled></label>
  <label>Bahasa aplikasi<select id="wd-app-language-select"><option value="id">🇮🇩 Bahasa Indonesia</option><option value="en">🇬🇧 English</option><option value="ko">🇰🇷 한국어</option><option value="ja">🇯🇵 日本語</option><option value="zh">🇨🇳 中文</option><option value="es">🇪🇸 Español</option><option value="fr">🇫🇷 Français</option><option value="de">🇩🇪 Deutsch</option></select></label><label>Target belajar harian<select id="wd-daily-goal"><option>5 menit</option><option ${localStorage.getItem("wordly_daily_goal")==="10 menit"||!localStorage.getItem("wordly_daily_goal")?"selected":""}>10 menit</option><option ${localStorage.getItem("wordly_daily_goal")==="15 menit"?"selected":""}>15 menit</option><option ${localStorage.getItem("wordly_daily_goal")==="20 menit"?"selected":""}>20 menit</option></select></label><button class="wd-module-action" data-action="save-profile">Simpan perubahan</button></div>
 </section>
 <div class="wd-profile-right-column"><section class="wd-profile-panel"><div class="wd-profile-panel-heading"><span>📅</span><div><h2>Aktivitas Belajar</h2><p>Ringkasan aktivitas terakhir di perangkat ini</p></div></div><div class="wd-profile-week">${["Sen","Sel","Rab","Kam","Jum","Sab","Min"].map((d,i)=>`<div><small>${d}</small><b class="${Number((wdState.activities||[])[i]||0)>0?"done":""}">${Number((wdState.activities||[])[i]||0)>0?"✓":"–"}</b></div>`).join("")}</div><p class="wd-profile-note">Tanda centang menunjukkan aktivitas yang tercatat pada ringkasan lokalmu.</p></section>
 <section class="wd-profile-panel"><div class="wd-profile-panel-heading"><span>🎯</span><div><h2>Perjalanan Belajar</h2><p>Aktivitas yang sudah tercatat</p></div></div><div class="wd-profile-progress-row"><span>📖 Learn</span><b>${Number(wdState.lesson||0)} aktivitas</b></div><div class="wd-profile-progress-row"><span>🎮 Play</span><b>${Number(wdState.game||0)} aktivitas</b></div><div class="wd-profile-progress-row"><span>🎤 Speaking</span><b>${Number(wdState.speaking||0)} aktivitas</b></div></section></div>
</div></section>`
  };
  wdPage.innerHTML=pages[name]||`<div class="wd-page-heading"><h1>${name}</h1><p>Halaman WORDLY.</p></div>`;
  if(name==="Learn")wdRenderCourse();
  if(name==="Play")wdBindPlayCards();
  if(name==="World")wdBindAdventureMap();
  if(name==="AI Buddy")wdBindChat();
  if(name==="Music")wdBindMusic();
  if(name==="Progress")wdPage.querySelectorAll("[data-view]").forEach(b=>b.addEventListener("click",()=>wdShowPage(b.dataset.view)));
  if(name==="Profile"){wdBindAvatarEditor();wdBindAppLanguageSetting();}
}
// WORDLY Study Lounge: offline procedural lofi player using Web Audio (no Windows voice packs or external tracks).
let wdMusicEngine={ctx:null,master:null,timer:null,step:0,track:"rain",playing:false,volume:.42};
let wdStudyTimer={duration:25*60,remaining:25*60,interval:null,running:false};
const wdLofiTracks={
 rain:{name:"Rainy Café",emoji:"🌧️",tempo:78,chords:[[0,3,7,10],[5,8,12,15],[9,12,16,19],[7,10,14,17]],tone:"warm"},
 library:{name:"Cozy Library",emoji:"📚",tempo:70,chords:[[2,5,9,12],[7,10,14,17],[0,3,7,10],[9,12,16,19]],tone:"soft"},
 sky:{name:"Blue Sky Chill",emoji:"☁️",tempo:86,chords:[[0,4,7,11],[5,9,12,16],[7,11,14,18],[3,7,10,14]],tone:"bright"},
 night:{name:"Night Study",emoji:"🌙",tempo:64,chords:[[9,12,16,19],[5,8,12,15],[2,5,9,12],[7,10,14,17]],tone:"deep"}
};
function wdMusicNote(ctx,frequency,start,duration,kind="sine",gain=.04,filter=2400){
 const osc=ctx.createOscillator(),amp=ctx.createGain(),lp=ctx.createBiquadFilter();
 osc.type=kind;osc.frequency.setValueAtTime(frequency,start);lp.type="lowpass";lp.frequency.setValueAtTime(filter,start);
 amp.gain.setValueAtTime(.0001,start);amp.gain.exponentialRampToValueAtTime(Math.max(.0002,gain),start+.025);amp.gain.exponentialRampToValueAtTime(.0001,start+duration);
 osc.connect(lp);lp.connect(amp);amp.connect(wdMusicEngine.master);osc.start(start);osc.stop(start+duration+.04);
}
function wdMusicChord(ctx,track,step){
 const data=wdLofiTracks[track]||wdLofiTracks.rain,bar=Math.floor(step/4)%data.chords.length,beat=step%4,now=ctx.currentTime+.04;
 const root= data.chords[bar];
 if(beat===0){const bass=55*Math.pow(2,root[0]/12);wdMusicNote(ctx,bass,now,1.2,"triangle",.075,520);root.forEach((n,i)=>wdMusicNote(ctx,220*Math.pow(2,n/12),now+.015,1.65,"sine",.018,1500));}
 const melody=[root[2],root[1],root[3],root[2]][beat];wdMusicNote(ctx,440*Math.pow(2,melody/12),now+.02,.42,"triangle",data.tone==="bright"?.026:.018,2600);
 if(beat===0||beat===2){wdMusicNote(ctx,38,now,.11,"sine",.055,110);}
 if(beat===1||beat===3){wdMusicNote(ctx,1700,now,.035,"sine",.008,3200);}
}
async function wdMusicPlay(){
 const Ctx=window.AudioContext||window.webkitAudioContext;if(!Ctx){wdToast("Audio belum didukung oleh browser aplikasi ini.");return;}
 if(!wdMusicEngine.ctx){wdMusicEngine.ctx=new Ctx();wdMusicEngine.master=wdMusicEngine.ctx.createGain();wdMusicEngine.master.gain.value=wdMusicEngine.volume;wdMusicEngine.master.connect(wdMusicEngine.ctx.destination);}
 await wdMusicEngine.ctx.resume();if(wdMusicEngine.playing)return;
 wdMusicEngine.playing=true;wdMusicEngine.step=0;const track=wdMusicEngine.track;wdMusicChord(wdMusicEngine.ctx,track,wdMusicEngine.step++);
 const interval=Math.max(360,Math.round(60000/(wdLofiTracks[track].tempo)/2));wdMusicEngine.timer=window.setInterval(()=>{if(wdMusicEngine.ctx&&wdMusicEngine.playing){wdMusicChord(wdMusicEngine.ctx,wdMusicEngine.track,wdMusicEngine.step++);}},interval);
 wdMusicUpdateUI();
}
function wdMusicPause(){if(wdMusicEngine.timer)clearInterval(wdMusicEngine.timer);wdMusicEngine.timer=null;wdMusicEngine.playing=false;if(wdMusicEngine.ctx)wdMusicEngine.ctx.suspend();wdMusicUpdateUI();}
function wdMusicStop(){wdMusicPause();wdMusicEngine.step=0;const status=document.getElementById("wd-player-status");if(status)status.textContent="Musik dihentikan";}
function wdMusicUpdateUI(){const btn=document.getElementById("wd-music-toggle"),status=document.getElementById("wd-player-status");if(btn){btn.textContent=wdMusicEngine.playing?"Ⅱ":"▶";btn.setAttribute("aria-label",wdMusicEngine.playing?"Jeda musik":"Putar musik");}if(status)status.textContent=wdMusicEngine.playing?"Sedang diputar • Musik tetap berjalan saat kamu belajar":"Siap menemani sesi belajarmu";}
function wdMusicSelect(key){if(!wdLofiTracks[key])return;const wasPlaying=wdMusicEngine.playing;if(wasPlaying)wdMusicPause();wdMusicEngine.track=key;wdMusicEngine.step=0;const t=wdLofiTracks[key];document.querySelectorAll("[data-music-track]").forEach(b=>b.classList.toggle("is-selected",b.dataset.musicTrack===key));const name=document.getElementById("wd-player-track"),cover=document.getElementById("wd-player-cover");if(name)name.textContent=t.name;if(cover)cover.textContent=t.emoji;if(wasPlaying)wdMusicPlay();}
function wdStudyRender(){const clock=document.getElementById("wd-study-clock"),bar=document.getElementById("wd-study-progress"),start=document.getElementById("wd-study-start");if(clock)clock.textContent=String(Math.floor(wdStudyTimer.remaining/60)).padStart(2,"0")+":"+String(wdStudyTimer.remaining%60).padStart(2,"0");if(bar)bar.style.width=(100*(1-wdStudyTimer.remaining/Math.max(1,wdStudyTimer.duration)))+"%";if(start)start.textContent=wdStudyTimer.running?"Jeda sesi":"Mulai fokus";}
function wdStudyStop(reset=false){if(wdStudyTimer.interval)clearInterval(wdStudyTimer.interval);wdStudyTimer.interval=null;wdStudyTimer.running=false;if(reset)wdStudyTimer.remaining=wdStudyTimer.duration;wdStudyRender();}
function wdStudyStart(){if(wdStudyTimer.running){wdStudyStop(false);const n=document.getElementById("wd-study-note");if(n)n.textContent="Sesi dijeda. Tekan mulai untuk melanjutkan.";return;}wdStudyTimer.running=true;wdStudyRender();const note=document.getElementById("wd-study-note");if(note)note.textContent="Tetap fokus, kamu pasti bisa!";wdStudyTimer.interval=window.setInterval(()=>{wdStudyTimer.remaining=Math.max(0,wdStudyTimer.remaining-1);wdStudyRender();if(wdStudyTimer.remaining<=0){wdStudyStop(false);wdState.xp+=20;wdLogActivity("focus","Study Mode","Sesi fokus selesai");wdRecordProgressActivity("focus","Study Mode",`Sesi fokus ${Math.round(wdStudyTimer.duration/60)} menit selesai`,Math.round(wdStudyTimer.duration/60));wdSave();if(note)note.textContent="Sesi selesai! +20 XP berhasil ditambahkan.";wdToast("Study Mode selesai! +20 XP.");}},1000);}
function wdBindMusic(){
 document.querySelectorAll("[data-music-track]").forEach(b=>b.addEventListener("click",()=>wdMusicSelect(b.dataset.musicTrack)));
 document.getElementById("wd-music-toggle")?.addEventListener("click",()=>wdMusicEngine.playing?wdMusicPause():wdMusicPlay());
 document.getElementById("wd-music-stop")?.addEventListener("click",wdMusicStop);
 document.getElementById("wd-music-volume")?.addEventListener("input",e=>{wdMusicEngine.volume=Number(e.target.value)/100;if(wdMusicEngine.master)wdMusicEngine.master.gain.setTargetAtTime(wdMusicEngine.volume,wdMusicEngine.ctx.currentTime,.04);});
 document.querySelectorAll("[data-study-min]").forEach(b=>b.addEventListener("click",()=>{wdStudyStop(true);wdStudyTimer.duration=Number(b.dataset.studyMin)*60;wdStudyTimer.remaining=wdStudyTimer.duration;document.querySelectorAll("[data-study-min]").forEach(x=>x.classList.toggle("is-active",x===b));wdStudyRender();}));
 document.getElementById("wd-study-start")?.addEventListener("click",wdStudyStart);
 document.getElementById("wd-study-reset")?.addEventListener("click",()=>{wdStudyStop(true);const n=document.getElementById("wd-study-note");if(n)n.textContent="Timer siap. Mulai saat kamu siap fokus.";});
 wdStudyRender();wdMusicUpdateUI();
}

function wdBindPlayCards(){
  wdPage.querySelectorAll("[data-game]").forEach(button=>{
    button.addEventListener("click",()=>{
      const game=button.dataset.game;
      wdState.game=(wdState.game||0)+1;wdState.coins+=10;wdState.xp+=10;wdLogActivity("game","Mini Game","Memulai permainan");wdSave();
      wdToast(`${game} dimulai! +10 coins dan +10 XP.`);
    });
  });
}
function wdWorldIslandProgress(){
  // World map follows the real course records for the currently selected learning language.
  const cp=wdCourseProgress();
  const done=new Set(Array.isArray(cp.done)?cp.done.map(Number):[]);
  const scores=cp.scores||{};
  const groups=[
    {name:"Basics Island",copy:"Salam, perkenalan, kosakata pertama, dan jawaban sehari-hari.",start:0},
    {name:"Daily Life Bay",copy:"Makanan, pertemanan, sekolah, rutinitas, dan ungkapan sopan.",start:4},
    {name:"Travel Island",copy:"Keluarga, uang, cerita, perjalanan, dan tempat-tempat baru.",start:8},
    {name:"Adventure Island",copy:"Belanja, cuaca, kesehatan, hobi, dan aktivitas sehari-hari.",start:12},
    {name:"Culture Island",copy:"Transportasi, pekerjaan, dan tantangan ulasan akhir.",start:16}
  ];
  const totalUnits=Array.isArray(wdCourseUnits)?wdCourseUnits.length:20;
  const unitProgress=(idx)=>{
    if(idx>=totalUnits)return 0;
    if(done.has(idx))return 100;
    const count=(wdRichUnits[idx]||wdRichUnits[0])?.v?.length||6;
    return Math.max(0,Math.min(99,Math.round((Number(scores[idx])||0)/count*100)));
  };
  let previousComplete=true;
  const islands=groups.map((g,i)=>{
    const indexes=Array.from({length:4},(_,n)=>g.start+n).filter(idx=>idx<totalUnits);
    const values=indexes.map(unitProgress);
    const pct=values.length?Math.round(values.reduce((a,b)=>a+b,0)/values.length):0;
    const complete=values.length>0&&values.every(v=>v===100);
    const unlocked=i===0||previousComplete;
    const status=complete?"completed":unlocked?(pct>0?"current":"available"):"locked";
    previousComplete=complete;
    const nextUnit=indexes.find(idx=>unitProgress(idx)<100)??indexes[0]??g.start;
    return {...g,index:i,pct,status,complete,unlocked,nextUnit};
  });
  return {islands,routePct:Math.round(islands.filter(x=>x.complete).length/5*100)};
}
function wdBindAdventureMap(){
  const map=document.querySelector(".wd-adventure-map");
  if(!map)return;
  const detail=document.getElementById("wd-island-detail");
  const {islands,routePct}=wdWorldIslandProgress();
  const progressPath=map.querySelector(".wd-route-progress");
  if(progressPath){progressPath.style.strokeDasharray="100";progressPath.style.strokeDashoffset=String(100-routePct);}
  const stops=[...map.querySelectorAll(".wd-island-stop")];
  const details={};
  islands.forEach((item,i)=>{
    details[item.name]=item;
    const btn=stops.find(el=>el.dataset.worldStop===item.name);
    if(!btn)return;
    btn.classList.remove("completed","current","available","locked");
    btn.classList.add(item.status);
    btn.dataset.worldStatus=item.status;
    const small=item.complete?"✓ Selesai · 100%":!item.unlocked?"🔒 Selesaikan pulau sebelumnya":item.status==="current"?`✦ Berjalan · ${item.pct}%`:`Mulai misi · ${item.pct}%`;
    const label=btn.querySelector(".wd-island-label small");if(label)label.textContent=small;
    btn.setAttribute("aria-label",`${i+1}. ${item.name}, ${small}`);
  });
  const choose=(name)=>{
    const item=details[name];if(!item||!detail)return;
    map.querySelectorAll(".wd-island-stop").forEach(btn=>btn.classList.toggle("selected",btn.dataset.worldStop===name));
    const copy=item.complete?`${item.copy} Semua unit di pulau ini sudah selesai.`:!item.unlocked?`${item.copy} Pulau ini akan terbuka setelah seluruh unit di pulau sebelumnya selesai.`:`${item.copy} Progres berdasarkan aktivitas belajarmu: ${item.pct}%.`;
    const actionText=item.complete?"Ulangi pelajaran":!item.unlocked?"Pulau terkunci":item.pct?"Lanjutkan misi":"Mulai misi";
    detail.innerHTML=`<div class="wd-detail-icon"><span class="wd-detail-compass"></span></div><div><b>${name}</b><p>${copy}</p></div><button class="wd-module-action" data-world-start="${name}" ${!item.unlocked?"disabled":""}>${actionText} ${!item.unlocked?"🔒":"→"}</button>`;
    const action=detail.querySelector("[data-world-start]");
    if(action&&item.unlocked)action.addEventListener("click",()=>{
      wdActiveCourseUnit=item.nextUnit;
      wdShowPage("Learn");
      setTimeout(()=>wdRenderUnit(item.nextUnit),0);
    });
  };
  stops.forEach(btn=>btn.addEventListener("click",()=>choose(btn.dataset.worldStop)));
  const first=islands.find(x=>x.status==="current"||x.status==="available")||islands[0];
  if(first)choose(first.name);
}

async function wdSyncProfileLoad(){
 const token=localStorage.getItem("wordly_access_token");if(!token)return;
 try{const r=await fetch("/wordly/backend/api/profile.php",{headers:{Authorization:`Bearer ${token}`}});const d=await r.json();if(!r.ok||!d.ok)return;
 const u=wdUser();Object.assign(u,d.user||{});localStorage.setItem("wordly_auth_user",JSON.stringify(u));wdSyncAvatar();
 }catch(_){}
}
async function wdSyncProfileSave(){
 const token=localStorage.getItem("wordly_access_token");if(!token)return;
 const u=wdUser();
 try{const r=await fetch("/wordly/backend/api/profile.php",{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${token}`},body:JSON.stringify({name:u.name,avatarData:u.avatarData||null,avatarZoom:u.avatarZoom||1})});const d=await r.json();if(!r.ok||!d.ok)wdToast(d.message||"Profil belum tersinkron ke server.");}
 catch(_){wdToast("Profil tersimpan di perangkat ini, tetapi belum tersinkron ke server.");}
}
function wdBindAvatarEditor(){
  const pick=document.getElementById("wd-pick-avatar"),file=document.getElementById("wd-avatar-file"),zoom=document.getElementById("wd-avatar-zoom"),preview=document.getElementById("wd-avatar-preview");
  if(pick&&file)pick.addEventListener("click",()=>file.click()); const heroEdit=document.getElementById("wd-profile-edit-avatar");if(heroEdit&&file)heroEdit.addEventListener("click",()=>file.click());
  if(zoom&&preview)zoom.addEventListener("input",()=>{preview.style.transform=`scale(${zoom.value})`;const u=wdUser();u.avatarZoom=Number(zoom.value);localStorage.setItem("wordly_auth_user",JSON.stringify(u));wdSyncAvatar();});
}
function wdBindAppLanguageSetting(){
 const select=document.getElementById("wd-app-language-select");
 if(!select)return;
 select.value=selectedInterface;
 select.addEventListener("change",()=>{
   selectedInterface=select.value;
   localStorage.setItem("wordly_app_language",selectedInterface);
   updateInterfaceLanguageSelection();
   applyWordlyUiTranslations();
   wdToast("App language updated.");
 });
}
function wdBindChat(){
  const form=document.getElementById("wd-chat-form");if(!form)return;
  const box=document.getElementById("wd-chat-messages"),input=document.getElementById("wd-chat-input");
  const storageKey=`wordly_buddy_history_${wdLangCode()}_${wdUser().email||"guest"}`;
  const userAvatar=wdUser().avatarData||"../assets/characters/wordly-fox-wave.gif";
  const safe=(v)=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const addBubble=(role,text,save=true)=>{
    const row=document.createElement("div");row.className=`wd-chat-row ${role==="user"?"is-user":"is-buddy"}`;
    const avatar=document.createElement("img");avatar.className="wd-chat-avatar";avatar.src=role==="user"?userAvatar:"../assets/characters/wordly-fox-wave.gif";avatar.alt=role==="user"?"Profil pengguna":"Profil WORDLY Buddy";
    const stack=document.createElement("div");stack.className="wd-chat-bubble-stack";
    const name=document.createElement("span");name.className="wd-chat-sender";name.textContent=role==="user"?(wdUser().name||"Kamu"):"WORDLY Buddy";
    const bubble=document.createElement("div");bubble.className=`wd-chat-bubble ${role==="user"?"user-message":"buddy-message"}`;bubble.textContent=text;
    const time=document.createElement("small");time.className="wd-chat-time";time.textContent=new Date().toLocaleTimeString("id-ID",{hour:"2-digit",minute:"2-digit"});
    stack.append(name,bubble,time);row.append(avatar,stack);box.append(row);box.scrollTop=box.scrollHeight;
    if(save){const history=JSON.parse(localStorage.getItem(storageKey)||"[]");history.push({role,text,at:Date.now()});localStorage.setItem(storageKey,JSON.stringify(history.slice(-40)));}
  };
  const history=JSON.parse(localStorage.getItem(storageKey)||"[]");
  if(history.length){history.forEach(m=>addBubble(m.role,m.text,false));}
  else addBubble("buddy",`Hai, ${wdUser().name||"teman belajar"}! 👋 Aku Buddy, teman latihan ${wdLangName()}-mu. Kamu bisa bertanya dalam bahasa Indonesia, minta contoh, belajar kosakata, atau latihan percakapan. Mau mulai dari topik apa?`,true);
  const send=(value)=>{const text=String(value||"").trim();if(!text)return;addBubble("user",text);addBubble("buddy",wdBuddyReply(text));input.value="";input.style.height="auto";input.focus();};
  form.addEventListener("submit",e=>{e.preventDefault();send(input.value)});
  input.addEventListener("input",()=>{input.style.height="auto";input.style.height=Math.min(input.scrollHeight,120)+"px";});
  input.addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();form.requestSubmit();}});
  wdPage.querySelectorAll("[data-chat]").forEach(b=>b.addEventListener("click",()=>send(b.dataset.chat)));
  document.getElementById("wd-chat-clear")?.addEventListener("click",()=>{localStorage.removeItem(storageKey);box.innerHTML="";addBubble("buddy",`Percakapan baru dimulai! 😊 Kita akan berlatih ${wdLangName()}. Tanyakan apa saja seputar kosakata, kalimat, tata bahasa, atau situasi sehari-hari.`,true);});
}

const wdQuizBank={
 "Word Puzzle":[{q:"Apa arti “apple”?",opts:["Apel","Jeruk","Roti"],a:0,tip:"Apple berarti apel."},{q:"Pilih kata bahasa Inggris untuk “air”",opts:["Fire","Water","Wind"],a:1,tip:"Water berarti air."}],
 "Word Matching":[{q:"Pasangkan “book” dengan artinya.",opts:["Buku","Meja","Pintu"],a:0,tip:"Book berarti buku."},{q:"Pasangkan “beautiful” dengan artinya.",opts:["Cepat","Indah","Kecil"],a:1,tip:"Beautiful berarti indah."}],
 "Story Mode":[{q:"Mia says: “I am hungry.” What does Mia need?",opts:["Food","A ticket","A pencil"],a:0,tip:"Hungry berarti lapar, jadi Mia membutuhkan makanan."}],
 "Daily Challenge":[{q:"Choose the correct sentence.",opts:["She go to school.","She goes to school.","She going school."],a:1,tip:"Untuk she/he/it, kata kerja present simple biasanya mendapat -s/-es."}]
};
let wdQuizIndex=0,wdQuizMode="";

let wdPlaySession={mode:"",index:0,score:0,lives:3,selected:[],left:null,right:null,items:[],answered:false};
const wdPlayEscape=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function wdPlayReward(points=1){
 wdState.game=(wdState.game||0)+1;wdState.xp=(wdState.xp||0)+10*points;wdState.coins=(wdState.coins||0)+5*points;wdLogActivity();wdSave();
}
function wdPlayHeader(title,step,total){
 const lives=Math.max(0,Math.min(3,wdPlaySession.lives??3));
 const hearts="❤️".repeat(lives)+"💔".repeat(3-lives);
 return `<div class="wpg-top"><button class="wpg-back" data-wpg="back" aria-label="Kembali">←</button><b>🎮 Play › ${title} · ${wdLangName()}</b><div class="wpg-meter"><span style="width:${Math.min(100,step/total*100)}%"></span></div><b>${step}/${total}</b><div class="wpg-hearts" aria-label="Nyawa tersisa ${lives} dari 3">${hearts}</div></div>`;
}
function wdPlayLoseLife(message="Jawaban belum tepat. Satu nyawa berkurang."){
 wdPlaySession.lives=Math.max(0,(wdPlaySession.lives??3)-1);
 wdPlaySession.feedback=wdPlaySession.lives>0?`${message} Nyawa tersisa: ${wdPlaySession.lives}/3.`:"Semua nyawa habis. Yuk coba lagi!";
 if(wdPlaySession.lives===0){wdPlayRenderGameOver();return true;}
 return false;
}
function wdPlayRenderGameOver(){
 const mode=wdPlaySession.mode;
 wdPage.innerHTML=`<section class="wpg-shell wpg-result"><div class="wpg-result-mascot">💔🦊</div><h1>Nyawa habis!</h1><p>Kamu menyelesaikan ${wdPlaySession.index} dari ${wdPlaySession.items.length} soal dengan ${wdPlaySession.score} jawaban benar.</p><div class="wpg-rewards">❤️‍🩹 Kesempatan bermain dapat dimulai kembali.</div><button class="wpg-primary" data-wpg="retry">Coba Lagi</button><button class="wpg-back-result" data-wpg="back">Kembali ke Play</button></section>`;
}
function wdPlayRenderPuzzle(){
 const it=wdPlaySession.items[wdPlaySession.index],chosen=wdPlaySession.selected;
 wdPage.innerHTML=`<section class="wpg-shell puzzle-game">${wdPlayHeader("Word Puzzle",wdPlaySession.index+1,wdPlaySession.items.length)}
 <div class="wpg-content"><aside class="wpg-mascot">🦊<p>Susun huruf berikut menjadi kata yang benar!</p><small>Petunjuk: ${wdPlayEscape(it.hint)}</small></aside>
 <main class="wpg-board"><h2>${wdPlayEscape(it.prompt)}</h2><div class="wpg-answer">${it.word.split("").map((_,i)=>`<button class="wpg-letter ${chosen[i]!==undefined?"filled":""}" data-wpg="remove" data-pos="${i}">${chosen[i]!==undefined?wdPlayEscape(chosen[i]):" "}</button>`).join("")}</div>
 <div class="wpg-tiles">${it.scramble.map((ch,i)=>`<button class="wpg-letter" data-wpg="tile" data-tile="${i}" ${wdPlaySession.used?.includes(i)?"disabled":""}>${wdPlayEscape(ch)}</button>`).join("")}</div>
 <p class="wpg-feedback">${wdPlayEscape(wdPlaySession.feedback||"Pilih huruf sesuai urutan, lalu periksa jawaban.")}</p>
 <button class="wpg-primary" data-wpg="check">Periksa Jawaban　›</button></main>
 <aside class="wpg-tools"><button data-wpg="hint">💡 Hint</button><button data-wpg="shuffle">🔀 Acak</button><button data-wpg="skip">⏭ Lewati</button></aside></div></section>`;
}
function wdPlayRenderMatching(){
 const it=wdPlaySession.items[0];
 wdPage.innerHTML=`<section class="wpg-shell matching-game">${wdPlayHeader("Word Matching",Math.min(wdPlaySession.items.filter(x=>x.done).length+1,wdPlaySession.items.length),wdPlaySession.items.length)}
 <div class="wpg-content"><aside class="wpg-mascot">🦊<p>Pasangkan setiap kata dengan arti yang tepat!</p></aside><main class="wpg-match"><h2>Cocokkan kosakata ${wdLangName()} dengan arti Bahasa Indonesia!</h2><div class="wpg-pair-grid"><div>${wdPlaySession.items.map((x,i)=>`<button class="wpg-pair ${wdPlaySession.left===i?"chosen":""} ${x.done?"done":""}" data-wpg="left" data-index="${i}" ${x.done?"disabled":""}>🔊　${wdPlayEscape(x.word)}</button>`).join("")}</div><div>${(wdPlaySession.matchRight||wdPlaySession.items).map((x,i)=>`<button class="wpg-pair ${wdPlaySession.right===i?"chosen":""} ${x.done?"done":""}" data-wpg="right" data-index="${i}" ${x.done?"disabled":""}>${wdPlayEscape(x.meaning)}</button>`).join("")}</div></div><p class="wpg-feedback">${wdPlayEscape(wdPlaySession.feedback||"Pilih kata di kiri, lalu pilih artinya di kanan.")}</p></main></div></section>`;
}
function wdPlayRenderStory(){
 const it=wdPlaySession.items[wdPlaySession.index];
 wdPage.innerHTML=`<section class="wpg-shell story-game">${wdPlayHeader("Story Mode",wdPlaySession.index+1,wdPlaySession.items.length)}
 <div class="wpg-story-layout"><div class="wpg-story-picture">🌳🏫📚<p>Cerita ${wdLangName()}</p></div><article class="wpg-story-copy"><h2>${wdPlayEscape(it.title)}</h2><p>${wdPlayEscape(it.story)}</p><h3>❖ Kosakata penting</h3><ul>${it.vocab.map(v=>`<li>${wdPlayEscape(v)}</li>`).join("")}</ul></article></div>
 <div class="wpg-question"><b>Pertanyaan ${wdPlaySession.index+1} dari ${wdPlaySession.items.length}</b><h3>${wdPlayEscape(it.question)}</h3><div class="wpg-options">${it.options.map((o,i)=>`<button data-wpg="story-answer" data-index="${i}">${String.fromCharCode(65+i)}　${wdPlayEscape(o)}</button>`).join("")}</div><p class="wpg-feedback">${wdPlayEscape(wdPlaySession.feedback||"")}</p></div></section>`;
}
function wdPlayRenderDaily(){
 const it=wdPlaySession.items[wdPlaySession.index];
 wdPage.innerHTML=`<section class="wpg-shell daily-game">${wdPlayHeader("Daily Challenge",wdPlaySession.index+1,wdPlaySession.items.length)}
 <div class="wpg-daily-intro"><div class="wpg-mascot">🦊🙌</div><div><h2>Tantangan Hari Ini</h2><p>Selesaikan 10 soal kosakata ${wdLangName()} untuk mendapatkan reward spesial!</p></div><aside>Hadiah penyelesaian<br><b>🪙 +50　🔥 +5 XP</b></aside></div>
 <div class="wpg-stages">${["Kosakata","Mencocokkan","Pilihan Ganda","Susun Kata","Pemahaman","Terjemahan","Kalimat","Tata Bahasa","Konteks","Review"].map((s,i)=>`<div class="wpg-stage ${i<wdPlaySession.index?"done":i===wdPlaySession.index?"active":""}"><b>${i<wdPlaySession.index?"✓":i+1}</b><strong>${s}</strong><small>(1 soal)</small></div>`).join("")}</div>
 <div class="wpg-question"><small>TAHAP ${wdPlaySession.index+1} / 10</small><h2>${wdPlayEscape(it.q)}</h2><div class="wpg-options">${it.opts.map((o,i)=>`<button data-wpg="daily-answer" data-index="${i}">${wdPlayEscape(o)}</button>`).join("")}</div><p class="wpg-feedback">${wdPlayEscape(wdPlaySession.feedback||"")}</p></div></section>`;
}
function wdStartMiniGame(mode){
 const words=wdWords(),meanings=wdWordMeanings,examples=wdExamples(),lang=wdLangName();
 const total=10;
 wdPlaySession={mode,index:0,score:0,lives:3,selected:[],used:[],left:null,right:null,feedback:"",items:[]};
 const makeOptions=(correctIndex)=>{
  const correct=meanings[correctIndex]||"Arti kata";
  const pool=[];
  for(let step=1;step<meanings.length&&pool.length<2;step++){
   const candidate=meanings[(correctIndex+step*3)%meanings.length];
   if(candidate!==correct&&!pool.includes(candidate))pool.push(candidate);
  }
  const opts=[correct,...pool];
  const shift=(correctIndex+1)%opts.length;
  return opts.map((_,i)=>opts[(i+shift)%opts.length]);
 };
 if(mode==="Word Puzzle"){
  wdPlaySession.items=words.slice(0,total).map((word,i)=>{
   const clean=String(word).replace(/\\s+/g,"").slice(0,14);
   const letters=Array.from(clean),scramble=[...letters];
   for(let j=scramble.length-1;j>0;j--){const k=Math.floor(Math.random()*(j+1));[scramble[j],scramble[k]]=[scramble[k],scramble[j]];}
   return {word:clean.toLowerCase(),scramble,hint:meanings[i]||"Kosakata dasar",prompt:`Susun kosakata bahasa ${lang} berikut dengan benar`};
  });
  wdPlayRenderPuzzle();
 }else if(mode==="Word Matching"){
  wdPlaySession.items=words.slice(0,total).map((word,i)=>({word,meaning:meanings[i]||"Arti kata",done:false}));
  wdPlaySession.matchRight=[...wdPlaySession.items].sort(()=>Math.random()-.5);
  wdPlayRenderMatching();
 }else if(mode==="Story Mode"){
  const titles=["Salam dan Perkenalan","Kegiatan Pagi","Di Pasar","Rencana Akhir Pekan","Belajar Bersama","Di Perpustakaan","Tetangga yang Baik","Proyek Sekolah","Piknik Keluarga","Hobi Baru"];
  wdPlaySession.items=Array.from({length:total},(_,i)=>{
   const wordIndex=i%words.length,word=words[wordIndex],meaning=meanings[wordIndex]||"makna dasar";
   const example=examples[i%Math.max(1,examples.length)]||words[wordIndex];
   const options=makeOptions(wordIndex);
   return {title:titles[i],story:example,question:`Pada contoh ${lang} di atas, apa arti kosakata “${word}”?`,options,answer:options.indexOf(meaning),vocab:[`${word} — ${meaning}`]};
  });
  wdPlayRenderStory();
 }else{
  wdPlaySession.items=Array.from({length:total},(_,i)=>{
   const wordIndex=i%words.length,word=words[wordIndex],meaning=meanings[wordIndex]||"Arti kata";
   const opts=makeOptions(wordIndex);
   return {q:`Apa arti kata “${word}” dalam bahasa Indonesia?`,opts,answer:opts.indexOf(meaning),word};
  });
  wdPlayRenderDaily();
 }
}
function wdPlayFinish(){
 const mode=wdPlaySession.mode,score=wdPlaySession.score,total=wdPlaySession.items.length;
 if(mode==="Daily Challenge"){
  const dailyUser=String(wdUser().id||wdUser().email||"guest").replace(/[^a-z0-9_-]/gi,"_");
  const key=`wordly_daily_completed_${dailyUser}_${wdLangCode()}_${new Date().toISOString().slice(0,10)}`;
  if(!localStorage.getItem(key)){wdState.coins=(wdState.coins||0)+50;wdState.xp=(wdState.xp||0)+5;localStorage.setItem(key,"1");}
 }
 wdRecordProgressActivity("game",mode,`Skor ${score}/${total}`,0);wdSave();wdPage.innerHTML=`<section class="wpg-shell wpg-result"><div class="wpg-result-mascot">🦊🏆</div><h1>${mode==="Daily Challenge"?"Tantangan selesai!":"Permainan selesai!"}</h1><p>Kamu menyelesaikan ${total} tahap dengan ${score} jawaban benar.</p><div class="wpg-rewards">⭐ ${score*10} XP　🪙 ${score*5} Coins ${mode==="Daily Challenge"?"　🎁 Bonus harian":" "}</div><button class="wpg-primary" data-wpg="back">Kembali ke Play</button></section>`;
}

function wdRenderQuestion(feedback=""){
 const bank=wdQuizBank[wdQuizMode]||wdQuizBank["Word Puzzle"],item=bank[wdQuizIndex%bank.length];
 wdPage.innerHTML=`<div class="wd-page-heading"><span class="wd-page-kicker">WORDLY MINI GAME · ${wdLangName()}</span><h1>${wdQuizMode}</h1><p>Jawab pertanyaan untuk mengumpulkan XP dan coins.</p></div><div class="wd-module-card wd-quiz-card"><div class="wd-quiz-count">SOAL ${wdQuizIndex+1} / ${bank.length}</div><h2>${item.q}</h2><div class="wd-quiz-options">${item.opts.map((o,i)=>`<button data-answer="${i}" class="wd-quiz-option">${o}</button>`).join("")}</div><p class="wd-quiz-feedback">${feedback}</p><button class="wd-module-action" data-action="back-play">Kembali ke Play</button></div>`;
}

function wdBuddyReply(q){
  const s=String(q||"").toLowerCase(),w=wdWords(),examples=wdExamples(),extra=wdExtraWords[wdLangCode()]||wdExtraWords.en;
  const lang=wdLangName(),pick=(arr)=>arr.filter(Boolean).slice(0,8).join("\n");
  if(/salam|greeting|perkenalan|introduce|hello|hai/.test(s))return `Yuk belajar salam dasar dalam ${lang}!\n\n• ${w[0]} — halo\n• ${w[1]} — sampai jumpa\n• ${w[2]} — terima kasih\n• ${w[3]} — tolong/silakan\n• ${w[11]} — selamat pagi\n\nContoh latihan: mulai dengan menyapa, sebutkan nama, lalu tanyakan kabar. Coba tulis perkenalan singkatmu, nanti aku bantu beri masukan.`;
  if(/kosakata|vocabulary|kata|word|arti|terjemah|translate/.test(s))return `Berikut kosakata ${lang} untuk latihan hari ini:\n\n${w.slice(0,12).map((x,i)=>`• ${x} — ${wdWordMeanings[i]||"makna dasar"}`).join("\n")}\n\nTips: pilih 3 kata, buat masing-masing satu kalimat, lalu ulangi pelafalannya di menu Learn.`;
  if(/contoh|kalimat|sentence|grammar|tata bahasa|pola/.test(s))return `Contoh materi ${lang}:\n\n${examples.slice(0,4).map((x,i)=>`${i+1}. ${x}`).join("\n")}\n\nCoba perhatikan susunan kata dan kata kerja pada contoh tersebut. Untuk latihan, buat satu kalimat sederhana tentang dirimu. Catatan: contoh yang tersedia mengikuti bank materi WORDLY untuk bahasa pilihanmu.`;
  if(/formal|informal|sopan|polite/.test(s))return `Dalam ${lang}, pilihan formal biasanya digunakan kepada orang yang baru dikenal, guru, pelanggan, atau orang yang lebih tua. Bentuk santai lebih umum untuk teman dekat.\n\nKosakata sopan yang bisa kamu mulai pelajari: ${w[3]} (tolong/silakan) dan ${w[2]} (terima kasih). Gunakan sapaan lengkap ketika situasinya resmi.`;
  if(/travel|perjalanan|bandara|hotel|arah|jalan/.test(s))return `Latihan situasi perjalanan dalam ${lang}:\n\n• ${w[0]} — halo\n• ${w[3]} — tolong/silakan\n• ${w[6]} — air\n• ${w[9]} — buku\n\nContoh dialog: kamu menyapa petugas, meminta bantuan, lalu menanyakan arah. Ketik “simulasi di bandara” untuk mencoba dialog bertahap.`;
  if(/sekolah|school|kelas|belajar|kampus|guru/.test(s))return `Kosakata untuk sekolah dalam ${lang}:\n\n• ${w[10]} — sekolah\n• ${w[9]} — buku\n• ${extra[2]||"family"} — keluarga\n• ${w[2]} — terima kasih\n\nContoh aktivitas: memperkenalkan diri di kelas, bertanya kepada guru, dan meminta izin. Coba tulis satu pertanyaan yang ingin kamu ucapkan di kelas.`;
  if(/kafe|cafe|restoran|makan|food|minum|pesan/.test(s))return `Ayo latihan di kafe menggunakan ${lang}!\n\nKamu bisa mulai dengan menyapa (${w[0]}), meminta dengan sopan (${w[3]}), lalu mengucapkan terima kasih (${w[2]}).\n\nSimulasi: “Selamat siang, saya ingin memesan makanan dan air.” Coba tulis versi ${lang} yang kamu tahu; aku bisa bantu membandingkannya dengan contoh materi yang tersedia.`;
  if(/kuis|quiz|tes|latihan|uji/.test(s))return `Mini-kuis ${lang} — jawab tanpa melihat catatan ya!\n\n1. Apa arti ${w[0]}?\n2. Bagaimana mengatakan “terima kasih”?\n3. Apa arti ${w[9]}?\n\nKirim jawabanmu dengan format 1..., 2..., 3... Aku akan bantu periksa berdasarkan kosakata dasar WORDLY.`;
  if(/perbaiki|koreksi|benar tidak|betul tidak|cek kalimat|correct/.test(s))return `Boleh! Kirim kalimat ${lang} yang ingin kamu periksa. Aku akan bantu melihat kosakata dan membandingkannya dengan contoh yang tersedia. Untuk tata bahasa tingkat lanjut, jawabanku mungkin terbatas karena Buddy saat ini memakai panduan lokal, bukan model AI online.`;
  if(/simulasi|role.?play|dialog|percakapan|conversation/.test(s))return `Siap, kita latihan percakapan ${lang}! 😊\n\nSituasi: bertemu teman baru.\nAku mulai: “${examples[0]||w[0]}”\n\nSekarang balas seolah-olah kamu sedang berbicara denganku. Aku akan memberi respons latihan dan membantu dengan kosakata dasar.`;
  if(/bantu|help|bingung|sulit|susah|mulai/.test(s))return `Tenang, kita belajar pelan-pelan. 🌟\n\nAku bisa membantumu dengan:\n1. Salam dan perkenalan\n2. Kosakata beserta arti\n3. Contoh kalimat\n4. Tata bahasa dasar\n5. Percakapan sehari-hari\n6. Kuis singkat\n\nKita sedang belajar ${lang}. Pilih satu topik atau tulis kalimat yang membuatmu bingung.`;
  return `Aku menerima pertanyaanmu: “${q}”\n\nAku Buddy untuk latihan ${lang}. Aku bisa membantu kosakata dasar, arti kata, contoh kalimat, salam, situasi perjalanan/sekolah/kafe, dan kuis singkat.\n\nAgar aku bisa menjawab lebih tepat, coba tulis kata atau kalimat yang ingin kamu pelajari. Catatan: jawaban saat ini dibuat dari materi lokal WORDLY, belum terhubung ke layanan AI online dan belum bisa memahami semua pertanyaan bebas seperti chatbot AI penuh.`;
}
document.querySelectorAll(".wd-nav-item").forEach(btn=>btn.addEventListener("click",()=>{
  const view=btn.dataset.view;if(view==="Home")wdShowHome();else wdShowPage(view);
}));
document.querySelectorAll("[data-view]:not(.wd-nav-item)").forEach(btn=>btn.addEventListener("click",()=>wdShowPage(btn.dataset.view)));
document.getElementById("wd-language-pill").addEventListener("click",()=>{document.getElementById("language-search").value="";refreshLearning();showScreen("learning-language")});
document.getElementById("wd-continue-learning").addEventListener("click",()=>wdShowPage("Learn"));
document.getElementById("wd-start-lesson").addEventListener("click",()=>{
  // Dashboard lesson shortcut must open the connected World map; rewards are granted
  // only after the user actually completes a mission/lesson.
  wdShowPage("World");
  requestAnimationFrame(()=>{
    const travelStop=document.querySelector('[data-world-stop="Travel Island"]');
    if(travelStop)travelStop.click();
    wdPage.scrollIntoView({behavior:"smooth",block:"start"});
  });
});
document.querySelectorAll(".wd-quick-card").forEach(btn=>btn.addEventListener("click",()=>{wdState.game=(wdState.game||0)+1;wdState.coins+=10;wdState.xp+=10;wdLogActivity("game","Mini Game","Memulai permainan");wdSave();wdToast(`${btn.dataset.game} dimulai! +10 coins dan +10 XP.`);wdShowPage("Play")}));
document.querySelectorAll(".wd-quest-row").forEach(row=>row.addEventListener("click",()=>{const k=row.dataset.quest;if(k==="speaking"){wdState.speaking=(wdState.speaking||0)+1;wdState.coins+=10;wdState.xp+=10;wdLogActivity("speaking","Speaking","Menyelesaikan latihan speaking");wdSave();wdToast("Speaking practice selesai! +10 coins dan XP.")}else if(k==="lesson")wdShowPage("Learn");else wdShowPage("Play")}));
document.getElementById("wd-notifications")?.addEventListener("click",()=>wdToast("Tidak ada notifikasi baru."));
document.getElementById("wd-settings").addEventListener("click",()=>wdShowPage("Profile"));
document.getElementById("wd-stats-range").addEventListener("change",e=>wdToast(e.target.value==="week"?"Aktivitas minggu ini.":"Aktivitas bulan ini."));
document.getElementById("wd-global-search").addEventListener("keydown",e=>{if(e.key==="Enter"){const q=e.target.value.toLowerCase();const target=q.includes("game")||q.includes("puzzle")?"Play":q.includes("progress")?"Progress":"Learn";wdShowPage(target)}});
wdPage.addEventListener("click",e=>{
 const filter=e.target.closest("[data-learn-filter]");
 if(filter){wdPage.querySelectorAll("[data-learn-filter]").forEach(x=>x.classList.toggle("active",x===filter));const value=filter.dataset.learnFilter;wdPage.querySelectorAll(".wd-learn-unit-card").forEach(card=>card.hidden=value!=="all"&&card.dataset.learnCategory!==value);return;}
 const b=e.target.closest("button");if(!b)return;
 if(b.dataset.wpg){
  const act=b.dataset.wpg,idx=Number(b.dataset.index);
  if(act==="back"){wdShowPage("Play");return;}
  if(act==="retry"){wdStartMiniGame(wdPlaySession.mode);return;}
  if(act==="tile"){if(!wdPlaySession.used.includes(Number(b.dataset.tile))){wdPlaySession.selected.push(wdPlaySession.items[wdPlaySession.index].scramble[Number(b.dataset.tile)]);wdPlaySession.used.push(Number(b.dataset.tile));wdPlaySession.feedback="";wdPlayRenderPuzzle();}return;}
  if(act==="remove"){wdPlaySession.selected.splice(idx,1);wdPlaySession.used=[];wdPlaySession.selected.forEach(ch=>{const p=wdPlaySession.items[wdPlaySession.index].scramble.findIndex((x,i)=>x===ch&&!wdPlaySession.used.includes(i));if(p>=0)wdPlaySession.used.push(p);});wdPlaySession.feedback="";wdPlayRenderPuzzle();return;}
  if(act==="shuffle"){const it=wdPlaySession.items[wdPlaySession.index];it.scramble.sort(()=>Math.random()-.5);wdPlaySession.selected=[];wdPlaySession.used=[];wdPlayRenderPuzzle();return;}
  if(act==="hint"){wdPlaySession.feedback="Petunjuk: "+wdPlaySession.items[wdPlaySession.index].hint;wdPlayRenderPuzzle();return;}
  if(act==="skip"){wdPlaySession.index++;wdPlaySession.selected=[];wdPlaySession.used=[];wdPlaySession.feedback="";if(wdPlaySession.index>=wdPlaySession.items.length)wdPlayFinish();else wdPlayRenderPuzzle();return;}
  if(act==="check"){const it=wdPlaySession.items[wdPlaySession.index];if(wdPlaySession.selected.join("").toLowerCase()===it.word){wdPlaySession.score++;wdPlayReward();wdPlaySession.index++;wdPlaySession.selected=[];wdPlaySession.used=[];wdPlaySession.feedback="Benar! +10 XP dan +5 coins.";if(wdPlaySession.index>=wdPlaySession.items.length)wdPlayFinish();else wdPlayRenderPuzzle();}else{if(!wdPlayLoseLife("Susunan huruf belum tepat."))wdPlayRenderPuzzle();}return;}
  if(act==="left"){wdPlaySession.left=idx;wdPlaySession.feedback="Sekarang pilih arti yang sesuai.";wdPlayRenderMatching();return;}
  if(act==="right"){wdPlaySession.right=idx;if(wdPlaySession.left===null){wdPlaySession.feedback="Pilih kata di sebelah kiri terlebih dahulu.";}else{const left=wdPlaySession.items[wdPlaySession.left],right=wdPlaySession.matchRight[idx];if(left===right){left.done=true;wdPlaySession.score++;wdPlayReward();wdPlaySession.feedback="Pasangan benar!";}else {if(wdPlayLoseLife("Pasangan kata dan arti belum cocok."))return;}wdPlaySession.left=null;wdPlaySession.right=null;}if(wdPlaySession.items.every(x=>x.done))wdPlayFinish();else wdPlayRenderMatching();return;}
  if(act==="story-answer"||act==="daily-answer"){const it=wdPlaySession.items[wdPlaySession.index];if(idx===it.answer){wdPlaySession.score++;wdPlayReward();wdPlaySession.feedback="Benar! +10 XP dan +5 coins.";wdPlaySession.index++;if(wdPlaySession.index>=wdPlaySession.items.length)wdPlayFinish();else if(wdPlaySession.mode==="Story Mode")wdPlayRenderStory();else wdPlayRenderDaily();}else{if(!wdPlayLoseLife("Jawaban belum tepat.")){if(wdPlaySession.mode==="Story Mode")wdPlayRenderStory();else wdPlayRenderDaily();}}return;}
 }
 if(b.dataset.unit!==undefined){wdActiveCourseUnit=Number(b.dataset.unit);wdRenderUnit(wdActiveCourseUnit);return;}
 if(b.dataset.unitQuiz!==undefined){wdActiveCourseUnit=Number(b.dataset.unitQuiz);wdStartUnitQuiz(wdActiveCourseUnit);return;}
 if(b.dataset.sayWord!==undefined){wdSpeak(wdWords()[Number(b.dataset.sayWord)]);return;}
 if(b.dataset.sayRich!==undefined){const v=(wdRichUnits[wdActiveCourseUnit]||wdRichUnits[0]).v[Number(b.dataset.sayRich)];if(v)wdSpeakCourseText(v[0]);return;}
 if(b.dataset.sayPractice!==undefined){const line=wdUnitVoicePhrases(wdActiveCourseUnit)[Number(b.dataset.sayPractice)];if(line)wdSpeak(line);return;}
 if(b.dataset.action==="course-back"){wdShowPage("Learn");return;}
 if(b.dataset.game){wdStartMiniGame(b.dataset.game);return}
 if(b.dataset.answer!==undefined){
   const bank=wdQuizBank[wdQuizMode]||wdQuizBank["Word Puzzle"],item=bank[wdQuizIndex%bank.length];
   if(Number(b.dataset.answer)===item.a){
     if(wdQuizMode==="Course Unit"){
       const cp=wdCourseProgress(),idx=wdActiveCourseUnit;
       cp.scores[idx]=Math.min((wdRichUnits[idx]||wdRichUnits[0]).v.length,(cp.scores[idx]||0)+1);
       wdSaveCourseProgress(cp);
     }
     wdState.game=(wdState.game||0)+1;wdState.coins+=10;wdState.xp+=15;wdLogActivity("game","Quiz","Menjawab soal dengan benar");wdSave();
     wdRenderQuestion("✓ Benar! "+item.tip+" +15 XP dan +10 coins.");
     const next=document.createElement("button");next.className="wd-module-action";next.textContent=wdQuizIndex+1>=bank.length?"Selesai":"Pertanyaan berikutnya";next.dataset.action="next-question";document.querySelector(".wd-quiz-feedback").after(next);
   }else{document.querySelector(".wd-quiz-feedback").textContent="Belum tepat. Coba lagi ya!";}
   return;
 }
 const action=b.dataset.action;
 if(action==="lesson"){wdState.lesson=1;wdState.lessonProgress=100;wdState.coins+=25;wdState.xp+=25;wdSave();wdToast("Lesson selesai! +25 XP.");}
 if(action==="vocab"){wdStartMiniGame("Word Matching");}
 if(action==="listen"){wdState.speaking=1;wdState.xp+=5;wdRecordProgressActivity("listening","Listening Practice","Latihan listening dilakukan",0);wdSave();wdToast("Listening practice dicatat. +5 XP.");}
 if(action==="next-question"){const bank=wdQuizBank[wdQuizMode]||[];wdQuizIndex++;if(wdQuizIndex>=bank.length){
   if(wdQuizMode==="Course Unit"){const cp=wdCourseProgress();if(!cp.done.includes(wdActiveCourseUnit)){cp.done.push(wdActiveCourseUnit);wdRecordProgressActivity("lesson",wdCourseUnits[wdActiveCourseUnit][0],"Unit Learn selesai",0);}cp.scores[wdActiveCourseUnit]=wdCourseUnits[wdActiveCourseUnit][2].length;wdSaveCourseProgress(cp);wdToast("Unit selesai! Progres belajar diperbarui.");wdShowPage("Learn");}
   else {wdState.lesson=1;wdState.lessonProgress=100;wdSave();wdToast("Latihan selesai! Progres diperbarui.");wdShowPage("Progress");}
  }else wdRenderQuestion();}
 if(action==="back-play"){wdShowPage("Play");}
 if(action==="speak"){wdState.speaking=(wdState.speaking||0)+1;wdState.coins+=10;wdState.xp+=10;wdLogActivity("speaking","Speaking","Menyelesaikan latihan speaking");wdSave();wdToast("Speaking practice dicatat. +10 XP.");}
 if(action==="tts"){const text=document.getElementById("wd-speech-text").value;wdSpeak(text);}
 if(action==="save-profile"){const u=wdUser();u.name=document.getElementById("wd-edit-name").value.trim()||"Explorer";localStorage.setItem("wordly_auth_user",JSON.stringify(u));wdSyncProfileSave();localStorage.setItem("wordly_daily_goal",document.getElementById("wd-daily-goal")?.value||"10 menit");wdRender();const title=document.getElementById("wd-profile-display-name");if(title)title.textContent=u.name;const greet=document.getElementById("dashboard-greeting");if(greet)greet.textContent=u.name;wdToast("Profil berhasil diperbarui.");}
});
// Start unit quiz in capture phase to avoid other delegated handlers swallowing the click.
document.getElementById("wd-page-view").addEventListener("click",e=>{
 const startButton=e.target.closest('[data-action="start-unit-quiz"]');
 if(!startButton)return;
 e.preventDefault();
 e.stopImmediatePropagation();
 const index=Math.max(0,Math.min(wdCourseUnits.length-1,Number(startButton.dataset.index)||0));
 wdActiveCourseUnit=index;
 wdQuizMode="Course Unit";
 wdQuizIndex=0;
 wdStartUnitQuiz(index);
},true);

document.querySelectorAll("[data-window]").forEach(btn=>btn.addEventListener("click",()=>wdToast("Gunakan kontrol jendela Windows untuk minimize atau menutup WORDLY.")));

// Loading indicator animates in code (not baked into the background image).
// Once the startup sequence reaches 100%, continue to app-language selection.
const loadingFill = document.getElementById("loading-fill");
const loadingPercent = document.getElementById("loading-percent");
const loadingBar = document.querySelector(".loading-bar");
let loadingValue = 0;

const loadingTimer = window.setInterval(() => {
  // Simulated startup progress for this starter build.
  // Replace these increments with real initialization milestones as features are added.
  const remaining = 100 - loadingValue;
  const increment = Math.max(1, Math.min(8, Math.ceil(remaining * 0.12)));
  loadingValue = Math.min(100, loadingValue + increment);

  loadingFill.style.width = `${loadingValue}%`;
  loadingPercent.textContent = `${loadingValue}%`;
  loadingBar.setAttribute("aria-valuenow", String(loadingValue));

  if (loadingValue >= 100) {
    window.clearInterval(loadingTimer);
    window.setTimeout(() => showScreen("app-language"), 450);
  }
}, 115);


// Global interface localization: keep dynamically rendered pages in the selected app language.
startWordlyTranslationObserver();
applyWordlyUiTranslations();
