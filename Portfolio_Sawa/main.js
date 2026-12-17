const portfolioData = {
  profile: {
    name: "澤 優仁",
    email: "hitosazimake@gmail.com", 
    socialLinks: [
      { name: "X (旧Twitter)", short: "X", sub: "活動記録", url: "https://x.com/hitosazimake" },
      { name: "BlueSky", short: "B", sub: "活動記録", url: "https://bsky.app/profile/hitosazimake.bsky.social" },
      { name: "YouTube", short: "▶", sub: "ゲーム動画", url: "https://www.youtube.com/@Hitosazimake" },
      { name: "GitHub", short: "GH", sub: "ソースコード", url: "https://github.com/yujin38-sawa" },
      { name: "UnityRoom", short: "UR", sub: "公開したゲーム", url: "https://unityroom.com/users/hitosazimake" }
    ]
  },

  // スキルカード
  skills: [
    {
      category: "language", name: "C#", years: "2年", level: "学習・制作で使用",
      summary: "Unityでのゲーム開発に使用しています。",
      details: ["クラス・継承・インターフェースを使用した設計", "非同期処理の実装", "イベントを使用した処理", "ゲームの状態管理"]
    },
    {
      category: "language", name: "Python", years: "6ヶ月", level: "基礎学習",
      summary: "基本文法や簡単な処理の作成に使用しています。",
      details: ["変数・条件分岐・繰り返し", "関数やリストを使った基本的な処理", "Turtleを使用した描画"]
    },
    {
      category: "language", name: "HTML", years: "6ヶ月", level: "学習・制作で使用",
      summary: "Webページの大まかな作成に使用しています。",
      details: ["HTMLタグの理解", "画像・動画・リンクの埋め込み", "CSS・JavaScriptとの連携"]
    },
    {
      category: "language", name: "CSS", years: "3ヶ月", level: "学習・制作で使用",
      summary: "Webページの見た目の調整に使用しています。",
      details: ["文字・図形サイズの変更", "マウスを置かれたときのカーソルの変化"]
    },
    {
      category: "language", name: "JavaScript", years: "3ヶ月", level: "基礎学習",
      summary: "Webページ内での動的な処理などに使用しています。",
      details: ["イベント処理", "クラス・メソッドを使用した処理"]
    },
    {
      category: "tool", name: "Unity", years: "2年", level: "学習・制作で使用",
      summary: "2D・3Dゲームの制作に使用しています。",
      details: ["シーン遷移・ゲーム状態管理", "Input Systemを使った入力処理", "ScriptableObjectを使用した値の設定", "オブジェクトプールの利用"]
    },
    {
      category: "tool", name: "Unreal Engine", years: "6ヶ月", level: "基礎学習",
      summary: "3Dゲーム制作に使用しています。",
      details: ["エディタの基本操作", "Blueprintを使ったプログラミング", "C++を使ったオブジェクトの設定"]
    },
    {
      category: "tool", name: "GitHub", years: "6ヶ月", level: "学習・制作で使用",
      summary: "制作物のバージョン管理や共有に使用しています。",
      details: ["commit・push・pull", "branchを使った作業", "チーム開発での変更共有"]
    },
    {
      category: "tool", name: "Blender", years: "1年", level: "学習・制作で使用",
      summary: "ゲームで使用する3Dモデルの制作に使用しています。",
      details: ["基本的なモデリング", "マテリアル・テクスチャ設定", "FBX形式での書き出し"]
    },
    {
      category: "tool", name: "Canva", years: "9ヶ月", level: "学習・制作で使用",
      summary: "UI画像制作や動画編集などに使用しています。",
      details: ["UI画像の制作", "プレゼンテーションの作成", "動画にアニメーション・エフェクトの追加"]
    }
  ],

  games: [
    {
      id: "gnosis-world",
      title: "Gnosis World",
      featured: true,
      image: "images/GnosisWorld_Title.png",
      gallery: ["images/GnosisWorld_Title.png","images/GnosisWorld_Grass.png","images/GnosisWorld_Slime.png", "images/GnosisWorld_CaveBoss.png"],
      genres: ["RPG", "クイズ", "3D"],
      period: "2026/05/13~2026/11/01",
      members: "チーム制作（4人）",
      platform: "Windows / PC",
      engine: "Unity",
      description: "ゲームクリエイター甲子園2026応募作品。\nいまから数千年後、人間よりも知恵のつけた魔王の台頭により多くの魔物が知恵をつけ、人間が前よりもひどい扱いを受けるようになった世界で、知識武装して立ち向かう、3DクイズRPG。敵とのレベル差によって問題の難易度が変わるため、小さい子でもやりこめば必ずクリアできる!",
      role: ["プロローグ・エピローグ以外のプログラム","合わせ作業"],
      highlights: "問題内容をCSV形式で管理。敵のレベル差によって問題の難易度を変更した後、敵の難易度とジャンルに合った問題を使用するようにしました。また、ゲームのデータをJSON形式で保存し、続きから遊べる機能を実装しました。",
      youtubeUrl: "https://youtu.be/73BEuK680pY", 
      playUrl: "https://gameparade.creators-guild.com/works/work-20261015-004/" 
    },
    {
      id: "magnet-puzzle",
      title: "MAGNET PUZZLE",
      featured: false,
      image: "images/Magnet_Title.png",
      gallery: ["images/Magnet_Title.png"],
      genres: ["パズル", "3D"],
      period: "2026/11/26〜現在制作中",
      members: "個人制作",
      platform: "Windows / PC",
      engine: "Unity",
      description: "磁石の力を利用して盤面上の敵を動かし、敵を倒すパズルゲーム。最初に敵が次に動く方向を決め、その次にプレイヤーが敵の動く方向を見て磁石を置く場所を決める。磁石のおいた総数とかかったターン数が少ないほど高スコアになる!",
      role: ["全プログラム(AIによる修正あり)", "3Dモデルの制作", "画像の選定(フリー素材、AI生成物を使用)"],
      highlights: "磁石を置いた順番から動かすように設定しました。また、磁石にオブジェクトプールを実装し、軽量化を図りました。",
      youtubeUrl: "",
      playUrl: ""
    },
    {
      id: "baby-runaway",
      title: "赤ちゃんの家出",
      featured: false,
      image: "images/BabyRunaway_Title.png",
      gallery: ["images/BabyRunaway_Game.png","images/BabyRunaway_GameEnd.png"],
      genres: ["ステルス", "アクション","3D"],
      period: "2026/09/23~2026/09/26",
      members: "チーム制作（4人）",
      platform: "Windows / PC",
      engine: "Unity",
      description: "第一回北海道ハイテクデジタルハッカソン最優秀賞受賞作品。\n赤ちゃんが「ハイハイ」しながら路上を「徘」徊するパトカーに見つからないように家から離れるゲーム。一定時間経つと、赤ちゃんが家にいないことに気づいた母親が赤ちゃんの数倍のスピードで後ろから追ってくるため、いかに早く・見つからないように進めるかがカギになる。家から離れた距離によってランク付けされるため、最高ランクを目指して頑張ろう!",
      role: ["アニメーションのある3Dモデルの制作","アニメーションの作成"],
      highlights: "今回プログラムは担当していないため、3Dモデルの話にはなってしまいますが、できる限りポリゴン数を減らし、ゲームを軽くすることを心掛けました。",
      youtubeUrl: "https://youtu.be/gMBG55cjflw",
      playUrl: "https://play.unity.com/en/games/6769014c-79c5-4b29-bb43-db3e250f9824/webgl-builds"
    },
    {
      id: "sassiro",
      title: "察　し　ろ",
      featured: false,
      image: "images/Sassiro_Title.png",
      gallery: ["images/Sassiro_Title.png","images/Sassiro_Game.png"],
      genres: ["アクション","3D"],
      period: "2026/07/26~2026/08/02",
      members: "チーム制作(3人)",
      platform: "Windows / PC",
      engine: "Unity",
      description: "1週間ゲームジャム(お題:しろ)制作ゲーム。\nこのゲームには操作説明やクリア条件がどこにも書いていない。基本的なゲームの操作を行ったり、いろいろ試してみたり...とにかく察しろ。",
      role: ["タイトル画面、クリア画面、ゲームオーバー画面の画像作成","オブジェクトの動作プログラム","合わせ作業"],
      highlights: "察することができそうなオブジェクトを置いていき、察しやすい振る舞いになるようにしました。",
      youtubeUrl: "",
      playUrl: "https://unityroom.com/games/sassiro"
    },
    {
      id: "urabouei",
      title: "岸浦防衛前線",
      featured: false,
      image: "images/Urabouei_Title.png",
      gallery: ["images/Urabouei_Game.png","images/Urabouei_Battle.png"],
      genres: ["ステルス", "アクション","3D"],
      period: "2026/03/15~2026/03/22",
      members: "個人制作",
      platform: "Windows / PC",
      engine: "Unity",
      description: "1週間ゲームジャム(お題:うら)制作ゲーム。\n巨大な海賊船が浦に攻めてきた!砂浜に落ちてあるアイテムを拾い、防衛設備を強化し、巨大な海賊船を撃破しよう！",
      role: ["全プログラム(AIによる修正あり)","アイテム画像・サウンドの選定(フリー素材を使用)"],
      highlights: "アイテムを消費して強化するシステムを実装し、必要なアイテムが足りないときは強化できないようにしました。また、ゲームの状態によってカメラの位置や写す範囲を制御するようにしました。",
      youtubeUrl: "https://youtu.be/PRWEs7edT1c",
      playUrl: "https://unityroom.com/games/urabouei"
    },
    {
      id: "experiment-wars",
      title: "ExperimentWars",
      featured: false,
      image: "images/ExperimentWars_Title.png",
      gallery: ["images/ExperimentWars_Select.png","images/ExperimentWars_Game.png"],
      genres: ["格闘", "アクション","3D"],
      period: "2025/11/11~2026/2/22",
      members: "チーム制作(4人)",
      platform: "Windows / PC",
      engine: "Unity",
      description: "科学に関するアイテムを投げあって戦う、1vs1の対戦ゲーム。アイテムにはレア度があり、低レアなアイテムほど多く出やすく、高レアなアイテムほど大ダメージを与えられる!アイテムをうまく駆使してバトルに勝利しよう!\n＊注意＊\nこのゲームはコントローラーが2つないと遊べません。",
      role: ["ローカルマルチの実装","ゲームの最終調整"],
      highlights: "1台のPCに複数のコントローラーがあれば対戦ができるシステムを実装しました。",
      youtubeUrl: "",
      playUrl: "https://play.unity.com/en/games/e8d60dc0-4722-49a4-9e04-2f73dd00f6e9/warslight"
    },
    {
      id: "horse-winter",
      title: "天高く馬肥ゆる冬",
      featured: false,
      image: "images/HorseWinter_Title.png",
      gallery: ["images/HorseWinter_Title.png","images/HorseWinter_Game.png"],
      genres: ["アクション","3D"],
      period: "2026/01/19~2026/02/20",
      members: "個人制作",
      platform: "Windows / PC",
      engine: "Unreal Engine",
      description: "初めてUnrealEngineで制作したゲーム。\n冬にまつわる食べ物を30個食べよう!食べ物を食べると体重が増え、下方向に移動しやすくなり、運動器具をとると上方向に移動しやすくなるため、体重管理がカギとなる。障害物に当たってしまうとゲームオーバーになってしまうので注意!",
      role: ["ブループリントを使用したプログラム","3Dモデルの制作","サウンド・一部UI素材の選定(フリー素材を使用)"],
      highlights: "食べ物をとると体重が増え、下方向に力がかかり、運動器具をとると体重が減り、上方向に力がかかるようにしました。",
      youtubeUrl: "https://youtu.be/2LvCa9KF3vk",
      playUrl: ""
    },
    {
      id: "shaking",
      title: "全日本缶ジュースぶん投げ選手権~シェイキング杯~",
      featured: false,
      image: "images/ShaKING_Title.png",
      gallery: ["images/ShaKING_Norma.png","images/ShaKING_Sky.png"],
      genres: ["カジュアル", "3D"],
      period: "2025/12/08〜2026/01/12",
      members: "個人制作",
      platform: "Windows / PC",
      engine: "Unity",
      description: "缶ジュースを振って遠くに飛ばす、第117回缶ジュースぶん投げ選手権。毎回異なる決められた条件を超えないように調整して缶ジュースを飛ばそう。缶ジュースを飛ばすための条件は毎回異なるため、ゲームの指示に従おう。決められた条件を超えてしまうとゲームオーバーになってしまうため、注意!",
      role: ["全プログラム(AIによる修正あり)", "キャラクター・背景のドット絵","ボタンUI画像の選定(AIに生成依頼)","サウンドの選定(フリー素材を使用)"],
      highlights: "ストーリーをテキストファイルから読み込み、一行ずつ表示させるようにしました。また、プレイ時に条件を毎回変えるようにしました。",
      youtubeUrl: "",
      playUrl: "https://unityroom.com/games/hitosazi_shaking"
    },
    {
      id: "mouhitotu",
      title: "毛皮突",
      featured: false,
      image: "images/Mouhitotu_Logo.png",
      gallery: ["images/Mouhitotu_Title.png","images/Mouhitotu_Game.png"],
      genres: ["シューティング","2D"],
      period: "2025/12/21~2025/12/28",
      members: "個人製作",
      platform: "Windows / PC、スマートフォン",
      engine: "Unity",
      description: "1週間ゲームジャム(お題:うら)制作ゲーム。\n原始時代にタイムスリップ!?「毛皮」のある動物を「突」いて狩るシューティングゲーム!毛のない動物を狩っても得点にならないので、毛のある動物をよく狙って狩ろう!たまに人間がやってくるが、人間を突いてしまうとゲームオーバー!人間に注意しながら毛のある動物をたくさん狩ろう!",
      role: ["全プログラム(AIによる添削あり)","ドット絵の制作"],
      highlights: "PCでもスマホでもプレイできるような設計にしました。",
      youtubeUrl: "",
      playUrl: "https://unityroom.com/games/hitosazi_mouhitotu"
    },
    {
      id: "jewelry-thief",
      title: "JewelryThief",
      featured: false,
      image: "images/JewelryThief_Title.jpg",
      gallery: ["images/JewelryThief_Title.jpg","images/JewelryThief_Game.png"],
      genres: ["ステルス", "アクション","3D"],
      period: "2025/11/23~2025/12/09",
      members: "個人制作",
      platform: "Windows / PC",
      engine: "Unity",
      description: "警備員にばれないようにジュエリーを盗むゲーム。中には偽物のジュエリーも混ざっているため、よく見て本物のジュエリーを盗むようにしよう!",
      role: ["全プログラム(AIによる修正あり)","3Dモデルの制作","サウンド、ステージ画像の選定(フリー素材を使用)"],
      highlights: "UnityのNavMeshを使用し、警備員をランダムに移動させ、プレイヤーが近づくと追いかけてくるようにしました。",
      youtubeUrl: "",
      playUrl: "https://unityroom.com/games/hitosazi_jewelry"
    },
    {
      id: "ikejigo",
      title: "いっけなーい地獄地獄~巨人JKの鬼畜通学路~",
      featured: false,
      image: "images/IkeJigo_Title.png",
      gallery: ["images/IkeJigo_Story.png","images/IkeJigo_Game.png"],
      genres: ["護衛", "アクション","2D"],
      period: "2025/10/15~2025/11/06",
      members: "チーム制作(3人)",
      platform: "Windows / PC",
      engine: "Unity",
      description: "ゲームクリエイター甲子園2025応募作品。\n「いっけなーい遅刻遅刻♪」寝坊をしてしまった巨人JKのモモ。いつもとは違う通学路を使い急いで学校へ向かうが、そんなモモにピンチが。なんと通学路には様々な「ささったら痛そうなもの」がたくさん落ちていたのだ!(なぜ?)このままでは学校に間に合わない...そんな時、同じクラスメートで小人のミミに出会う。ミミが通学路にある危険なものをよけ、モモの通る道を作ると言う。果たして、モモとミミは無事に学校へたどり着くことができるのか!?",
      role: ["ストーリープログラム","キャラクターのドット絵","合わせ作業"],
      highlights: "ストーリーをテキストファイルで管理し、一行ずつ読み込むようにしました。また、特定の行でキャラクターの動きを変えたり、画像を表示・非表示する動作を実装しました。",
      youtubeUrl: "https://youtu.be/UZNTJhGEfP0",
      playUrl: "https://gameparade.creators-guild.com/works/legacy-2792/"
    },
    {
      id: "sanpai-try",
      title: "参拝トライ",
      featured: false,
      image: "images/Sanpai_Title.png",
      gallery: ["images/Sanpai_Title.png","images/Sanpai_Game.png"],
      genres: ["タイムアタック","アクション","3D"],
      period: "2025/05/26~2025/06/03",
      members: "個人制作",
      platform: "Windows / PC",
      engine: "Unity",
      description: "専門学校に入って初めて制作したゲーム。\n制限時間内に3ヶ所の神社を参拝し、ゴールを目指すゲーム。参拝した時間がそのままスコアとなり、CPUの決めた時間よりも多く参拝するとスコアがさらに高くなる!また、参拝中には賽銭をすることができ、賽銭をすることでもスコアを稼ぐことができる!ただし、制限時間を過ぎてしまうとゲームオーバーになる為、そこだけ注意。",
      role: ["全プログラム(AIによる修正あり)","3Dモデルの制作","ボタンUIの作成","サウンド、背景画像の選定(フリー素材を使用)"],
      highlights: "CPUの時間の設定を毎回ランダムで決め、プレイヤーがCPUの時間をどのくらいにしたか予想しながらプレイできるように設計しました。",
      youtubeUrl: "",
      playUrl: "https://unityroom.com/games/hitosazi_sanpai"
    },
  ],

  // 活動履歴
  activities: [
    {
      title: "ゲームクリエイター甲子園2026作品更新",
      date: "2026/11/03",
      image: "images/GameCreator_2026.jpg",
      description: "「GnosisWorld」を更新しました。この更新によって、セーブ機能と敵とのレベル差によって問題の難易度を変更する機能を実装しました。",
      result: "短い期間での機能の実装でしたが、このゲームに入れたい機能を概ね入れられたので、満足のいく出来になりました。入選できるといいなと思います。"
    },
    {
      title: "ゲームクリエイター甲子園2026応募",
      date: "2026/10/15",
      image: "images/GameCreator_2026.jpg",
      description: "ゲームクリエイター甲子園2026に「GnosisWorld」を応募しました。",
      result: "前年度よりもクオリティの高いゲームを応募することができました。締め切りまでまだまだあるため、追加機能を実装したいです。"
    },
    {
      title: "SapporoGameCamp2026 高校生向けセッションにゲームを出展",
      date: "2026/10/10",
      image: "images/SapporoGameCamp.jpg",
      description: "北海道ハイテクノロジー専門学校としてゲームの体験ブースを設置し、「GnosisWorld」を出展しました。",
      result: "大人も子供も楽しんで遊んでくれたのがうれしく、ゲームの難易度も丁度いい難易度設定にできていたのではないかと思います。"
    },
    {
      title: "基本情報技術者試験に合格",
      date: "2026/09/28",
      image: "images/KihonJoho.png",
      description: "8月に受験した基本情報技術者試験に合格しました。",
      result: "課題だった科目Bを重点的に勉強したおかげで合格できたのでよかったです。"
    },
    {
      title: "第一回北海道ハイテクデジタルハッカソンに参加、最優秀賞を受賞",
      date: "2026/09/23~2026/09/26",
      image: "images/HighTech_Prize.jpg",
      description: "北海道ハイテクノロジー専門学校で行われたハッカソンに参加し、「赤ちゃんの家出」で最優秀賞を受賞しました。",
      result: "4日間という短い時間でしたが、楽しんで遊んでもらえるような作品を作れ、最優秀賞もいただけたのでとても嬉しかったです。"
    },
    {
      title: "Unityroom 1週間ゲームジャム(お題：しろ)参加",
      date: "2026/07/26~2026/08/02",
      image: "images/Unityroom_Gamejam.jpg",
      description: "Unityroomで行われた1週間ゲームジャムに3人チームで参加し、「察　し　ろ」を制作しました。",
      result: "初めてチームで1週間ゲームジャムに参加しました。しかし、データの受け渡しに時間を要してしまったため、データのやり取りをどうするか事前に決めておけばよかったなと思いました。"
    },
    {
      title: "Unityroom 1週間ゲームジャム(お題：うら)参加",
      date: "2026/03/15~2026/03/22",
      image: "images/Unityroom_Gamejam.jpg",
      description: "Unityroomで行われた1週間ゲームジャムに個人で参加し、「岸浦防衛前線」を制作しました。",
      result: "前回以上に行うことが多く、全部は完成しないままの投稿になってしまいました。ゲームの規模をもう少し考えたほうがよかったなと感じました。"
    },
    {
      title: "BOOTHに3Dモデルを販売",
      date: "2026/03/04",
      image: "images/BOOTH_Stand.png",
      description: "BOOTHにスマホスタンドの3Dモデルデータを販売しました。",
      result: "今まで制作した物を販売したことがなく、物を売るのに設定することがこんなに大変なのかと感じました。次はもっとクオリティの高い3Dモデルを作ろうとも思いました。"
    },
    {
      title: "ローカル・クリエイターズ・エキシビション9に出展",
      date: "2026/02/23",
      image: "images/ExperimentWars_Title.png",
      description: "札幌地下歩行空間で行われ、「BREAK」をテーマに「ExperimentWars」を制作・展示しました。",
      result: "当初予定していたものよりも規模を小さくし、何とか完成させたものだったため、楽しんでもらえるか心配でしたが、「もう一回!」と言ってくれる子が多く、とても嬉しかったです。"
    },
    {
      title: "Unityroom 1週間ゲームジャム(お題：もうひとつ)参加",
      date: "2025/12/21~2025/12/28",
      image: "images/Unityroom_Gamejam.jpg",
      description: "Unityroomで行われた1週間ゲームジャムに個人で参加し、「毛皮突」を制作しました。",
      result: "初めて1週間ゲームジャムに参加しました。想像以上に忙しく、大変でしたが、たくさんの方から楽しいと評価をいただいて、作ってよかったなと感じました。"
    },
    {
      title: "ゲームクリエイター甲子園2025応募",
      date: "2025/11/06",
      image: "images/GameCreator_2025.png",
      description: "ゲームクリエイター甲子園2025に「いっけなーい地獄地獄~巨人JKの鬼畜通学路~」を応募しました。",
      result: "結果は落選でしたが、限られた時間の中で面白く作ることを考えてできたと思います。"
    },
  ]
};

