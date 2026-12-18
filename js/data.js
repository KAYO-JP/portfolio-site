// ■ 作品データ（ここ1か所だけ直せばOK）
//   ・type（種別）= Webサイト / LP / バナー / POP / Graphic　status（区分）= クライアントワーク / 課題・トレース / 架空 / QUADRAT
//     この2つが、一覧のフィルタとタグのリンクになる（綴りを変えると絞り込めなくなるので注意）
//   ・配列の並び = サイト上の並び順（一覧 / 詳細の番号 / BACK・NEXT すべてこの順）
//   ・slug = URL（work.html?w=slug）。並びを変えてもURLは変わらない
//   ・一覧に出す代表作は featured: true。それ以外は status（区分）でグループ分け
//   ・作品を足すときは、WORKS に1件追加（slug を必ず付ける）
const WORKS = [
  { slug: 'unbound-beauty-salon', type: 'Webサイト', status: 'クライアントワーク', featured: true, summary: '新規顧客の獲得', thumb: 'assets/pf-alt-01.webp', hero: 'assets/pf-hero-01.webp', before: 'assets/pf-b-01.webp', after: 'assets/pf-a-01.webp', pcFull: 'assets/topPage.webp', goal: "新規顧客の獲得", points: ["CTAを大きく取り、コントラストを最も強くして予約への迷いをなくした","「Unbound＝解放」を細い線とわずかに歪んだ円で表現し、FVで世界観を伝えた","悩みへの共感から予約までを段階的に並べ、不安を解消してから行動を促した"], url: 'works/unboundBeautySalon/index.html', title: 'Unbound Beauty Salon', t1: 'Webサイト', t2: 'クライアントワーク', t3: 'デザイン・コーディング',
    lede: 'デジタルハリウッドSTUDIO by LIGの卒業制作として取り組んだクライアントワーク。認知度の低い専門サービスの価値を、ファーストビューで伝えきることに向き合いました。',
    leadIssue: '「デンタルエステ」という言葉自体に馴染みがなく、価値が一瞬で伝わらないと離脱してしまう。',
    subIssue: 'デジタルハリウッドSTUDIO by LIGの卒業制作として取り組んだクライアントワーク。世間での認知度がまだ低い専門サービス（デンタルエステ／口腔内マッサージ）の価値と魅力をユーザーにわかりやすく伝え、安心感を与える洗練された世界観を構築することを学習課題に設定した。認知の壁をどう突破するかが焦点だった。',
    leadGoal: '新規開店のサロンとして、高い信頼感と「Unbound＝解放」の世界観を統一すること。',
    subGoal: '心身の緊張から解放される洗練されたリラクゼーションを感じさせるトーン&マナーを統一。あわせて、モバイルでの閲覧を前提に、ユーザーが迷わず日常的に使い慣れた「LINE予約」へスムーズに移行できる導線を設計した。',
    leadTarget: '30代〜50代のオフィスワーカー（男女問わず、デスクワーク中心）。',
    subTarget: '就寝時の無意識な歯の食いしばり・歯ぎしりと、それに伴う慢性的な眼精疲労、肩こり、頭痛、顔のコリに悩んでいる層。ペルソナは「38歳・会社員女性、PC作業が多く夕方に目の奥が重くなる。マッサージに行ってもすぐコリが戻ることに悩み、怪しくなくてリラックスできるきれいなサロンを探している」人物。',
    leadDesign: 'ピンク×クリームを基調に、女性的でありながら上品でクリアな「解放感」を軸にしたトーン。',
    subDesign: 'ターゲット年齢層が広いため、ポップになりすぎず硬くなりすぎない配色を追求した。情報設計は「悩みへの共感（Trouble Check）→コンセプトの説明→メニュー紹介→選ばれる理由→お客様の声→予約」という順で、不安解消と信頼構築を段階的に積み上げてから行動を促す構成にした。本物のロゴのベクターデータを使い、初回訪問時のみ手描きで輪郭が浮かび上がるローディング演出も実装した。',
    tools: 'Figma / VS Code',
    scope: 'リサーチ・情報設計・UIデザイン・コーディング',
    subTools: 'リサーチ〜情報設計〜UIデザイン〜コーディング（フロントエンド実装）までを一貫して担当。Figmaのデザインとコードの間に生まれる細かな仕様差分を自分で見つけて修正し、レスポンシブ対応（縦書き/横書きの出し分けなど）まで作り込んだ。',
    term: '2ヶ月（2026年8月〜9月）',
    subTerm: '調査・設計 8/3〜8/10、デザイン 8/10〜8/20、コーディング 8/20〜9/26',
    update: {
      date: '2026年12月',
      title: '手で作ったサイトを、AIで補いながら改善（自主的な改善版）',
      img: 'assets/pf-v2-01.webp?v=20261214e',
      rows: [
        ['進め方', '自分の手で作ったサイトに、足りないところをAI（Claude Code）で補いました。', 'AIに改善案を出してもらい、私が選んで決めてから、実装を任せました。仕上がりは画面で確認し、気になる点は直してもらっています。'],
        ['使いやすさ', '不具合を直し、スマホで迷わないようにしました。', 'FAQの回答が途中で切れる、メニューが閉じないなどを修正。画像を軽くして、スマホはヘッダーと右端の2か所から予約できるようにしました。'],
        ['見せ方', '「解放」の世界観を、形と動きでもう少し伝えるようにしました。', '施術の流れは画面を固定して順に見せ、お悩みの一覧は丸い線と縦書きで組み直しています。']
      ],
      links: [
        { label: '新版を見る', href: 'works/unboundBeautySalon/v2/index.html' }
      ]
    },
    beforeLabel: 'BEFORE', beforeNote: 'サロンの雰囲気を全面に出したFV', afterLabel: 'AFTER', afterNote: 'Unbound（解放）をさらに意識したFVに変更' },

  { slug: 'food-subscription-lp', type: 'LP', status: '課題・トレース', featured: true, summary: 'お試し購入への遷移率向上', thumb: 'assets/pf-alt-03.webp', hero: 'assets/pf-hero-03.webp', before: 'assets/pf-b-03.webp', after: 'assets/pf-a-03.webp', goal: "お試し購入への遷移率向上", points: ["スマホファーストで設計し、スクロールだけで理解から申込まで完結させた","CTAのオレンジを全編で一貫させ、行動の起点を一目で分かるようにした","丸ゴシックと明るいベージュで、清潔感と親しみやすさを両立させた"], title: '食材定期便LP', url: 'works/sugutabe/', video: 'assets/sugutabe.mp4', pcFull: 'assets/sugutabe_pc-full.webp', spFull: 'assets/sugutabe_sp-full.webp', t1: 'LP', t2: '課題・トレース', t3: 'デザイン・コーディング',
    lede: 'ヒアリングシートを起点に、相反する2つの要素を両立させた広告用LP。',
    leadIssue: '広告運用のためのLP制作。リスティング広告から「お試し購入」への導線強化が目的だった。',
    subIssue: '架空クライアントを想定した課題だが、あらかじめヒアリングシートが用意されており、「自分がいいと思うサイト」ではなく「相手が必要としているものを紐解く」ことが求められる、より実務に近い制作条件だった。',
    leadGoal: '「ナチュラルで清潔感がある」と「リッチで信頼感がある」を両立させること。',
    subGoal: '無農薬・オーガニック、身体への良さ、産地直送の新鮮さを訴求しながら、スマホファースト・レスポンシブで設計した。',
    leadTarget: '子育て中のママ、家族の健康を気遣う30〜40代の女性。',
    subTarget: '「食にこだわる自分でありたい」「ていねいな暮らしへの憧れ」という心理に寄り添う必要があった。',
    leadDesign: '丸ゴシックの柔らかい字形で、世界観と親しみやすさを両立させた。',
    subDesign: 'フォントはZen Maru Gothicを採用。配色はFigma上で複数バージョンを比較検証し、初期の暗めのアースカラーから、視認性と親しみやすさを高めた明るいベージュ / クリーム系のトーンへ軌道修正した。CTAのオレンジは一貫させ、「ナチュラルな清潔感」と「行動を促す力強さ」を両立させている。',
    tools: 'Figma / VS Code',
    scope: 'ディレクション・デザイン・コーディング',
    subTools: 'ヒアリングシートをもとに、ディレクションからコーディングまでを一貫して担当。Figmaでは複数バージョンを並べて比較・検証した。',
    term: '約3週間（2026年7月1日〜25日）',
    subTerm: '設計・デザイン 7/1〜7/10、コーディング 7/10〜7/25',
    beforeLabel: 'BEFORE', beforeNote: '初期案。暗めのアースカラーで検証したバージョン', afterLabel: 'AFTER', afterNote: '視認性と親しみやすさを高めた最終配色' },

  { slug: 'quadrat-hp', type: 'Webサイト', status: 'QUADRAT', featured: true, summary: 'Instagramから来た人に、作品と作り手をもう一歩知ってもらう', thumb: 'assets/qhp-thumb.webp', hero: 'assets/qhp-devices.webp', before: 'assets/pf-hero-02.webp', after: 'assets/qhp-devices.webp', url: 'https://kayo39.jp/quadrat/', pcFull: 'assets/qhp_pc-full.webp?v=20261218', spFull: 'assets/qhp_sp-full.webp?v=20261218', title: 'QUADRAT HP', t1: 'Webサイト', t2: 'QUADRAT', t3: '情報設計・デザイン・コーディング',
    goal: 'Instagramから来た人に、作品と作り手をもう一歩知ってもらう',
    points: ['見た人に思ってほしい4つ（飾ってもいいかも／どこで売っている／誰が描いている／どう描いている）の順に、セクションを並べた', '白と黒で秩序をつくり、オレンジは「ズレ」の色にした。見てほしい所と、触れたときだけに出す', 'スマホで来る人に合わせて、端末ごとに「出さないもの」を決めた。動画は後から軽く読み込む'],
    lede: '2021年から続けているアートブランドの、名刺がわりのサイト。「日常に、そっと違和感を。」を、画面のルールと動きに置き換えました。職業訓練の卒業制作として発表しています。',
    leadIssue: 'Instagramの投稿1枚では、作品の向こう側まで伝えきれない。',
    subIssue: 'SNSはもう数年続けていて、HPを何のために作るのかでいちばん悩んだ。ギャラリーやポートフォリオとも、見せたいものが重なっていた。そこで、SNSは見つけてもらう入口、HPはもう一歩深く知ってもらう場所、と役割を分けた。サイトごとに、目的を1行で決めた。',
    leadGoal: '作品を売る場所ではなく、名刺がわりのサイトにする。',
    subGoal: '見終わった人に、Instagramに戻ってフォローし、続きを追いかけてもらう。販売や受注の導線は入れていない。',
    leadTarget: 'Instagramで作品を見て「いいな」と思い、プロフィールのリンクから来た人。',
    subTarget: '2人目は、アートは好きだけど家に飾ったことはない人。暮らしに置いた姿を具体的に見せて、「うちにも飾ってもいいかも」と思ってもらう。',
    leadDesign: '四角の秩序に、少しだけズレ。',
    subDesign: 'ふだんの画面は白と #262626 だけ。オレンジ #FF5F00 はズレの色として、見てほしい所と触れたときだけに出す。カーソルやボタン、目印も四角から作った。見出しは太いゴシックの詰め組みで、ポスターの文字のように大きさだけで強弱をつけた。ロゴが拡大して入口になり、輪のなかから制作動画が広がる。',
    tools: 'HTML / CSS / JavaScript（GSAP・ScrollTrigger）/ PHP / Claude Code',
    scope: '企画・デザイン・コーディング',
    subTools: 'Makingでは、noteの記事とYouTubeの動画をPHPで取り込み、自動で表示している。動画は後から読み込み、スマホには軽い動画を出す。公開後に重さを見直し、画像の二重読み込みをなくして、開いた直後の読み込みを約4分の1にした。PageSpeedはモバイル78点・PC100点（2026年12月18日）。',
    term: '2026年10月〜12月',
    subTerm: '構想・調査 10月下旬、デザイン・コーディング 10/28〜11/1、コンセプトの見直しと改修 11月、卒業制作として発表 12月、Aboutの別ページ化・Mini Posterの入れ替え表示・表示速度の改善 12月中旬',
    designPoints: [
      { h: '見た人に、思ってほしい4つ', t: '「飾ってもいいかも」「どこで売っている」「誰が描いている」「どう描いている」。この4つを先に決めて、最後はInstagramのフォローをゴールにした。', img: 'assets/qhp-slide-05.webp' },
      { h: '四角の秩序に、少しだけズレ', t: 'ブランドの考え方を、そのまま画面のルールにした。白と黒が秩序、オレンジがズレ。カーソルも目印も四角から作った。', img: 'assets/qhp-slide-07.webp' },
      { h: 'スクロールで、1枚ずつめくる', t: 'ポスターを1枚ずつめくって、暮らしに飾った姿を見せる。写真は、開くたびに年を1つ選んで、その年の12枚に入れ替わる。止まってほしい場所はカードにして、立ち止まって見る感覚をつくった。', img: 'assets/qhp-slide-08.webp' },
      { h: '作る前に、目的を1行で決める', t: 'いちばん難しかったのは、HPの立ち位置を決めること。サイトごとに目的を1行で決めたら、構成もデザインも決まった。', img: 'assets/qhp-slide-12.webp' }
    ],
    slides: { title: '卒業制作の発表スライド', note: '職業訓練の卒業制作として、2026年12月に発表したスライド（全14枚）です。', count: 14, src: 'assets/qhp-slide-{n}.webp' },
    history: [
      ['2026.12.17–18', 'Mini Posterの写真を入れ替え表示に。表示速度と動画も見直した', '部屋に飾った写真を、開くたびに年を1つ選んで12枚出す形にした。画像の二重読み込みをなくし、開いた直後の読み込みを約4分の1に。ヒーローの動画を、高画質の制作動画に差し替えた。呼び方の統一、四角いボタンへの変更も行った。PageSpeedはモバイル78点・PC100点。'],
      ['2026.12.16', 'Aboutを別ページにした', '描きはじめたきっかけ、作品に会える場所（取扱店）、展示の履歴を載せた。ヘッダーの並びを整え、ロゴを最初から表示するようにした。'],
      ['2026.12', '職業訓練の卒業制作として発表', ''],
      ['2026.11.18', 'コンセプトを決め直し、Makingを追加した', '「日常に、そっと違和感を。」を軸に言葉を整理した。noteとYouTubeの制作記録を自動で表示し、表示速度も改善した。'],
      ['2026.10.28–11.01', 'v2：名刺がわりの1枚サイトに作り直した', 'ロゴが拡大して入口になる、白黒のデザインシステムに変えた。'],
      ['2026.07', 'v1：最初の版', 'ギャラリーとHPを、1つのサイトにまとめていた。']
    ],
    beforeLabel: 'v1（2026年7月）', beforeNote: 'ギャラリーとHPを、1つのサイトにまとめていた最初の版', afterLabel: 'HP（v2）', afterNote: 'ロゴが拡大して入口になる、名刺がわりの1枚サイト' },

  { slug: 'dental-clinic', type: 'Webサイト', status: '課題・トレース', featured: true, summary: '来院への心理的ハードルを下げる', thumb: 'assets/pf-alt-04.webp', hero: 'assets/pf-hero-04.webp', before: 'assets/pf-b-04.webp', after: 'assets/pf-a-04.webp', goal: "来院への心理的ハードルを下げる", points: ["治療目的と美容目的で入口を分け、それぞれの不安に先に答える構成にした","費用と施術内容を早い段階に置き、検索時の不安を残さないようにした","オフホワイトとベージュ・ゴールドで、医療機関特有の冷たさを緩和した"], title: '歯科医院Webサイト', pcFull: 'assets/dentalPcFull.webp', t1: 'Webサイト', t2: '課題・トレース', t3: 'リサーチ・情報設計・デザイン',
    lede: '来院をためらうユーザーの心理的ハードルを下げる。競合分析から情報設計、デザインまでを担当しました。',
    leadIssue: '審美歯科に興味はあるが、敷居の高さを感じて来院をためらうユーザーの心理的ハードルを下げること。',
    subIssue: '一般歯科・審美歯科を併設する総合歯科医院のWebサイトを想定。情報が多くなりがちでユーザーが迷子になる点、CV導線が弱く閲覧だけで離脱してしまう点の2つが具体的な課題だった。',
    leadGoal: '治療目的と美容目的、双方のユーザーが安心して来院できるサイトにすること。',
    subGoal: '「憧れ」から「納得」へのスムーズな視線誘導と、ストレスのない予約体験（スケジュール・空き状況がその場でわかる配置）を設計した。',
    leadTarget: '30代〜50代の男女。',
    subTarget: 'ペルソナは「40歳・会社員女性。定期受診はしていないが歯の黄ばみ・口臭が気になり始め、ホワイトニング等で検索するが費用や施術内容への不安を抱えている」人物。',
    leadDesign: '温かみのあるオフホワイトで、医療機関特有の冷たさを緩和した。',
    subDesign: 'ベースは真っ白ではなく、わずかに黄み・赤みを含んだオフホワイトを採用。メイン・アクセントカラーは彩度を抑えたベージュ・ゴールド・ブラウントーンで、高級感と信頼感を表現した。フォントは当初検討した明朝体からゴシック体へ変更し、「高級感」と「親しみやすさ」の両立を狙った。セクション間に広い余白を確保し、数字のあしらいでリズムを構築している。',
    tools: 'Figma / Illustrator（ロゴ制作）',
    scope: 'リサーチ・情報設計・デザイン・ロゴ制作',
    subTools: 'リサーチからUI設計、デザインまでを担当（コーディングなし）。競合の歯科医院サイトを分析し、情報設計からワイヤーフレーム、ビジュアルデザインまで一貫して制作した。',
    term: '約10日間（2026年5月3日〜13日）',
    subTerm: '調査 5/3〜5/4、設計 5/5〜5/8、デザイン 5/9〜5/12',
    beforeLabel: 'BEFORE', beforeNote: '明朝体で検討していた初期案', afterLabel: 'AFTER', afterNote: 'ゴシック体に変更し、余白と数字のあしらいを整えた最終案。CVR向上を狙ったヘッダーメニューに変更' },

  { slug: 'tessera-lp', type: 'LP', status: '架空', featured: false, summary: '資料請求につなげること', thumb: 'assets/tessera-lp-thumb.webp', hero: 'assets/tessera-lp-hero.webp', before: 'assets/tessera-lp-before.webp', after: 'assets/tessera-lp-after.webp', url: 'works/tessera-lp/', pcFull: 'assets/tessera-lp_pc-full.webp', spFull: 'assets/tessera-lp_sp-full.webp', title: 'Tessera サービスLP', t1: 'LP', t2: '架空', t3: '情報設計・デザイン・コーディング',
    notice: 'Tesseraは架空のSaaS企業です。ポートフォリオ用の自主制作として、サービス紹介LPを設計しました。写真はAI（Gemini）で生成、ロゴはAI（Claude）がFigmaで作成したものを使用しています。',
    goal: '資料請求につなげること',
    points: ['「困りごと → 仕組み → 機能 → 導入の流れ」と、読み進めるだけでうなずける順番に並べた', '塗りのオレンジは、資料請求のボタンだけ。どこにいても、押す場所がそっと伝わるようにした', '「入力 8分 → 0分」を大きな数字で見せて、価値が一瞬で届くようにした'],
    lede: '通話が終わったとき、SFAの入力も終わっている。電話の向こうの人と話す時間を、そっと取り戻すためのLP。',
    leadIssue: '架電のたびに、メモとSFAの入力が待っている。話す時間と、入力する時間が、同じくらいになってしまう。',
    subIssue: 'インサイドセールスは、1日に何件も電話をかける。成果に直結しない入力に時間が流れていくと、会話が浅くなり、SFAのデータの質もばらついてしまう。この「あるある」にうなずいてもらうところから始めた。',
    leadGoal: '見終わった人に、資料を請求してもらう。',
    subGoal: '困りごとへの共感、解決の仕組み、機能、導入の流れ、よくある質問。不安を1つずつほどいて、最後にフォームへたどり着ける順番にした。',
    leadTarget: 'インサイドセールスのマネージャーと、担当者。',
    subTarget: '自分もインサイドセールスとして、架電とSFA入力を毎日していた。「通話のあとの入力が重い」という現場の実感を、課題の出発点にした。',
    leadDesign: 'ネイビーとオレンジ。製品の画面を主役に、静かに「サービスを紹介する」トーンにした。',
    subDesign: '色と文字の基準はデザイントークンにまとめ（ネイビー #1B2A4A、オレンジ #F08A24、和文 Zen Kaku Gothic New、英数字 Jost）、HTML/CSSで実装した。画像は軽くして、動きは「動きを減らす」設定の人には出さない。',
    tools: 'HTML / CSS / JavaScript（静的サイト）/ Claude Code',
    scope: '情報設計・デザイン・コーディング・公開',
    subTools: '担当範囲は、情報設計・デザイン・コーディング・サーバーへの公開。',
    term: '2026年10月〜11月',
    subTerm: '素材・トークン作成 10月、コーディング・公開 11月',
    beforeLabel: '課題の整理', beforeNote: '「話す時間と入力する時間がほぼ同じ」という現状を図にした', afterLabel: 'ファーストビュー', afterNote: '一言と製品の画面。押してほしいボタンは1つだけ' },

  { slug: 'tessera-recruit', type: 'Webサイト', status: '架空', featured: true, summary: '見終わった人に、応募してもらうこと', thumb: 'assets/pf-alt-ts.webp', hero: 'assets/pf-hero-ts.webp', before: 'assets/pf-b-ts.webp', after: 'assets/pf-a-ts.webp', url: 'https://kayo39.jp/tessera/', title: 'Tessera 採用サイト', t1: 'Webサイト', t2: '架空', t3: '情報設計・デザイン・コーディング',
    notice: 'Tesseraは架空のSaaS企業です。ポートフォリオ用の自主制作として、採用サイトを設計しました。写真はAI（Gemini）で生成、ロゴはAI（Claude）がFigmaで作成したものを使用しています。',
    pcFull: 'assets/tessera-top-full-pc.png', spFull: 'assets/tessera-top-full-sp.png',
    goal: '見終わった人に、応募してもらうこと',
    points: ['塗りのオレンジは応募につながるボタンだけ。1画面で、いちばん押してほしい場所がわかる', 'トップ → 職種カード → 職種詳細 → エントリー。どのページからでも2クリック以内で応募へ', 'ページを増やしても崩れない作り。スクロールの動きも数字のカウントアップも、設定なしで効く'],
    lede: '入力の時間を、会話の時間に。見終わったあと、応募したくなる順番を設計した採用サイト。',
    leadIssue: '同じ会社でも、「売るサイト」と「採るサイト」では目的が違う。',
    subIssue: '架空企業Tesseraのサービスは、別のLPで紹介している。LPはサービスを売るためのもの、採用サイトは人を採るためのもの。同じ会社の素材を使いながら、目的に合わせて設計を変えた。',
    leadGoal: 'サイトを見終わった人に、応募してもらう。',
    subGoal: 'その途中で「どんな製品の会社なんだろう」と興味を持ってもらうこと。製品の紹介は、応募の気持ちを後押しする位置に置いた。',
    leadTarget: '転職を考えていて、会社のことを順番に知りたい人。',
    subTarget: 'いま自分も転職活動をしていて、「まず会社を知る → 何を売っているか → どんな環境で働けるか → どの職種が空いているか」の順で読める企業サイトがわかりやすかった。その順番を参考にした。企業ページにあるとすごく参考になる「数字で見る」も入れている。',
    leadDesign: 'ネイビーとオレンジに、やわらかい余白。表と3カラムが続く単調さを、CSSでほぐした。',
    subDesign: '既存のテーマだけでは欲しいデザインにならなかった。柔らかい雰囲気にしたかったが、表や3つ並びのカラムが続いて見ていて楽しくない箇所があったので、子テーマにCSSを入れて作り込んだ。ローディングは、ロゴと同じ5枚のタイルがめくれて「T」になる演出。FVの写真はCSSだけでフェードさせ、「動きを減らす」設定の人には動かさない。',
    tools: 'WordPress（Lightning 子テーマ）/ HTML・CSS / JavaScript / Contact Form 7 / Claude Code',
    scope: '情報設計・デザイン・コーディング・公開',
    subTools: '担当範囲は、情報設計・デザイン・コーディング・サーバーへの公開。',
    term: '3日',
    subTerm: '全10ページ（トップ、会社概要、働く環境、募集職種、職種詳細3、選考フロー、エントリー、プライバシーポリシー）',
    designPoints: [
      { h: 'ボタンの使い分け', t: '塗り（オレンジ）は応募につながるものだけ。それ以外は輪郭だけにして、1画面でどれを一番押してほしいかがわかるようにした。', img: 'assets/tessera-position.png' },
      { h: '応募までの導線', t: 'トップ → 職種カード → 職種の詳細 → エントリー。どこからでも2クリック以内。全ページのフッターの上に、応募の帯を置いた。', img: 'assets/tessera-jobs.png' },
      { h: 'トップは各ページの「予告編」', t: '1セクションを「見出し1つ＋一言＋中身1組＋リンク1つ」にそろえた。気になったところから、詳しいページへ進める。', img: 'assets/tessera-top-full-pc.png' },
      { h: '選考フローをタイムラインに', t: '選考は緊張や考えることが多くなりがち。一つ一つクリアしていくゲームのような感覚で楽しんでほしくて、ステップを順に並べた。', img: 'assets/tessera-flow-timeline.png' }
    ],
    beforeLabel: 'サービスLP', beforeNote: '同じ会社のサービスLP。製品の画面を主役に「サービスを売る」', afterLabel: '採用サイト', afterNote: '働く人の写真を主役に「人を採る」。塗りのボタンは応募だけ' },

  { slug: 'school-lp', type: 'LP', status: '課題・トレース', featured: false, summary: 'CV前の離脱要因の軽減', thumb: 'assets/pf-alt-05.webp', hero: 'assets/pf-hero-05.webp', before: 'assets/pf-b-05.webp', after: 'assets/pf-a-05.webp', goal: "CV前の離脱要因の軽減", points: ["情報の順番は変えず、配色だけを落ち着いたトーンに再構築した","セクションの区切りを色から薄いラインに変え、スクロールを止めない設計にした","CTAに最も強いコントラストを与え、視線を行動へ集中させた"], title: '動画学習スクールLP', pcFull: 'assets/dougPcFull.webp', t1: 'LP', t2: '課題・トレース', t3: 'リサーチ・情報設計・デザイン',
    lede: '既存LPのトーンを再構築した課題。CV前の心理的ハードルを、配色と区切り方の設計で軽減しました。',
    leadIssue: '元のLPのポップな配色が、高単価スクールを検討する層には「軽さ」として伝わってしまう。',
    subIssue: '既存の動画学習スクールLPをお題にした、課題としてのトーン再構築。親しみやすさの反面、信頼性の低さがCV前の心理的ハードルになっている可能性があった。参考にした2つのコーポレートサイトは、グリッドによる統一感とベースカラー・メインカラーの調和、適度な余白で疲れにくいレイアウトが情報を段階的に理解させていた点が「良かった構造」として参考になった。',
    leadGoal: '落ち着いた配色で「信頼性」「継続できそう」という心理的安心感を担保すること。',
    subGoal: '情報の順番自体は元のサイトから変えず、カラーでセクションを区切るのではなく薄いラインで区切ることでスクロールしやすくし、CTAには最も強いコントラストを持たせて視線誘導を強化した。',
    leadTarget: '本業を持ちながらスキルで収入を増やしたい、時間効率を重視する20代後半〜30代の層。',
    subTarget: 'Webそのものへの興味が薄いユーザーは離脱しやすいという仮説のもと、スクロールのみで「理解→納得→行動」まで完結する構成を意識した。',
    leadDesign: '淡いベージュと黒に近いベースカラーで、ポップすぎず暗すぎない中間の印象に着地させた。',
    subDesign: '参考サイトのトーン&マナーを採用し、大事な情報は濃い色と白文字で表現。フォントはNoto Sans JPを採用した。可読性が高く長文でもストレスなく読めるため情報量の多いLPに適しており、信頼性と親しみやすさのバランスが取れていて初心者層にも受け入れられやすいと判断した。',
    tools: 'Figma',
    scope: 'リサーチ・ワイヤーフレーム・UIデザイン',
    subTools: 'リサーチ〜ワイヤーフレーム〜UIデザインまでを担当。既存2サイトのセクション構成と元のLPのトンマナを掛け合わせてワイヤーフレームを作成し、Before/Afterで変更点を比較検証した。',
    term: '約10日間（2026年4月3日〜13日）',
    subTerm: '調査・分析からワイヤーフレーム、UIデザインの完成まで一気通貫して制作。',
    beforeLabel: 'BEFORE', beforeNote: '', afterLabel: 'AFTER', afterNote: '落ち着いた配色に再構築し、CTAのコントラストを強化' },

  { slug: 'the-sauna', type: 'バナー', status: '課題・トレース', featured: false, summary: 'HPへの遷移率（クリック率）向上', thumb: 'assets/pf-alt-06.webp', hero: 'assets/pf-hero-06.webp', before: 'assets/pf-b-06.webp', after: 'assets/pf-a-06.webp', goal: "HPへの遷移率（クリック率）向上", points: ["「国内で本格フィンランドサウナ」という価値を一行で言い切った","夜空とサウナ小屋の写真を主役にし、非日常感を写真で伝えた","説明的なテキストを削り、ボタンの視認性と余白を4段階で磨き込んだ"], title: 'The Sauna', hideFull: true, t1: 'バナー', t2: '課題・トレース', t3: 'リサーチ・情報設計・デザイン',
    lede: '遷移率の向上を狙った訴求バナー。ボツ案を重ねながら、4段階で情報の強弱を磨き込みました。',
    leadIssue: '体験価値があるのに、その魅力がファーストビューで伝わりきっていない。',
    subIssue: '「国内（長野）でリアルなフィンランドサウナを体験できる」という価値と、都内からのアクセスの良さが伝わっていないという課題を設定。ゲストハウスLAMP併設のフィンランド式サウナへの遷移バナー改善に取り組んだ。',
    leadGoal: '期待値を最大化して、HPへの遷移率（クリック率）を向上させること。',
    subGoal: '「フィンランドサウナに興味はあるが海外は敷居が高い」「国内で仲間と特別感のある週末を過ごせる場所はないか」というインサイトに応える情報設計を狙った。',
    leadTarget: '旅・サウナ好きの20代〜30代男女。',
    subTarget: 'いつもの遊び仲間と、流行りの本格フィンランドサウナで非日常の思い出を共有したい層。',
    leadDesign: '夜空とサウナ小屋の写真で、非日常感とわかりやすさを両立させた。',
    subDesign: 'フォントは「フィンランドサウナ」にRocknRoll One、補足情報にNoto Serif JPを使い分けた。4段階の試行錯誤を経て完成。①イラスト+コピー案は情報不足と判断 ②写真にフォーカスし行間を調整 ③情報の優先度を再整理しボタンの視認性を強化 ④説明的テキストを削除し、余白とレイアウトを数ピクセル単位で微調整して着地した。',
    tools: 'Figma / Illustrator / Photoshop',
    subTools: 'リサーチから情報設計、ビジュアルデザインまでを担当。Figmaでのカーニングの限界を感じ、Illustrator・Photoshopとの使い分けの必要性も実感した。',
    term: '約10日間',
    subTerm: 'ラフ案から完成まで、ボツ案を重ねながら4段階で情報の強弱を磨き込んだ。',
    beforeLabel: 'BEFORE', beforeNote: '①イラスト＋コピー案。情報不足と判断したボツ案', afterLabel: 'AFTER', afterNote: '④説明的テキストを削り、余白を詰めた最終案' },

  { slug: 'quadrat-gallery', type: 'Webサイト', status: 'QUADRAT', featured: false, summary: 'アートブランドそのものの表現', thumb: 'assets/pf-alt-02.webp', hero: 'assets/pf-hero-02.webp', before: 'assets/pf-b-02.webp', after: 'assets/pf-a-02.webp', goal: "アートブランドそのものの表現", points: ["作品が主役になるよう余白を最優先し、装飾を削って整然としたグリッドに寄せた","額縁ごと作品を並べ、クリックで全画面表示に切り替える鑑賞体験をつくった","カラーパレットを3回組み替え、硬質さと温かみの中間に着地させた"], title: 'QUADRAT art gallery', url: 'works/quadrat-v1/',
    update: {
      date: '2026年10月〜',
      title: 'HPを独立させて、ギャラリー・ポートフォリオと役割を分けた',
      rows: [
        ['その後', 'QUADRATのサイトを、HP・ギャラリー・ポートフォリオの3つに分けた。', 'HPの作り直しは、作品「QUADRAT HP」にまとめています。']
      ],
      links: [
        { label: 'QUADRAT HP の作品ページ', href: 'work.html?w=quadrat-hp' },
        { label: 'Gallery（v2）', href: '../gallery/' }
      ]
    },
    video: 'assets/quadrat.mp4', pcFull: 'assets/quadrat_full.webp', t1: 'ギャラリーサイト', t2: 'QUADRAT', t3: 'デザイン・コーディング',
    lede: '自身のアートブランドのギャラリーサイト。ムードボードから実装まで、設計の全工程を1人で担当しました。',
    leadIssue: '4ヶ月の学習成果を、オリジナル制作を通じて実践検証したいと考えた。',
    subIssue: '感覚的なアート表現を、デザインという視点で論理的に整理し、他者に伝えられる形に変換したいという個人的な転換点でもあった。ワイヤーフレームより先にムードボード作りから着手し、言葉にしきれなかった視覚的方向性を可視化してから構造に落とし込んだ。',
    leadGoal: '設計から実装までを一気通貫で行い、ブランド表現そのものとしてサイトを完成させること。',
    subGoal: 'HOME / ART WORK / ABOUT / PROFILE / NEWS / CONTACT というシンプルな骨組みのもと、主役であるアート作品の存在感が一番引き立つ空間設計を最優先した。',
    leadTarget: 'ものづくりやデザインに向き合う人。',
    subTarget: '完成形だけでなく、思考プロセスや試行錯誤そのものを共有し、ヒントや共感を届けたいと設定した。',
    leadDesign: 'ミニマリズム × バウハウスの機能美 × ワンラインアートの思想。',
    subDesign: '過剰な装飾を排した整然としたグリッド感と、作品と文字が「呼吸する」余白設計を意識した。当初は硬質でスタイリッシュな方向を目指していたが、CSS・アニメーションの試行錯誤の中で温かみや遊び心が加わり、想定よりやわらかい着地に。カラーパレットも3回ほど試行してようやく現在の配色に到達した。',
    tools: 'Figma / Claude Code',
    scope: 'ディレクション・情報設計・デザイン・実装',
    subTools: 'ディレクション・情報設計・ビジュアルデザイン・フロントエンド実装のすべてを1人で担当。AIを壁打ち相手にしながら、レンズ風メニューアニメーションや紙芝居風のABOUTセクションなど、それまで習得した範囲を超えたCSS / jQueryにも挑戦した。',
    term: '約1週間（2026年7月26日〜8月3日）',
    subTerm: '構想は7月頭から。ムードボード制作、情報設計、ビジュアルデザイン、実装まで一貫して1人で完走した。',
    beforeLabel: 'BEFORE', beforeNote: 'ミニマルを意識した初期のカラーパレット案', afterLabel: 'AFTER', afterNote: 'レンズ風メニューと余白設計に着地した最終形' },

  { slug: 'yoru-denki', type: 'バナー', status: '架空', featured: false, summary: '電気料金の見直しを促す訴求バナー', thumb: 'assets/bn-yoru-denki-t.webp', hero: 'assets/bn-yoru-denki.webp', heroContain: true,
    title: '夜の電気代 バナー', t1: 'バナー', t2: '架空', t3: 'デザイン', notice: '※架空の課題として制作したバナーです。コピー内の数値・条件は実在しません。',
    goal: '夜の電気代の見直しを促す、SNS向けの告知（1:1）',
    points: ['先に電力会社3社のバナーとファーストビューを見て、色・文言・オファーの出し方を一言ずつメモした', '稲妻のモチーフは使わず、「夜の電気代」を黄色と白の大きな文字にして、視線を引きつけた', '「夜更かししがちなあなたへ」を円弧に並べ、画面にリズムをつけた', '「最大4,000円お得！」の数字を大きく置き、光の粒で飾って、オファーを目立たせた'],
    lede: '架空の電力会社「夜でんきプラン」のSNS告知バナー。黒背景と光の線で、夜の静けさと先進性を出しながら、大きな文字で伝わる構造をつくる練習として制作しました。',
    leadDesign: '黒背景に光の線。稲妻に頼らず、大きな文字で見せた。',
    subDesign: '先に電力会社3社のバナーを見て、色・文言・オファーの出し方をメモした（深紺×ネオンブルーで具体的な節約額を出す／黒×ダークパープルで生活の変化を提案する／黒×高彩度の光のラインで切り替えの手軽さを強調する）。そのうえで、夜景とピンク・ブルーの光で「夜でんき」の世界観をそろえ、キャッチは黄色と白の大きな文字で見せた。次に直すなら、黄色い文字に薄い影を足す、円弧の文字をスマホの縮小でも読める太さにする、オファーの枠を光の粒になじませる。',
    tools: 'Figma / Illustrator',
    subTools: '構成はFigma、光の弧はIllustratorでつくった。',
    term: '2026年10月26日',
    subTerm: 'SNS向けの正方形（1:1）のバナー練習として制作。' },

  { slug: 'zairou-promo', type: 'POP', types: ['POP', 'バナー'], status: 'QUADRAT', featured: false, summary: '在廊（11/20〜22）を知らせる、A4のPOP4案と、ストーリーズ・スマホ壁紙用のバナー', thumb: 'assets/bn-zairou-pop-a-t.webp',
    title: '在廊 告知（POP・バナー）', t1: 'POP', t2: 'QUADRAT', t3: 'デザイン',
    gallery: [
      { src: 'assets/bn-zairou-pop-a.webp', tag: 'POP', title: 'Ver.A', note: '「在廊」の2文字を主役にした案' },
      { src: 'assets/bn-zairou-pop-b.webp', tag: 'POP', title: 'Ver.B', note: '写真を大きく見せ、日付を主役にした案' },
      { src: 'assets/bn-zairou-pop-c.webp', tag: 'POP', title: 'Ver.C', note: '顔のイラストと写真を半分ずつ重ねた案（ずらし）' },
      { src: 'assets/bn-zairou-pop-d.webp', tag: 'POP', title: 'Ver.D', note: '顔のイラストと写真を半分ずつ合わせた案' },
      { src: 'assets/bn-zairou-story.webp', tag: 'ストーリーズ', title: '在廊中', note: '在廊中であることを知らせる、ストーリーズ用の縦型バナー' },
      { src: 'assets/bn-zairou-calendar.webp', tag: 'ストーリーズ', title: 'カレンダー', note: '在廊日をカレンダーで知らせる、ストーリーズ用の縦型バナー' }
    ] },

  { slug: 'quadrat-graphic', type: 'Graphic', status: 'QUADRAT', featured: false, summary: 'ロゴ・名刺・ステッカーまで、ブランドのグラフィックを一貫して制作', thumb: 'assets/gw-1.png', href: 'graphic.html',
    title: 'QUADRAT — Graphic Works', t1: 'Graphic', t2: 'QUADRAT', t3: 'デザイン' }
];