const $ = (selector, root = document) => root.querySelector(selector);
const escapeHTML = (value = "") => String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));

function renderSocialLinks() {
  const container = $("#social-links");
  container.innerHTML = portfolioData.profile.socialLinks.map(link => {
    const content = `<span class="social-icon" aria-hidden="true">${escapeHTML(link.short)}</span><span>${escapeHTML(link.name)}<small>${escapeHTML(link.sub)}</small></span>`;
    return link.url
      ? `<a class="social-link" href="${escapeHTML(link.url)}" target="_blank" rel="noopener noreferrer">${content}</a>`
      : `<span class="social-link is-unset" title="main.js にURLを設定してください">${content}</span>`;
  }).join("");
}

function renderSkills() {
  const language = portfolioData.skills.filter(skill => skill.category === "language");
  const tools = portfolioData.skills.filter(skill => skill.category === "tool");
  const makeCard = (skill, index) => `
    <button class="skill-card" type="button" data-skill-index="${portfolioData.skills.indexOf(skill)}" aria-label="${escapeHTML(skill.name)}のスキル詳細を表示">
      <span class="skill-name">${escapeHTML(skill.name)}</span>
      <span class="skill-years">${escapeHTML(skill.years)}</span>
      <span class="skill-hint">DETAIL +</span>
    </button>`;
  $("#language-skills").innerHTML = language.map(makeCard).join("");
  $("#tool-skills").innerHTML = tools.map(makeCard).join("");
}

function gameCard(game) {
  return `
    <article class="game-card panel">
      <img class="game-card-image" src="${escapeHTML(game.image)}" alt="${escapeHTML(game.title)}のイメージ" loading="lazy">
      <div class="game-card-body">
        <h3>${escapeHTML(game.title)}</h3>
        <p class="game-card-description">${escapeHTML(game.description)}</p>
        <div class="card-meta"><span>${escapeHTML(game.period)}</span><span>${escapeHTML(game.members)}</span></div>
        <div class="project-actions">
          ${game.playUrl ? `<a class="button button-primary" href="${escapeHTML(game.playUrl)}" target="_blank" rel="noopener">▶ プレイ</a>` : `<button class="button button-primary" type="button" disabled>プレイ準備中</button>`}
          <button class="button" type="button" data-game-id="${escapeHTML(game.id)}">詳細を見る ↗</button>
        </div>
      </div>
    </article>`;
}

// Games・Activitiesは最初の5件だけ表示し、「もっと見る」で全件を表示します。
const INITIAL_VISIBLE_ITEMS = 5;
const listExpansion = {
  games: false,
  activities: false
};

function updateListToggle(listName, totalCount) {
  const button = document.querySelector(`[data-list-toggle="${listName}"]`);
  if (!button) return;

  const isExpanded = listExpansion[listName];
  button.hidden = totalCount <= INITIAL_VISIBLE_ITEMS;
  button.textContent = isExpanded ? "閉じる −" : "もっと見る ＋";
  button.setAttribute("aria-expanded", String(isExpanded));
}