// 旧URL（?w=01〜07）→ slug。すでに共有されたリンクを切らないための対応表
const LEGACY_IDS = {
  '01': 'unbound-beauty-salon', '02': 'tessera-recruit', '03': 'quadrat-gallery', '04': 'food-subscription-lp',
  '05': 'dental-clinic', '06': 'school-lp', '07': 'the-sauna',
  'zairou-pop-a': 'zairou-promo', 'zairou-pop-b': 'zairou-promo', 'zairou-pop-c': 'zairou-promo', 'zairou-pop-d': 'zairou-promo', 'zairou-story': 'zairou-promo', 'zairou-calendar': 'zairou-promo'
};

// 一覧表示用（WORKS から自動で作る）
const WORK_LIST = WORKS.map(function (w) {
  return { slug: w.slug, title: w.title, type: w.type, status: w.status, featured: w.featured, summary: w.summary, thumb: w.thumb, href: w.href, types: w.types, tools: w.tools, scope: w.scope };
});

const SNAPS = [
  { i: 0, n: '01', img: 'assets/pf-snap-1.webp', title: 'QUADRAT作品', body: 'MiniPoster。人の手で量産されるポストカードアート' },
  { i: 1, n: '02', img: 'assets/pf-snap-2.webp', title: 'スイスのクール', body: 'スイス最古の町。一度は乗ってみたかった赤いベルニナ急行で。' },
  { i: 2, n: '03', img: 'assets/pf-snap-3.webp', title: 'なんかさんのウォールアート', body: '友人のお店に飾るアートを作りました' },
  { i: 3, n: '04', img: 'assets/pf-snap-4.webp', title: '2年間お世話になったカナダの日常', body: '最高の2年間をありがとう' },
  { i: 4, n: '05', img: 'assets/pf-snap-5.webp', title: 'ドイツのビールとウインナー', body: '' },
  { i: 5, n: '06', img: 'assets/pf-snap-6.webp', title: 'Galleria Vittorio Emanuele II', body: 'ユーロトリップで訪れたお気に入りの場所の一つ' }
];