function renderGames() {
  const games = portfolioData.games;
  const featured = games.find(game => game.featured) || games[0];
  const featuredContainer = $("#featured-work");

  if (featured) {
    featuredContainer.hidden = false;
    featuredContainer.innerHTML = `
      <div class="featured-image-wrap">
        <img src="${escapeHTML(featured.image)}" alt="${escapeHTML(featured.title)}のゲーム画像">
        <span class="pickup-label">PICKUP</span>
      </div>
      <div class="featured-info">
        <h3>${escapeHTML(featured.title)}</h3>
        <div class="genre-tags">${featured.genres.map(tag => `<span>${escapeHTML(tag)}</span>`).join("")}</div>
        <dl class="project-meta">
          <div><dt>制作期間</dt><dd>${escapeHTML(featured.period)}</dd></div>
          <div><dt>制作人数</dt><dd>${escapeHTML(featured.members)}</dd></div>
          <div><dt>プラットフォーム</dt><dd>${escapeHTML(featured.platform)}</dd></div>
          <div><dt>開発環境</dt><dd>${escapeHTML(featured.engine)}</dd></div>
        </dl>
        <p class="featured-description">${escapeHTML(featured.description)}</p>
        <div class="project-actions">
          ${featured.playUrl ? `<a class="button button-primary" href="${escapeHTML(featured.playUrl)}" target="_blank" rel="noopener">▶ ゲームを遊ぶ</a>` : `<button class="button button-primary" type="button" disabled>プレイ準備中</button>`}
          <button class="button" type="button" data-game-id="${escapeHTML(featured.id)}">▤ 詳細を見る</button>
        </div>
      </div>`;
  } else {
    featuredContainer.hidden = true;
  }

  // Pickup作品も含めて合計5件になるよう、一覧側の表示件数を調整します。
  const additionalGames = games.filter(game => game !== featured);
  const visibleAdditionalCount = listExpansion.games
    ? additionalGames.length
    : Math.max(0, INITIAL_VISIBLE_ITEMS - (featured ? 1 : 0));

  $("#games-grid").innerHTML = additionalGames
    .slice(0, visibleAdditionalCount)
    .map(gameCard)
    .join("");

  updateListToggle("games", games.length);
}

function renderActivities() {
  const activities = portfolioData.activities;
  const visibleActivities = listExpansion.activities
    ? activities
    : activities.slice(0, INITIAL_VISIBLE_ITEMS);

  $("#activities-list").innerHTML = visibleActivities.map(activity => `
    <article class="activity-card panel">
      <img src="${escapeHTML(activity.image)}" alt="${escapeHTML(activity.title)}の活動イメージ" loading="lazy">
      <div class="activity-main">
        <h3>${escapeHTML(activity.title)}</h3>
        <p class="activity-date">▦　${escapeHTML(activity.date)}</p>
        <p>${escapeHTML(activity.description)}</p>
      </div>
      <div class="activity-result">
        <h4>成果・学んだこと</h4>
        <p>${escapeHTML(activity.result)}</p>
      </div>
    </article>`).join("");

  updateListToggle("activities", activities.length);
}

function youtubeEmbedUrl(url) {
  if (!url) return "";
  try {
    const parsed = new URL(url);
    let videoId = "";
    if (parsed.hostname.includes("youtu.be")) videoId = parsed.pathname.slice(1);
    else if (parsed.hostname.includes("youtube.com")) {
      videoId = parsed.searchParams.get("v") || parsed.pathname.split("/").filter(Boolean).pop();
    }
    if (!videoId || !/^[a-zA-Z0-9_-]{6,}$/.test(videoId)) return "";
    return `https://www.youtube-nocookie.com/embed/${videoId}`;
  } catch {
    return "";
  }
}

const modal = $("#detail-modal");
const modalContent = $("#modal-content");
let lastFocusedElement = null;

function openModal(content) {
  lastFocusedElement = document.activeElement;
  modalContent.innerHTML = content;
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  $(".modal-close", modal).focus();
}

function closeModal() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  // iframeをDOMから外して、閉じた後にYouTube動画が再生され続けないようにします。
  modalContent.innerHTML = "";
  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") lastFocusedElement.focus();
}

function showGameDetails(gameId) {
  const game = portfolioData.games.find(item => item.id === gameId);
  if (!game) return;
  const gallery = (game.gallery?.length ? game.gallery : [game.image]).map(src => `<img src="${escapeHTML(src)}" alt="${escapeHTML(game.title)}のスクリーンショット">`).join("");
  const videoUrl = youtubeEmbedUrl(game.youtubeUrl);
  const video = videoUrl ? `<div class="modal-video"><iframe src="${escapeHTML(videoUrl)}" title="${escapeHTML(game.title)}の紹介動画" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>` : "";
  const roles = game.role.map(role => `<li>${escapeHTML(role)}</li>`).join("");
  openModal(`
    <p class="modal-kicker">GAME / PROJECT DETAILS</p>
    <h2 class="modal-title" id="modal-title">${escapeHTML(game.title)}</h2>
    <p class="modal-lead">${escapeHTML(game.description)}</p>
    <div class="modal-gallery">${gallery}</div>
    ${video}
    <dl class="modal-details">
      <div class="detail-item"><dt>制作期間</dt><dd>${escapeHTML(game.period)}</dd></div>
      <div class="detail-item"><dt>制作人数</dt><dd>${escapeHTML(game.members)}</dd></div>
      <div class="detail-item"><dt>プラットフォーム</dt><dd>${escapeHTML(game.platform)}</dd></div>
      <div class="detail-item"><dt>開発環境</dt><dd>${escapeHTML(game.engine)}</dd></div>
    </dl>
    <section class="modal-section"><h3><span class="mini-bar"></span>担当したところ</h3><ul>${roles}</ul></section>
    <section class="modal-section"><h3><span class="mini-bar"></span>技術的な工夫・ポイント</h3><p>${escapeHTML(game.highlights)}</p></section>
    ${game.playUrl ? `<div class="project-actions"><a class="button button-primary" href="${escapeHTML(game.playUrl)}" target="_blank" rel="noopener">▶ ゲームを遊ぶ</a></div>` : ""}
  `);
}

function showSkillDetails(index) {
  const skill = portfolioData.skills[index];
  if (!skill) return;
  const details = skill.details.map(detail => `<li>${escapeHTML(detail)}</li>`).join("");
  openModal(`
    <p class="modal-kicker">SKILL / TECHNOLOGY</p>
    <h2 class="modal-title" id="modal-title">${escapeHTML(skill.name)}</h2>
    <span class="skill-level">${escapeHTML(skill.level)} · 経験 ${escapeHTML(skill.years)}</span>
    <p class="modal-lead">${escapeHTML(skill.summary)}</p>
    <section class="modal-section"><h3><span class="mini-bar"></span>できること・学習した技術</h3><ul class="skill-detail-list">${details}</ul></section>
  `);
}

// 作品・スキルのボタンイベント（後から追加したカードにも対応するイベント委譲）
document.addEventListener("click", event => {
  const gameButton = event.target.closest("[data-game-id]");
  if (gameButton) showGameDetails(gameButton.dataset.gameId);

  const skillButton = event.target.closest("[data-skill-index]");
  if (skillButton) showSkillDetails(Number(skillButton.dataset.skillIndex));

  const listToggle = event.target.closest("[data-list-toggle]");
  if (listToggle) {
    const listName = listToggle.dataset.listToggle;
    if (Object.prototype.hasOwnProperty.call(listExpansion, listName)) {
      listExpansion[listName] = !listExpansion[listName];
      if (listName === "games") renderGames();
      if (listName === "activities") renderActivities();
    }
  }

  if (event.target.closest("[data-close-modal]")) closeModal();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && modal.classList.contains("is-open")) closeModal();
});

// モバイルナビゲーション
const menuToggle = $(".menu-toggle");
const globalNav = $("#global-nav");
menuToggle.addEventListener("click", () => {
  const isOpen = globalNav.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "メニューを閉じる" : "メニューを開く");
});
globalNav.addEventListener("click", event => {
  if (event.target.closest("a")) {
    globalNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "メニューを開く");
  }
});

// フッターのお問い合わせ先（専用CONTACTセクションは設けず、フッターに配置）
const email = portfolioData.profile.email;
const emailLink = $("#footer-email");
if (email && email !== "your-email@example.com") {
  emailLink.href = `mailto:${email}`;
  emailLink.textContent = `${email} ↗`;
} else {
  emailLink.href = "mailto:your-email@example.com";
  emailLink.textContent = "メールアドレスを設定してください ↗";
}

$("#current-year").textContent = new Date().getFullYear();
renderSocialLinks();
renderSkills();
renderGames();
renderActivities();

// ページトップボタンと現在位置に応じたナビの強調
const toTop = $("#to-top");
const navLinks = [...document.querySelectorAll(".global-nav a")];
window.addEventListener("scroll", () => {
  toTop.classList.toggle("is-visible", window.scrollY > 420);
  let current = "profile";
  for (const section of ["profile", "skills", "games", "activities"]) {
    const element = document.getElementById(section);
    if (element && window.scrollY >= element.offsetTop - 150) current = section;
  }
  navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${current}`));
}, { passive: true });
toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
