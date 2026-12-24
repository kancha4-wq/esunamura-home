const ASSET_ROOT = "0501_改修資料";

const siteCopy = {
  ja: {
    unavailable: "URL未設定",
    relatedTitle: "関連作品",
    galleryTitle: "サンプル画像ギャラリー",
    salesTitle: "販売サイト",
    tagsTitle: "この作品が好きな方向け",
    phasesTitle: "フェーズ / 空間導線",
    fallbackLanguage: "この言語の本文は準備中です。日本語本文を表示しています。"
  },
  en: {},
  ko: {},
  zhHant: {}
};

const saleLinkTemplate = [
  { label: "FANZA", url: "" },
  { label: "DLsite", url: "" },
  { label: "DiGiket", url: "" },
  { label: "BOOTH", url: "" },
  { label: "Aniborn", url: "" }
];

function pathFor(folder, type, filename) {
  const subdir = type === "cover" ? "1_表紙" : "2_サンプル";
  return `${ASSET_ROOT}/${folder}/${subdir}/${filename}`;
}

function makeSamples(folder, names) {
  return names.map((name) => pathFor(folder, "sample", name));
}

const works = [
  {
    id: "setouchi-omorashi",
    folder: "瀬戸内おもらし紀行",
    title: { ja: "瀬戸内おもらし紀行" },
    series: "旅情フェチ紀行",
    cover: pathFor("瀬戸内おもらし紀行", "cover", "瀬戸内560.jpg"),
    samples: makeSamples("瀬戸内おもらし紀行", ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg"]),
    count: "500枚",
    format: "4フェーズ構成",
    focus: "瀬戸内情景 / 放尿 / ひかがみ / 極尻",
    summary: "瀬戸内の港町を歩く日常から、我慢、決壊、放心までを観察視点で追う主力アーカイブ作品。",
    description: {
      ja: `石段、入り組んだ坂道、海風が吹き抜ける瀬戸内の港町。

本作は、ノスタルジックな情景の中で尿意と戦い続ける少女の限界と決壊を描いた、情景重視のAI生成CG集作品です。

瀬戸内の街並みを歩く無防備な姿から、徐々に口数が減り、内股になり、限界へ追い込まれていく表情へ。耐えきれず決壊してしまう瞬間、そして全てを出し切った後の放心状態までを、全500枚で収録しています。

最大の特徴は、放尿、ひかがみ、極尻を組み合わせたフェチ描写。我慢によって張り詰める膝裏、震える脚、食い込む下着、決壊後に無防備に晒されるヒップラインなど、全編を通して下半身フェチ表現を重視しています。

男性キャラクターは登場せず、最後まで観察・覗き見視点に特化。瀬戸内の情景と少女の限界状態を組み合わせた、作品アーカイブの中心となる一作です。`,
      en: `A coastal town in Setouchi, with stone steps, narrow slopes, and sea air moving through the streets. This is one of the central archive titles, built around a quiet travel atmosphere and a gradual loss of composure.

The sequence follows four phases: ordinary walking, growing restraint, the breaking point, and the blank stillness afterward. The appeal is in the observational point of view, where the scenery and the character's changing body language slowly tighten the mood.

Knee-back lines, tense legs, close hip framing, and the feeling of being caught in a private moment are all part of the work's visual route.`
    },
    phases: ["S01 日常", "S02 我慢", "S03 決壊", "S04 放心"],
    tags: ["放尿", "おもらし", "ひかがみ", "極尻", "観察視点", "情景重視"],
    salesLinks: saleLinkTemplate,
    related: ["hokkaido-omorashi", "okinawa-soso", "hikagami", "gokujiri"]
  },
  {
    id: "omorashi-sankei",
    folder: "おもらし三景",
    title: { ja: "おもらし三景セット" },
    series: "旅情フェチ紀行",
    cover: pathFor("おもらし三景", "cover", "表紙.png"),
    samples: makeSamples("おもらし三景", ["1.jpg", "2.jpg", "3.jpg"]),
    count: "300枚",
    format: "3地域 × 各100枚",
    focus: "北海道 / 瀬戸内 / 沖縄",
    summary: "北海道・瀬戸内・沖縄の地域テーマを各100枚ずつまとめた、旅情系おもらしCGセット。",
    description: {
      ja: `3つの地域テーマをまとめて楽しめる、高解像度AI CG 300枚セットです。

「北海道おもらし紀行」「瀬戸内おもらし紀行」「沖縄ちゅらさん粗相」をベースに、各作品100枚ずつ、合計300枚を収録しています。

北海道は、広がりのある風景や旅先の空気を取り入れた冬の地域テーマ。瀬戸内は、本編500枚版とは異なる切り口で構成した、穏やかな港町の空気感を残した100枚版。沖縄は、南国らしい背景やリゾートの雰囲気と、シチュエーション重視の流れを楽しめる構成です。

個別作品の雰囲気をまとめて確認したい方、地域テーマの旅行シチュエーションを横断して楽しみたい方向けのセット商品です。`,
      en: `A high-resolution 300-image AI CG set built around three regional travel themes.

This set brings together Hokkaido Omorashi Journey, Setouchi Omorashi Journey, and Okinawa Churasan Accident, with 100 images from each title for a total of 300 images.

Hokkaido focuses on wide northern scenery and the mood of winter travel. Setouchi is a separate 100-image edit from the larger 500-image archive, keeping the calm atmosphere of a harbor town. Okinawa brings together tropical backgrounds, resort ambience, and situation-focused travel scenes.

It is designed as a bundle for readers who want to compare the atmosphere of the included works and enjoy regional travel scenarios in one set.`
    },
    phases: ["旅情", "地域テーマ", "南国", "港町", "リゾート", "ローカル感", "シチュエーション重視"],
    tags: ["おもらし", "旅行", "旅情", "地域テーマ", "リゾート背景", "屋外背景", "まとめ版"],
    salesLinks: saleLinkTemplate,
    related: ["hokkaido-omorashi", "setouchi-omorashi", "okinawa-soso"]
  },
  {
    id: "eroboxin-4649",
    folder: "エロボキシン4649",
    title: { ja: "エロボキシン4649" },
    series: "エロボキシン4649",
    cover: pathFor("エロボキシン4649", "cover", "表紙.jpg"),
    samples: makeSamples("エロボキシン4649", ["1.jpg", "2.jpg", "3.jpg", "4.jpg"]),
    count: "300枚",
    format: "日常空間の段階進行",
    focus: "キッチン → 居間 → お風呂 → 寝室",
    summary: "日常の部屋を移動しながら、理性の揺らぎと欲求への傾きが濃くなっていくシリーズ第1作。",
    description: {
      ja: `ちょっと怪しい薬「エロボキシン4649」をきっかけに、日常空間が少しずつ別の空気へ変わっていくストーリー重視のCG集です。

舞台はキッチン、居間、お風呂、寝室へと移動します。最初は普段の生活感が残る場所から始まり、場面が進むほど照明、距離、表情、肌の熱が変化していきます。

戸惑いを残していた表情が少しずつ欲求に飲まれ、生活空間そのものが濃密な時間へ変わっていく流れが見どころです。販売ページでは短くなりがちな、場所移動とフェーズ進行をホームページ側でしっかり読めるようにしたいタイトルです。`,
      en: `A story-driven CG collection where an ordinary home slowly changes its atmosphere after the strange drug Erobokishin 4649 enters the scene.

The route moves from kitchen to living room, bath, and bedroom. Each space keeps a trace of daily life at first, then gradually shifts through lighting, distance, expression, and body heat.

The focus is not only the situation itself, but the way familiar rooms become charged with a heavier, more intimate mood.`
    },
    phases: ["キッチン", "居間", "お風呂", "寝室"],
    tags: ["ストーリー系", "理性低下", "日常空間", "長編シチュエーション", "段階進行"],
    salesLinks: saleLinkTemplate,
    related: ["eroboxin-akane", "momoiro-baito", "kinpatsu-miko"]
  },
  {
    id: "eroboxin-akane",
    folder: "エロボキシン4649 あかね",
    title: { ja: "エロボキシン4649 あかね" },
    series: "エロボキシン4649",
    cover: pathFor("エロボキシン4649 あかね", "cover", "表紙.jpg"),
    samples: makeSamples("エロボキシン4649 あかね", ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg"]),
    count: "300枚",
    format: "高級リゾートホテル進行",
    focus: "ナイトプール / ラウンジ / 大浴場 / ベッドルーム",
    summary: "高級リゾート空間を移動しながら、開放感と密室感の両方で欲求に飲まれていくシリーズ第2作。",
    description: {
      ja: `高級リゾートホテルを舞台に、夜のプール、最上階ラウンジ、大浴場、ベッドルームへと場所を移しながら進行するストーリー重視の作品です。

ライトアップされたナイトプール、夜景を見下ろすラウンジ、湯気に包まれた浴場、二人きりのベッドルーム。開放感のある高級空間から密室へ近づいていくにつれ、表情と空気が少しずつ変化していきます。

水面反射、汗ばんだ肌、照明に照らされた身体の質感など、リゾート空間ならではの艶と接近感を重視。場所そのものがフェーズを作っていくタイトルです。`,
      en: `Set in a luxury resort hotel, this second Erobokishin title moves through a night pool, top-floor lounge, large bath, and private bedroom.

The spacious resort setting gradually narrows into more private rooms. Reflections on the water, night views, steam, warm lighting, and skin texture all help the atmosphere shift from open and elegant to close and enclosed.

This title is built around the feeling that each location becomes its own phase of the story.`
    },
    phases: ["ナイトプール", "最上階ラウンジ", "大浴場", "ベッドルーム"],
    tags: ["高級リゾート", "ナイトプール", "夜景", "ストーリー重視", "段階変化"],
    salesLinks: saleLinkTemplate,
    related: ["eroboxin-4649", "momoiro-baito", "okinawa-soso"]
  },
  {
    id: "shizuku-record",
    folder: "しずくの記録",
    title: { ja: "しずくの記録" },
    series: "質感フェチ",
    cover: pathFor("しずくの記録", "cover", "表紙.jpg"),
    samples: makeSamples("しずくの記録", ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg"]),
    count: "420枚",
    format: "全6パターン × 各70枚",
    focus: "唇 / 口元 / しずく / 接写",
    summary: "唇、吐息、零れるしずくの質感を中心に、フレームあり・なし両方で楽しむ口元フェチ特化作品。",
    description: {
      ja: `唇、吐息、そして零れるしずく。唇・口元・しずくの質感に焦点を当てた、口元フェチ特化のAI生成CG集です。

濡れた唇、糸を引くしずく、近すぎる距離だからこそ見える表情。やわらかさ、温度感、湿度を意識した接写構図を中心に、全420枚で構成しています。

収録は全6パターン。彼女と零れるしずく、指先と濡れた唇、理性を溶かす濃厚キス、しずくまみれの濃密ご奉仕、背徳のディープキス、秘めやかな濃密ご奉仕。各シチュエーションにはフレームありの漫画風レイアウト版と、フレームなしの一枚絵版を収録しています。`,
      en: `A texture-focused collection centered on lips, breath, and dripping moisture. The images lean into close framing, soft expressions, and the small details that only appear at very short distance.

The work is arranged into six situation patterns, with both framed comic-style layouts and clean full-image versions. Rather than a single story route, it functions as a study of mouth, lips, wetness, and atmosphere.

The tone is intimate and tactile, with the gallery designed to be read through texture as much as subject.`
    },
    phases: ["ソロ", "指先", "対男性", "対女性", "フレームあり", "フレームなし"],
    tags: ["口元フェチ", "唇", "しずく", "接写", "漫画風レイアウト", "質感重視"],
    salesLinks: saleLinkTemplate,
    related: ["hikagami", "gokujiri", "kinpatsu-miko"]
  },
  {
    id: "hikagami",
    folder: "ひかがみ",
    title: { ja: "ひかがみ" },
    series: "ひかがみ",
    cover: pathFor("ひかがみ", "cover", "表紙.jpg"),
    samples: makeSamples("ひかがみ", ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg"]),
    count: "322枚",
    format: "オムニバス",
    focus: "太もも → 膝裏 → ヒップライン",
    summary: "膝裏の窪み、太もも、ヒップラインへ視線が流れる接近感重視のフェチ特化オムニバス。",
    description: {
      ja: `「ひかがみ」とは、膝の裏側にある柔らかな窪みのこと。

本作は、これまで主役になりにくかった膝裏のライン、肌の質感、太ももからふくらはぎへ続く曲線に焦点を当てた、膝裏フェチ特化のAI生成CG集です。

夕暮れの学校、夜のお祭り、プライベートな室内など、さまざまなシチュエーションの中で日常に潜むひかがみの魅力を収録。引きの構図から接近、至近距離の肉感表現まで、太もも、膝裏、ヒップラインへ視線が流れる構成を重視しています。`,
      en: `Hikagami refers to the soft hollow behind the knee. This omnibus collection gives that small, often overlooked curve the role of the main subject.

Across school scenes, evening festival moods, and private rooms, the camera moves from wider views into low angles and close-up framing. The visual path is designed to guide the eye from thigh to knee-back line and toward the hip.

It is a fetish-focused archive title built around proximity, angle, and the quiet appeal hidden inside everyday movement.`
    },
    phases: ["引きの構図", "ローアングル", "接近", "至近距離"],
    tags: ["膝裏", "ひかがみ", "太もも", "絶対領域", "ローアングル", "オムニバス"],
    salesLinks: saleLinkTemplate,
    related: ["hikagami-school", "setouchi-omorashi", "gokujiri"]
  },
  {
    id: "hikagami-school",
    folder: "ひかがみ 登校編",
    title: { ja: "ひかがみ 登校編" },
    series: "ひかがみ",
    cover: pathFor("ひかがみ 登校編", "cover", "thumbnail.jpg"),
    samples: makeSamples("ひかがみ 登校編", ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg"]),
    count: "300枚",
    format: "1日ルーティーン",
    focus: "起床 → 着替え → 登校 → 教室 → 放課後 → 帰宅 → 部屋",
    summary: "学校生活の動線に沿って、制服、ローアングル、膝裏フェチを一日分の流れで見せる作品。",
    description: {
      ja: `朝、制服へ着替え、学校へ向かい、授業を受け、帰宅して部屋で過ごすまで。

「ひかがみ」シリーズの世界観をベースにした、登校・学校生活・帰宅後の日常をテーマにしたAI生成CG集作品です。

制服姿の後ろ姿、階段を上る瞬間、教室での何気ない仕草、帰宅後にくつろぐ時間。少女の日常動作の中にある膝裏、太もも、ヒップライン、絶対領域などのフェチ要素を、ローアングル中心の構図で収録しています。

学校生活の導線に沿って朝から夜までシチュエーションが変化する、ルーティーン型のひかがみ作品です。`,
      en: `A routine-based Hikagami title that follows one school day from waking up and changing clothes to commuting, classroom time, after school, returning home, and resting in her room.

The appeal comes from everyday movement: a uniform seen from behind, stairs, small classroom gestures, and relaxed private moments after school. Low angles and close framing keep the focus on knee-backs, thighs, hip lines, and the rhythm of school life.

It keeps the series' fetish focus while giving it a clear daily route from morning to night.`
    },
    phases: ["起床", "着替え", "登校", "教室", "放課後", "帰宅", "部屋"],
    tags: ["制服", "学校生活", "膝裏", "生活動線", "ローアングル", "ルーティーン"],
    salesLinks: saleLinkTemplate,
    related: ["hikagami", "school-legs", "setouchi-omorashi"]
  },
  {
    id: "kinpatsu-miko",
    folder: "金髪巫女",
    title: { ja: "金髪巫女" },
    series: "催眠ストーリー",
    cover: pathFor("金髪巫女", "cover", "表紙.jpg"),
    samples: makeSamples("金髪巫女", ["1.jpg", "2.jpg", "3.jpg", "4.jpg"]),
    count: "300枚",
    format: "導入から放心まで",
    focus: "和装 / 肌質感 / 膝裏 / 接近感",
    summary: "清楚な巫女が催眠、理性崩壊、放心へ進む段階変化と、和装ならではの肌質感を見せる作品。",
    description: {
      ja: `揺れる五円玉に、神職のプライドは少しずつ溶かされていく。

清楚な金髪巫女が、怪しげな術によって理性を塗り替えられていく過程を描いた、ストーリー重視のAI生成CG集作品です。

導入、催眠、理性崩壊、放心へと段階的に空気が変化。薄暗い奥の院への連行、巫女服の乱れ、表情の変化までを通して、一人の少女が少しずつ崩れていく流れを収録しています。

肌の質感、膝裏の陰影、汗ばんだ肌、接近感など、和装作品ならではのフェチ感を重視しています。`,
      en: `A blonde shrine maiden is drawn into a staged progression from introduction to hypnosis, collapse of composure, and blank surrender.

The setting carries the quiet tension of shrine garments, dim inner rooms, and a ceremonial atmosphere gradually turning unstable. The focus is on the change in expression and posture as her pride and clarity slip away.

Japanese clothing, skin texture, knee-back shadows, and close distance give the title a calm but heavy visual tone.`
    },
    phases: ["導入", "催眠", "理性崩壊", "放心"],
    tags: ["催眠", "巫女", "和装", "膝裏", "肌質感", "段階変化"],
    salesLinks: saleLinkTemplate,
    related: ["momoiro-baito", "eroboxin-4649", "shizuku-record"]
  },
  {
    id: "ancient-capital-beauty",
    folder: "古都美人",
    title: { ja: "古都美人" },
    series: "和装情景",
    cover: pathFor("古都美人", "cover", "000.jpg"),
    samples: makeSamples("古都美人", ["1.jpg", "2.jpg", "3.jpg", "4.jpg"]),
    count: "303枚",
    format: "古都旅行 / 温泉旅館滞在 / 段階進行",
    focus: "神社 / 露天風呂 / 和室 / 晩酌",
    summary: "神社、旅館、露天風呂、夜の和室へと場面が移り、距離感や表情が少しずつ変化していく和風情景作品。",
    description: {
      ja: `古都の情景と和装美人を軸にした、しっとりした空気感の作品。

神社、旅館、露天風呂、夜の和室へと場面が移りながら、距離感や表情が少しずつ変化していく流れを描いています。

和の静けさ、酔いによる空気の変化、そして落ち着いた雰囲気の中で進むシチュエーションを重視したシリーズです。`,
      en: `A quiet Japanese-style title built around an ancient capital, traditional clothing, and the mood of a stay at an inn.

The scenes move from shrine and old-town streets to a ryokan, open-air bath, evening drinks, and a late-night room. As the locations change, the distance, expression, and air between the characters slowly shift as well.

Rather than pushing a single dramatic beat, this work leans into stillness, travel atmosphere, and the soft change brought by night and sake.`
    },
    phases: ["神社", "古都散策", "温泉旅館", "露天風呂", "晩酌", "和室", "深夜"],
    tags: ["和風美人", "旅館シチュエーション", "露天風呂", "和装", "空気感重視", "酔い進行", "段階変化", "和風フェチ"],
    salesLinks: saleLinkTemplate,
    related: ["kinpatsu-miko", "satogaeri", "hikagami"]
  },
  {
    id: "momoiro-baito",
    folder: "桃色バイト",
    title: { ja: "桃色バイト" },
    series: "催眠ストーリー",
    cover: pathFor("桃色バイト", "cover", "表紙.jpg"),
    samples: makeSamples("桃色バイト", ["1.jpg", "2.jpg", "3.jpg", "4.jpg"]),
    count: "300枚",
    format: "昼夜ギャップ",
    focus: "沖縄リゾートの日常 / ホテル密室",
    summary: "昼の健康的なリゾート日常と、夜のホテル密室で変化していく空気の落差を見せる作品。",
    description: {
      ja: `太陽の下で弾ける笑顔は、夜の密室で少しずつ別の表情へ変わっていく。

沖縄のリゾート地を舞台に、明るく働くピンク髪の少女が少しずつ理性を奪われていく過程を描いたストーリー重視のAI生成CG集作品です。

昼は海辺のカフェで元気に働く看板娘。夜になると舞台は静かなリゾートホテルの密室へ変わり、表情と視線が段階的に変化していきます。

健康的な日常、開放感のある南国空間、密室で崩れていく理性。昼夜ギャップを作品の核として構成しています。`,
      en: `A resort story built around contrast. By day, the setting is bright Okinawa: sun, seaside air, and a cheerful girl working in a relaxed vacation space.

At night, the scene moves into a quiet hotel room, and the mood changes step by step. Expressions, gaze, and distance become heavier as the open daytime atmosphere gives way to a closed private space.

The title is shaped around that day-to-night gap: healthy resort life on the surface, and a very different air after dark.`
    },
    phases: ["昼の沖縄", "海辺のカフェ", "夜のホテル", "密室"],
    tags: ["催眠", "南国リゾート", "昼夜ギャップ", "ストーリー重視", "段階変化"],
    salesLinks: saleLinkTemplate,
    related: ["okinawa-soso", "eroboxin-akane", "kinpatsu-miko"]
  },
  {
    id: "satogaeri",
    folder: "里帰り",
    title: { ja: "里帰り" },
    series: "夏の帰省",
    cover: pathFor("里帰り", "cover", "幼馴染_560.jpg"),
    samples: makeSamples("里帰り", ["04.jpg", "05.jpg", "06.jpg", "07.jpg"]),
    count: "227枚",
    format: "田舎の夏ストーリー",
    focus: "幼馴染 / 覗き見感 / 距離の変化",
    summary: "帰省先の田舎で、幼馴染との距離が少しずつ変わっていく夏のストーリー作品。",
    description: {
      ja: `都会を離れて帰省した、懐かしい夏の故郷。

青空、田園風景、竹林、静かな温泉、誰もいない神社。田舎の夏を舞台に、幼馴染との距離が少しずつ変わっていく姿を描いたストーリー重視のAI生成CG集作品です。

野外での無防備な姿、誰にも見られていないと思い込んだ仕草、夜の静かな温泉、実家で過ごすふたりきりの時間。爽やかな日常の空気感から、徐々に距離と視線が変わっていく流れを収録しています。

夏のノスタルジー、大自然の開放感、覗き見感を作品の導線として見せたいタイトルです。`,
      en: `A summer homecoming story set in the countryside, where familiar places and an old childhood friend slowly begin to feel different.

Blue skies, fields, bamboo groves, quiet hot springs, and empty shrines form the route of the work. The atmosphere starts with nostalgia and open rural air, then gradually shifts as distance and gaze become more personal.

The appeal is in the sense of watching a private summer memory from close by.`
    },
    phases: ["帰省", "田園", "温泉", "神社", "実家"],
    tags: ["田舎", "夏", "幼馴染", "観察視点", "距離変化", "自然背景"],
    salesLinks: saleLinkTemplate,
    related: ["setouchi-omorashi", "hokkaido-omorashi", "okinawa-soso"]
  },
  {
    id: "gokujiri",
    folder: "ごくじり",
    title: { ja: "ごくじり" },
    series: "質感フェチ",
    cover: pathFor("ごくじり", "cover", "表紙.jpg"),
    samples: makeSamples("ごくじり", ["1.jpg", "2.jpg", "3.jpg", "4.jpg"]),
    count: "400枚",
    format: "再編版メイン",
    focus: "密着感 / 圧迫感 / ローアングル / 肉感",
    summary: "ヒップラインと近すぎる距離に特化し、再編版として構図の流れを整理したフェチ作品。",
    description: {
      ja: `極端なまでに近い距離感。

ヒップラインと密着感に特化した、フェチ重視のAI生成CG集作品です。画面いっぱいに映るヒップ、押しつけられる肉感、近すぎる距離だからこそ生まれる圧迫感。

アングル、構図、密着感を重視し、視線を誘導するように構成しています。再編版ではシチュエーションや構図の流れを整理し、より見やすく没入感のある形で再構成しています。`,
      en: `A fetish-focused title built around close distance, pressure, and hip framing.

The images emphasize low angles, dense composition, and the sense of being almost too close to the subject. The re-edited version organizes the situations and visual flow so the collection reads more smoothly as an archive.

Its strength is direct and simple: texture, mass, proximity, and a camera route that keeps the viewer close.`
    },
    phases: ["接近", "密着", "ローアングル", "圧迫感"],
    tags: ["ヒップ特化", "密着感", "ローアングル", "肉感", "構図重視"],
    salesLinks: saleLinkTemplate,
    related: ["setouchi-omorashi", "hikagami", "shizuku-record"]
  },
  {
    id: "okinawa-soso",
    folder: "沖縄ちゅらさん粗相",
    title: { ja: "沖縄ちゅらさん粗相" },
    series: "旅情フェチ紀行",
    cover: pathFor("沖縄ちゅらさん粗相", "cover", "表紙.jpg"),
    samples: makeSamples("沖縄ちゅらさん粗相", ["1.jpg", "2.jpg", "3.jpg", "4.jpg"]),
    count: "100枚",
    format: "南国旅行",
    focus: "観光地 / ホテル / プールサイド / 海辺",
    summary: "沖縄の明るいリゾート空間と、少しずつ限界へ追い込まれていくフェチシチュエーションのギャップ。",
    description: {
      ja: `青い海、南国の空、リゾートホテル。

沖縄を舞台にした、南国旅行シチュエーション系AI生成CG集です。観光地、ホテル、プールサイド、海辺。開放感のあるリゾート空間の中で、少しずつ限界へ追い込まれていくシチュエーションを収録しています。

明るい景色とフェチシチュエーションのギャップを重視し、旅行中ならではの空気感で構成しています。`,
      en: `A tropical travel title set around Okinawa's blue sea, bright sky, resort hotels, and open sightseeing spaces.

The mood begins with a sunny vacation atmosphere, then gradually brings in the tension of a private accident while traveling. The contrast between the bright resort scenery and the increasingly urgent situation is the core of the work.

It is a compact travel-situation archive with a clear sense of place.`
    },
    phases: ["観光地", "ホテル", "プールサイド", "海辺"],
    tags: ["おもらし", "南国", "旅行", "我慢", "リゾート背景"],
    salesLinks: saleLinkTemplate,
    related: ["setouchi-omorashi", "hokkaido-omorashi", "momoiro-baito"]
  },
  {
    id: "hokkaido-omorashi",
    folder: "北海道おもらし紀行",
    title: { ja: "北海道おもらし紀行" },
    series: "旅情フェチ紀行",
    cover: pathFor("北海道おもらし紀行", "cover", "北海道_表紙_560.jpg"),
    samples: makeSamples("北海道おもらし紀行", ["1.jpg", "2.jpg", "3.jpg", "4.jpg"]),
    count: "100枚",
    format: "冬の旅行",
    focus: "雪景色 / 温泉街 / 駅 / 雪道",
    summary: "北海道の寒さと移動の緊張感を背景に、旅先の我慢シチュエーションを描く作品。",
    description: {
      ja: `雪景色、温泉街、静かな街並み。

北海道を舞台にした、おもらしシチュエーション特化のAI生成CG集です。観光地、旅館、駅、雪道。旅先ならではの空気感の中で、限界まで我慢しながら過ごすシチュエーションを収録しています。

寒さ、移動、緊張感、少しずつ追い込まれていく空気感を重視し、旅行作品らしい流れで構成しています。`,
      en: `A winter travel title set in Hokkaido, with snow, hot-spring towns, stations, inns, and cold roads shaping the mood.

The work uses the pressure of travel, weather, and movement to build a gradual sense of restraint. The scenery stays quiet, but the situation grows tighter as the route continues.

It is designed as a location-based collection where cold air and travel tension carry the atmosphere.`
    },
    phases: ["観光地", "旅館", "駅", "雪道"],
    tags: ["おもらし", "北海道", "雪景色", "旅行", "我慢", "冬背景"],
    salesLinks: saleLinkTemplate,
    related: ["setouchi-omorashi", "okinawa-soso", "satogaeri"]
  },
  {
    id: "school-legs",
    folder: "AI制服美脚_足裏と通学",
    title: { ja: "AI制服美脚_足裏と通学" },
    series: "制服美脚",
    cover: pathFor("AI制服美脚_足裏と通学", "cover", "000_cover.jpg"),
    samples: makeSamples("AI制服美脚_足裏と通学", ["1.jpg", "2.jpg", "3.jpg", "4.jpg"]),
    count: "110ページ",
    format: "通学アートコレクション",
    focus: "通学路 / 階段 / 教室 / 足元",
    summary: "制服姿の通学風景と、美脚・足元の表情をまとめた日常アートコレクション。",
    description: {
      ja: `制服姿の少女たちの通学風景や、やわらかな光の中で見せる美脚・足元の表情をまとめたAIイラスト集です。

朝の通学路、階段、教室、日常の一場面などを中心に、足裏や脚線美をテーマにしたアートコレクションとして構成しています。`,
      en: `An art collection centered on school-uniform silhouettes, commuting scenes, legs, feet, and soft everyday light.

The images move through morning streets, stairs, classrooms, and small daily moments. Rather than a single narrative, it works as a visual collection of school-life atmosphere and leg-focused composition.`
    },
    phases: ["朝", "通学路", "階段", "教室"],
    tags: ["制服", "美脚", "足元", "通学", "日常", "アートコレクション"],
    salesLinks: [],
    related: ["hikagami-school", "hikagami"]
  },
  {
    id: "kinpatsu-miko-isekai",
    folder: "kinpatsu-miko-isekai",
    title: { ja: "金髪巫女、異世界へ" },
    series: "異世界ストーリー",
    cover: "0501_改修資料/kinpatsu-miko-isekai/cover.jpg?v=448",
    samples: [],
    count: "448枚",
    format: "日常 → 探索 → 災難 → 余韻",
    focus: "異世界の宿 / 街の探索 / 物語仕立て",
    summary: "気がつくと見知らぬ異世界。灯りのともる宿での日常から街の探索、そして“災難”へ。物語仕立ての全448枚（本編300枚＋体験版148枚）の高解像度イラスト集。DLsiteで販売中（FANZA・Anibornでも配信）。",
    description: {
      ja: `気がつくと、そこは見知らぬ異世界――。

金色の髪をした巫女の少女は、灯りのともる宿に身を寄せ、右も左もわからない土地で、戸惑いながらも新しい日々を過ごしはじめます。

湯気の立つカップ、古い書架、夜風に揺れる提灯。やわらかな日常から、未知の街への探索、そして避けては通れない“災難”へ――。旅の途中で彼女が出会っていく出来事を、一枚一枚、物語を読み進めるように描きました。

本編は全300枚。これに、本編とは重複しない無料体験版148枚を加えて、全448枚の大ボリューム（高解像度イラスト集）です。「日常 → 探索 → 災難 → 余韻」の流れで構成した、読み物感覚のCG集です。

無料体験版の148枚は本編には含まれていません（重複なし）。体験版＋本編で全448枚をまるごとお楽しみいただけます。`,
      en: `She wakes up in an unfamiliar other world. A blonde-haired shrine maiden settles into a softly lit inn and begins a new daily life in a place where she knows no one.

Steam rising from a cup, old bookshelves, paper lanterns swaying in the night wind. From a gentle everyday rhythm to exploring an unknown town, and then an unavoidable "calamity," the work follows the events she meets like reading through a story.

In total the collection contains 448 high-resolution images — 300 main images plus the 148 images you can also preview in the free trial — arranged as a readable CG collection in the flow of "daily life, exploration, calamity, afterglow."`
    },
    phases: ["日常", "探索", "災難", "余韻"],
    tags: ["異世界", "巫女", "金髪", "ストーリー重視", "大ボリューム"],
    salesLinks: saleLinkTemplate,
    related: ["kinpatsu-miko", "momoiro-baito", "eroboxin-akane"]
  },
  {
    id: "summer-schoolday",
    folder: "summer-schoolday",
    title: { ja: "誰も来ない登校日。～夕暮れまで、彼女とふたり～" },
    series: "夏の教室",
    cover: "0501_改修資料/summer-schoolday/cover.jpg?v=20260720",
    samples: [
      "0501_改修資料/summer-schoolday/sample01.jpg",
      "0501_改修資料/summer-schoolday/sample02.jpg",
      "0501_改修資料/summer-schoolday/sample03.jpg",
      "0501_改修資料/summer-schoolday/sample04.jpg",
      "0501_改修資料/summer-schoolday/sample05.jpg",
      "0501_改修資料/summer-schoolday/sample06.jpg",
      "0501_改修資料/summer-schoolday/sample07.jpg",
      "0501_改修資料/summer-schoolday/sample08.jpg",
      "0501_改修資料/summer-schoolday/sample09.jpg"
    ],
    count: "327枚",
    format: "夏の教室 → 夕暮れの別れ",
    focus: "夏休みの登校日 / 3人のヒロイン / 物語仕立て",
    summary: "夏休みの登校日、誰もいない教室で彼女とふたりきり。同じシチュエーションを3人のヒロインそれぞれで描いた物語仕立ての高解像度CG集。全327枚（1ヒロイン109枚×3人）。FANZA・DLsite・DiGiket・Aniborn で販売中。chichi-puiでも、本編をご覧いただけます。",
    description: {
      ja: `本作品は、FANZA・DLsite・DiGiket・Aniborn で販売中のCG・イラスト集です。
chichi-puiでも、本編をご覧いただけます。

夏休みの登校日。静まり返った校舎に響くのは、蝉の声と、ふたりの気配だけ。教室で待っていた彼女と、いつもより少し近い距離で過ごす午後――。

真夏の光が夕暮れへ変わるまで、誰にも邪魔されない、ふたりだけの時間がゆっくりと進んでいきます。本作は、ひとつのシチュエーションを3人のヒロインそれぞれで描いた、物語仕立ての高解像度CG・イラスト集です。`,
      en: `A story-style, high-resolution CG collection now on sale at FANZA, DLsite, DiGiket, and Aniborn.
The full collection is also available on chichi-pui.

A school day during summer break. The quiet school echoes only with cicadas and the presence of the two of you. She was waiting in the classroom, and the afternoon passes at a slightly closer distance than usual — until the midsummer light turns to dusk.`
    },
    phases: ["夏の教室", "近づく距離", "真夏の午後", "夕暮れ", "またね"],
    tags: ["学園", "制服", "教室", "夏休み", "複数ヒロイン", "物語仕立て"],
    salesLinks: saleLinkTemplate,
    related: ["hikagami-school", "school-legs", "kinpatsu-miko-isekai"]
  },
  {
    id: "kurokami-kanojo-1-2",
    folder: "kurokami-kanojo-1-2",
    title: { ja: "黒髪彼女を独り占め1-2 ふたりで紡ぐ、やさしい時間。", en: "My Black-Haired Girlfriend, All to Myself 1-2 — Gentle Moments Together", zh: "独占黑发女友 1-2 ～两人共织的温柔时光～", ko: "흑발 여자친구를 독차지 1-2 ～함께 엮는 다정한 시간～" },
    series: "彼女とふたりきり",
    cover: "assets/images/kurokami-kanojo-1-2/cover.jpg",
    samples: [
      "assets/images/kurokami-kanojo-1-2/samples/sample00.webp",
      "assets/images/kurokami-kanojo-1-2/samples/sample01.webp",
      "assets/images/kurokami-kanojo-1-2/samples/sample02.webp",
      "assets/images/kurokami-kanojo-1-2/samples/sample03.webp",
      "assets/images/kurokami-kanojo-1-2/samples/sample04.webp",
      "assets/images/kurokami-kanojo-1-2/samples/sample05.webp",
      "assets/images/kurokami-kanojo-1-2/samples/sample06.webp",
      "assets/images/kurokami-kanojo-1-2/samples/sample07.webp",
      "assets/images/kurokami-kanojo-1-2/samples/sample08.webp",
      "assets/images/kurokami-kanojo-1-2/samples/sample09.webp",
      "assets/images/kurokami-kanojo-1-2/samples/sample10.webp"
    ],
    count: "400枚",
    format: "AI生成CG / JPEG / 3185×4096px（4K）",
    focus: "京都 / 黒髪ショート / 四季",
    summary: "桜の小道や紫陽花の庭を巡り、黒髪ショートの彼女と京都で過ごす四季を描いた、全400枚の4K AI生成CG集です。",
    description: {
      ja: "桜が咲く小道や紫陽花の庭を歩き、京都の風景とともに彼女の表情の移ろいをたどります。季節ごとに変わる装いも見どころです。",
      en: "Follow her expressions as the Kyoto scenery changes, from cherry blossom lanes to hydrangea gardens. Her outfits change with each season.",
      zh: "走过樱花小径和绣球花庭院，看京都景色与她的神情随季节变化。不同季节的装扮也是看点。",
      ko: "벚꽃이 핀 오솔길과 수국 정원을 거닐며, 교토 풍경과 함께 달라지는 그녀의 표정을 따라갑니다. 계절마다 바뀌는 옷차림도 볼거리입니다."
    },
    phases: ["桜の小道", "紫陽花の庭", "京都の四季"],
    tags: ["京都", "黒髪"],
    salesLinks: saleLinkTemplate,
    related: ["kurokami-kanojo-4", "kurokami-kanojo-3", "kurokami-kanojo-2"]
  },
  {
    id: "kurokami-kanojo-5",
    folder: "kurokami-kanojo-5",
    title: {"ja": "黒髪彼女を独り占め5　夕凪の桟橋で", "en": "My Black-Haired Girlfriend, All to Myself 5 — On the Pier at Dusk", "zh": "独占黑发女友5　晚风停歇的码头", "ko": "흑발 여자친구를 독차지 5　저녁 바람이 잦아든 부두에서"},
    series: "彼女とふたりきり",
    cover: "assets/images/kurokami-kanojo-5/cover.webp",
    samples: [
      "assets/images/kurokami-kanojo-5/sample01.webp",
      "assets/images/kurokami-kanojo-5/sample02.webp",
      "assets/images/kurokami-kanojo-5/sample03.webp",
      "assets/images/kurokami-kanojo-5/sample04.webp"
    ],
    count: "338枚",
    format: "AI生成CG / JPEG / 4096×4096px（4K）",
    focus: "夏 / 海辺 / 黒髪",
    summary: "海の見えるテラスから、花咲く小道、砂浜、夕暮れの桟橋へ。黒髪の彼女と過ごす夏の海辺の一日を描いた、全338枚の4K AI生成CG集です。 DLsiteで販売中。FANZA予告公開中。",
    description: {"ja": "海の見えるテラスから、花咲く小道、砂浜、夕暮れの桟橋へ。黒髪の彼女と過ごす夏の海辺の一日を描いた、全338枚の4K AI生成CG集です。", "en": "From a seaside terrace to a flower-lined path, a sandy beach and a pier at dusk, 338 AI-generated 4K illustrations follow a summer day with your black-haired girlfriend.", "zh": "从海景露台经过鲜花小径和沙滩，来到黄昏的码头。全338张4K AI生成插画描绘了与黑发女友共度的夏日海边时光。", "ko": "바다가 보이는 테라스에서 꽃길과 모래사장을 지나 해 질 녘 부두까지. 흑발 여자친구와 함께하는 여름 바닷가의 하루를 담은 338장의 4K AI 생성 CG집입니다."},
    phases: ["海の見えるテラス", "花咲く小道", "砂浜", "夕暮れの桟橋"],
    tags: ["夏", "海辺", "黒髪"],
    previewStores: ["FANZA"],
    salesLinks: saleLinkTemplate,
    related: ["kurokami-kanojo-4", "kurokami-kanojo-3", "kurokami-kanojo-2"]
  },
  {
    id: "kurokami-kanojo-4",
    folder: "kurokami-kanojo-4",
    title: { ja: "黒髪少女を独り占め４ 京の景色、ふたりの余韻", en: "My Black-Haired Girlfriend, All to Myself 4 — Kyoto and the Echoes of Our Day", zh: "独占黑发少女 4 ～京都风景，两人的余韵～", ko: "흑발 소녀를 독차지 4 ～교토의 풍경, 두 사람의 여운～" },
    series: "彼女とふたりきり",
    cover: "0501_改修資料/kurokami-kanojo-4/cover.jpg",
    samples: [
      "0501_改修資料/kurokami-kanojo-4/samples/sample01.jpg",
      "0501_改修資料/kurokami-kanojo-4/samples/sample02.jpg",
      "0501_改修資料/kurokami-kanojo-4/samples/sample03.jpg",
      "0501_改修資料/kurokami-kanojo-4/samples/sample04.jpg"
    ],
    count: "319枚",
    format: "AI生成CG / JPEG / 3185×4096px（4K）",
    focus: "京都 / ポニーテール / ふたりの時間",
    summary: "京都の小道から、木漏れ日が揺れるプール、ふたりで過ごす夜へ。黒髪の彼女の表情を全319枚の4K AI生成CGで描きます。",
    description: {
      ja: `京の小道から、ふたりで過ごす夜まで。

桜の小道や緑の参道を、黒髪の彼女と歩く京都の一日。
水面に光が揺れるプールでは、街歩きのときとはまた違う、くつろいだ表情を見せてくれます。

日が暮れ、舞台は静かなホテルへ。彼女がひとりで過ごすひとときから、恋人とふたりきりで過ごす夜へと続きます。
街で見せる笑顔も、そばにいる人だけが知る表情も。京の景色から夜の余韻まで、全319枚の4K CGに収めました。`,
      en: `From Kyoto’s quiet lanes to a night spent together.

Follow her along cherry blossom paths and leafy temple approaches. Later, by the pool, light flickers on the water as she shows a more relaxed side.

After dusk, the setting shifts to a quiet hotel, from a moment to herself to an evening shared with her partner. The 319 illustrations follow her expressions as the day unfolds.`,
      zh: `从京都小径，到两人共度的夜晚。

与黑发女主走过樱花小径和绿意盎然的参道。泳池水光摇曳，她露出了与街头漫步时不同的放松神情。

天色渐暗，场景转到一间安静的酒店。故事从她独处的片刻，延续到与恋人共度的夜晚。全319张插画记录了她随时间与景色变化的神情。`,
      ko: `교토의 골목길에서 둘이 함께 보내는 밤까지.

흑발의 그녀와 함께 벚꽃이 핀 오솔길과 녹음이 우거진 참배길을 걷습니다. 물 위로 빛이 일렁이는 수영장에서는 거리를 걸을 때와는 다른 편안한 표정을 보여 줍니다.

해가 지면 무대는 조용한 호텔로 옮겨 갑니다. 그녀가 혼자 보내는 잠깐의 여유에서 연인과 함께하는 밤으로 이어집니다. 풍경과 시간에 따라 달라지는 그녀의 표정을 319장의 일러스트에 담았습니다.`
    },
    phases: ["京巡り", "プール", "ホテルでのひとり時間", "恋人と過ごす夜"],
    tags: ["京都", "ポニーテール", "黒髪", "物語仕立て"],
    previewStores: ["FANZA"],
    salesLinks: saleLinkTemplate,
    related: ["kurokami-kanojo-3", "kurokami-kanojo-2", "kurokami-kanojo"]
  },
  {
    id: "kurokami-kanojo-3",
    folder: "kurokami-kanojo-3",
    title: {
      ja: "黒髪彼女を独り占め 3 ～もっと近くで、ふたりきり～",
      en: "My Black-Haired Girlfriend, All to Myself 3 — Closer Than Ever, Just the Two of Us",
      zh: "独占黑发女友 3 ～更近一些，只属于两人的时光～",
      ko: "흑발 여자친구를 독차지 3 ～더 가까이, 단둘이～"
    },
    series: "彼女とふたりきり",
    cover: "0501_改修資料/kurokami-kanojo-3/cover.jpg?v=20261030",
    samples: [
      "0501_改修資料/kurokami-kanojo-3/samples/sample01.jpg?v=20261030",
      "0501_改修資料/kurokami-kanojo-3/samples/sample02.jpg?v=20261030",
      "0501_改修資料/kurokami-kanojo-3/samples/sample03.jpg?v=20261030",
      "0501_改修資料/kurokami-kanojo-3/samples/sample04.jpg?v=20261030"
    ],
    count: "328枚",
    format: "本編328枚 / 4K JPG",
    focus: "黒髪ボブ / 恋人目線 / さらに近づくふたり",
    summary: "黒髪ボブの彼女と過ごす、さらに甘く濃密な恋人時間。制服やネクタイシャツ姿から部屋着へ、ふたりの距離が限界まで近づいていく全328枚・4KのAI生成CG集です。DLsite・FANZAで販売中。",
    description: {
      ja: `黒髪がよく似合う、ピュアで少し無防備な彼女。ふとした瞬間に見せる無邪気な笑顔も、あなたをじっと見つめる潤んだ瞳も、今日もすべてあなただけのもの。

ふたりきりのお部屋で過ごす、甘く穏やかな日常。きちんとした制服やネクタイシャツ姿から、リラックスした部屋着やキャミソール姿へ。少しずつ重なる視線と触れ合う肌に、ふたりの距離は限界まで近づいていきます。

日常のさりげない仕草から、熱を帯びた甘い吐息まで。彼女の愛おしい素顔と深まる魅力を心ゆくまでひとり占めできる、全328枚・4K JPGのAI生成CG集です。DLsite・FANZAで販売中です。`,
      en: `She is pure, a little unguarded, and perfectly suited to her black bob. Every innocent smile and every dewy-eyed glance is yours alone.

Spend a sweet, peaceful day together in private. Her outfits shift from a neat uniform and tie shirt to relaxed roomwear and camisoles as your gazes meet and the distance between you disappears.

From casual everyday gestures to warm, breathless expressions, this 328-image 4K JPG AI-generated CG collection lets you enjoy every lovable side of her. Now on sale at DLsite and FANZA.`,
      zh: `她留着非常适合自己的黑色短发，纯真而略显毫无防备。偶然流露的天真笑容，以及凝视着你的湿润眼眸，今天也全部只属于你。

在只有两人的房间里，度过甜蜜而平静的日常。从端庄的制服与领带衬衫，到放松的居家服和吊带装，视线逐渐交汇，肌肤渐渐靠近，两人的距离也不断缩短。

从日常中不经意的动作，到带着热度的甜蜜吐息。本篇共328张，全部以4K JPG收录，让你尽情独占她惹人怜爱的真实模样与不断加深的魅力。现已在DLsite和FANZA发售。`,
      ko: `검은 단발머리가 잘 어울리는 순수하고 조금은 무방비한 그녀. 문득 보이는 천진한 미소도, 당신을 바라보는 촉촉한 눈빛도 오늘은 모두 당신만의 것입니다.

둘만의 방에서 보내는 달콤하고 평온한 일상. 단정한 교복과 넥타이 셔츠 차림에서 편안한 실내복과 캐미솔 차림으로 바뀌며, 시선과 피부가 가까워질수록 두 사람의 거리는 한계까지 좁혀집니다.

일상의 사소한 몸짓부터 열기를 머금은 달콤한 숨결까지. 사랑스러운 본모습과 깊어지는 매력을 마음껏 독차지할 수 있는 328장·4K JPG AI 생성 CG집입니다. DLsite와 FANZA에서 판매 중입니다.`
    },
    phases: ["日常", "制服", "部屋着", "ふたりきり", "もっと近くで"],
    tags: ["黒髪ボブ", "恋人", "制服", "部屋着", "恋人目線", "4K"],
    salesLinks: saleLinkTemplate,
    related: ["kurokami-kanojo-2", "kurokami-kanojo", "summer-schoolday"]
  },
  {
    id: "kurokami-kanojo-2",
    folder: "kurokami-kanojo-2",
    title: {
      ja: "黒髪彼女を独り占め 2 ～素顔のままの、ふたりきり～",
      en: "My Black-Haired Girlfriend, All to Myself 2",
      zh: "独占黑发女友 2 ～最真实的她，只属于你～",
      ko: "흑발 여자친구를 독차지 2 ～꾸밈없는 모습으로, 단둘이～"
    },
    series: "彼女とふたりきり",
    cover: "0501_改修資料/kurokami-kanojo-2/cover.jpg?v=20261022",
    samples: [
      "0501_改修資料/kurokami-kanojo-2/samples/sample01.jpg?v=20261022",
      "0501_改修資料/kurokami-kanojo-2/samples/sample02.jpg?v=20261022",
      "0501_改修資料/kurokami-kanojo-2/samples/sample03.jpg?v=20261022",
      "0501_改修資料/kurokami-kanojo-2/samples/sample04.jpg?v=20261022",
      "0501_改修資料/kurokami-kanojo-2/samples/sample05.jpg?v=20261022",
      "0501_改修資料/kurokami-kanojo-2/samples/sample06.jpg?v=20261022",
      "0501_改修資料/kurokami-kanojo-2/samples/sample07.jpg?v=20261022"
    ],
    count: "340枚",
    format: "本編340枚 / 4K JPG",
    focus: "黒髪ボブ / 恋人目線 / 日常から親密な時間へ",
    summary: "黒髪ボブの彼女と過ごす、ふたりきりの特別な一日。日常の笑顔から少しずつ距離が近づく流れを描いた、全340枚・4KのAI生成CG集です。DLsite・FANZAで販売中。",
    description: {
      ja: `黒髪ボブの彼女と紡ぐ、ふたりきりの特別な一日。

私服や制服、パーカー姿でのデートや散歩から始まり、お部屋に戻ってふたりきりになるまで、少しずつ距離が近づいていく流れを描きます。自然な笑顔、上目遣い、リラックスした部屋着姿など、恋人目線ならではの親密さを楽しめる構成です。

可愛らしい日常も、誰にも見せない愛らしい姿も、すべてあなただけのもの。本編340枚、すべて4K JPGで収録したAI生成CG集です。DLsite・FANZAで販売中です。`,
      en: `A special day alone with your black-haired, bob-cut girlfriend.

The story begins with dates and walks in casual clothes, uniforms, hoodies, and T-shirts, then follows the two of you home as the distance between you gradually closes. Natural smiles, upward glances, and relaxed roomwear create the intimacy of a girlfriend seen from her partner's point of view.

Her adorable everyday side and the expressions she shows no one else are all yours. This AI-generated CG collection contains 340 images, all supplied as 4K JPG files. Now on sale at DLsite and FANZA.`,
      zh: `与黑色短发女友共同度过，只属于两人的特别一天。

从便服、制服、连帽衫与T恤造型下的约会和散步开始，一直到回到房间、只剩彼此，距离一点点拉近。自然的笑容、仰望的目光与放松的居家服姿态，组成充满恋人视角亲密感的画面。

可爱的日常，以及只让你看到的表情，全部只属于你。本篇共340张，全部以4K JPG收录。现已在DLsite和FANZA发售。`,
      ko: `검은 단발머리 여자친구와 단둘이 보내는 특별한 하루.

사복과 교복, 후드와 티셔츠 차림으로 즐기는 데이트와 산책에서 시작해, 방으로 돌아와 둘만 남기까지 거리가 조금씩 가까워지는 흐름을 담았습니다. 자연스러운 미소와 올려다보는 눈빛, 편안한 실내복 차림에서 연인의 시선으로 느끼는 친밀함을 즐길 수 있습니다.

사랑스러운 일상도, 누구에게도 보여 주지 않는 모습도 모두 당신만의 것. 본편 340장을 모두 4K JPG로 수록한 AI 생성 CG집입니다. DLsite와 FANZA에서 판매 중입니다.`
    },
    phases: ["日常", "デート", "ふたりきり", "近づく距離", "素顔の彼女"],
    tags: ["黒髪ボブ", "恋人", "制服", "部屋着", "日常", "4K"],
    salesLinks: saleLinkTemplate,
    related: ["kurokami-kanojo", "summer-schoolday", "satogaeri"]
  },
  {
    id: "pink-haired-idol-encore",
    folder: "pink-haired-idol-encore",
    title: { ja: "桃髪アイドルとふたりきりのアンコール" },
    series: "桃髪アイドル",
    cover: "0501_改修資料/pink-haired-idol-encore/cover.jpg?v=20260929",
    samples: [
      "0501_改修資料/pink-haired-idol-encore/samples/sample01.jpg?v=20260929",
      "0501_改修資料/pink-haired-idol-encore/samples/sample02.jpg?v=20260929",
      "0501_改修資料/pink-haired-idol-encore/samples/sample03.jpg?v=20260929",
      "0501_改修資料/pink-haired-idol-encore/samples/sample04.jpg?v=20260929",
      "0501_改修資料/pink-haired-idol-encore/samples/sample05.jpg?v=20260929",
      "0501_改修資料/pink-haired-idol-encore/samples/sample06.jpg?v=20260929",
      "0501_改修資料/pink-haired-idol-encore/samples/sample07.jpg?v=20260929",
      "0501_改修資料/pink-haired-idol-encore/samples/sample08.jpg?v=20260929",
      "0501_改修資料/pink-haired-idol-encore/samples/sample09.jpg?v=20260929",
      "0501_改修資料/pink-haired-idol-encore/samples/sample10.jpg?v=20260929"
    ],
    count: "460枚",
    format: "59衣装 / 本編460枚 / 体験版225枚",
    focus: "桃髪アイドル / ステージ / 多彩な衣装と表情",
    summary: "59の衣装、ひとりの彼女。ステージで輝く桃髪アイドルの笑顔と照れた表情を集めた、本編460枚・長辺4KのAI生成CG集。体験版225枚を公開。FANZA・DLsiteで販売中です。",
    description: {
      ja: `59の衣装、ひとりの彼女。
ステージで輝く桃髪アイドルを、今夜はすぐそばで。

華やかな衣装で歌う姿、まっすぐな笑顔、ふと見せる照れた表情。ドレスや和装など、59の衣装に彩られた彼女の魅力を集めました。ステージや親密な場面まで収録した、桃髪アイドルが主役のAI生成CG集です。

本編は460枚。すべて長辺4KのJPG画像で収録しています。まずは225枚の体験版で、絵柄や表情、衣装の雰囲気をお楽しみください。FANZA・DLsiteで販売中です。`,
      en: `59 outfits, one idol.
Tonight, the pink-haired idol shining on stage is right beside you.

Her performances in glamorous costumes, bright smiles, and bashful expressions are brought together across 59 outfits, including dresses and Japanese-inspired looks. This AI-generated CG collection follows the pink-haired idol from the stage to more intimate moments.

The main collection contains 460 long-edge 4K JPG images. A 225-image trial lets you preview the artwork, expressions, and costume variety. Now available on FANZA and DLsite.`,
      zh: `59套服装，一位偶像。
今晚，在近距离感受舞台上闪耀的桃发偶像。

华丽服装下的歌唱身姿、率真的笑容，以及偶尔流露的羞涩表情。作品汇集礼服、和装等59套造型，记录桃发偶像从舞台到亲密场景的多彩魅力。

本篇共460张，全部以长边4K的JPG图片收录。可先通过225张体验版确认画风、表情与服装氛围。现已在FANZA和DLsite发售。`,
      ko: `59벌의 의상, 한 명의 아이돌.
무대에서 빛나는 분홍 머리 아이돌을 오늘 밤 바로 곁에서 만나 보세요.

화려한 의상으로 노래하는 모습, 환한 미소, 문득 드러나는 수줍은 표정. 드레스와 일본풍 의상 등 59벌의 모습으로 그녀의 매력을 담았습니다. 무대부터 친밀한 장면까지 분홍 머리 아이돌을 중심으로 구성한 AI 생성 CG집입니다.

본편은 총 460장으로, 모두 긴 변 4K JPG 이미지입니다. 225장 체험판에서 그림체와 표정, 다양한 의상의 분위기를 먼저 확인할 수 있습니다. FANZA・DLsite에서 판매 중입니다.`
    },
    phases: ["ステージ", "59の衣装", "笑顔", "照れた表情", "ふたりきりのアンコール"],
    tags: ["桃髪", "アイドル", "59衣装", "ステージ", "表情", "長辺4K"],
    salesLinks: saleLinkTemplate,
    related: ["momoiro-baito", "kurokami-kanojo", "summer-schoolday"]
  },
  {
    id: "kurokami-kanojo",
    folder: "kurokami-kanojo",
    title: { ja: "黒髪彼女を独り占め" },
    series: "彼女とふたりきり",
    cover: "0501_改修資料/kurokami-kanojo/cover.jpg?v=20260923",
    samples: [
      "0501_改修資料/kurokami-kanojo/samples/sample01.jpg?v=20260929",
      "0501_改修資料/kurokami-kanojo/samples/sample02.jpg?v=20260929",
      "0501_改修資料/kurokami-kanojo/samples/sample03.jpg?v=20260929",
      "0501_改修資料/kurokami-kanojo/samples/sample04.jpg?v=20260929",
      "0501_改修資料/kurokami-kanojo/samples/sample05.jpg?v=20260929",
      "0501_改修資料/kurokami-kanojo/samples/sample06.jpg?v=20260929",
      "0501_改修資料/kurokami-kanojo/samples/sample07.jpg?v=20260929",
      "0501_改修資料/kurokami-kanojo/samples/sample08.jpg?v=20260929",
      "0501_改修資料/kurokami-kanojo/samples/sample09.jpg?v=20260929",
      "0501_改修資料/kurokami-kanojo/samples/sample10.jpg?v=20260929"
    ],
    count: "311枚",
    format: "日常 → ふたりきり → 近づく距離",
    focus: "黒髪ショート / 彼女感 / 物語仕立て",
    summary: "黒髪の彼女とふたりきりで過ごす時間を、日常から少しずつ距離が近づいていく流れで描いた全311枚のAI生成CG集。FANZA・DLsite・Anibornで販売中。",
    description: {
      ja: `黒髪の彼女とふたりきりで過ごす時間を描いた、全311枚のAI生成CG集です。

街歩きの自然な表情や何気ない日常から、ふたりだけの時間へ。少しずつ距離が近づき、彼女の雰囲気が変わっていく流れを、物語を読み進めるように楽しめる構成にしています。

短い黒髪、やわらかな表情、身近な彼女らしさを軸に、日常の空気と親密な場面のコントラストをまとめました。FANZA・DLsite・Anibornで販売中です。`,
      en: `A 311-image AI-generated CG collection centered on private moments with a black-haired girlfriend.

The sequence moves from natural expressions during an everyday walk into time shared by the two of you. Her mood gradually changes as the distance closes, creating a story-like flow from one scene to the next.

Short black hair, gentle expressions, and a familiar girlfriend-like presence shape the collection. Now available on FANZA, DLsite, and Aniborn.`,
      zh: `这是一部收录311张图片的AI生成CG集，描绘与黑发女友独处的时光。

从街头散步时自然的表情和日常片段，到只属于两人的时间。随着距离一点点拉近，她的氛围也逐渐变化，整体以如同阅读故事般的流程编排。

作品以黑色短发、柔和表情与亲近的女友感为核心，展现日常空气与亲密场景之间的对比。现已在FANZA、DLsite与Aniborn发售。`,
      ko: `흑발 여자친구와 단둘이 보내는 시간을 담은 311장 구성의 AI 생성 CG집입니다.

거리 산책에서 보이는 자연스러운 표정과 평범한 일상에서 시작해, 둘만의 시간으로 이어집니다. 거리가 조금씩 가까워지며 그녀의 분위기가 달라지는 흐름을 이야기처럼 감상할 수 있도록 구성했습니다.

짧은 흑발, 부드러운 표정, 친근한 여자친구의 느낌을 중심으로 일상의 공기와 친밀한 장면의 대비를 담았습니다. FANZA・DLsite・Aniborn에서 판매 중입니다.`
    },
    phases: ["日常", "街歩き", "ふたりきり", "近づく距離"],
    tags: ["黒髪", "ショートヘア", "彼女感", "日常", "物語仕立て"],
    salesLinks: saleLinkTemplate,
    related: ["summer-schoolday", "satogaeri", "kinpatsu-miko-isekai"]
  }
];

const salesByWorkId = {
  "kurokami-kanojo-1-2": {
    FANZA: "https://www.dmm.co.jp/dc/doujin/-/detail/=/cid=d_853156/",
    DLsite: "https://dlaf.jp/aix/dlaf/=/t/s/link/work/aid/esunamura/id/RJ01771073.html"
  },
  "kurokami-kanojo-5": {"DLsite": "https://dlaf.jp/aix/dlaf/=/t/s/link/work/aid/esunamura/id/RJ01804979.html", "FANZA": "https://www.dmm.co.jp/dc/doujin/-/detail/=/cid=d_875377/"},
  "kurokami-kanojo-4": {
    FANZA: "https://www.dmm.co.jp/dc/doujin/-/detail/=/cid=d_855285/",
    DLsite: "https://dlaf.jp/aix/dlaf/=/t/s/link/work/aid/esunamura/id/RJ01773947.html"
  },
  "kurokami-kanojo-3": {
    FANZA: "https://www.dmm.co.jp/dc/doujin/-/detail/=/cid=d_844377/",
    DLsite: "https://dlaf.jp/aix/dlaf/=/t/s/link/work/aid/esunamura/id/RJ01755868.html"
  },
  "kurokami-kanojo-2": {
    FANZA: "https://www.dmm.co.jp/dc/doujin/-/detail/=/cid=d_839231/",
    DLsite: "https://dlaf.jp/aix/dlaf/=/t/s/link/work/aid/esunamura/id/RJ01748389.html"
  },
  "omorashi-sankei": {
    DiGiket: "https://www.digiket.com/work/show/_data/ID=ITM0337987/AFID=esunamura/",
  },
  "setouchi-omorashi": {
    FANZA: "https://www.dmm.co.jp/dc/doujin/-/detail/=/cid=d_745411/",
    DLsite: "https://dlaf.jp/aix/dlaf/=/t/n/link/work/aid/esunamura/id/RJ01591984.html",
    Aniborn: "https://aniborn.com/ja/s/c3479669-23c9-4236-a771-0a9ac78cecc2"
  },
  "eroboxin-4649": {
    FANZA: "https://www.dmm.co.jp/dc/doujin/-/detail/=/cid=d_758170/",
    DLsite: "https://dlaf.jp/aix/dlaf/=/t/n/link/work/aid/esunamura/id/RJ01612902.html",
    Aniborn: "https://aniborn.com/ja/s/989fda92-21f4-49b3-bf70-8cb7adc2dd61",
    DiGiket: "https://www.digiket.com/work/show/_data/ID=ITM0337471/AFID=esunamura/"
  },
  "eroboxin-akane": {
    FANZA: "https://www.dmm.co.jp/dc/doujin/-/detail/=/cid=d_763759/",
    DLsite: "https://dlaf.jp/aix/dlaf/=/t/n/link/work/aid/esunamura/id/RJ01622810.html",
    Aniborn: "https://aniborn.com/ja/s/7073b5d6-4b35-4c77-a0d5-eefb11932083",
    DiGiket: "https://www.digiket.com/work/show/_data/ID=ITM0337472/AFID=esunamura/"
  },
  "shizuku-record": {
    DLsite: "https://dlaf.jp/aix/dlaf/=/t/n/link/work/aid/esunamura/id/RJ01604402.html",
    Aniborn: "https://aniborn.com/ja/s/4713754c-96db-405c-aa16-d6abfc873421"
  },
  hikagami: {
    FANZA: "https://www.dmm.co.jp/dc/doujin/-/detail/=/cid=d_744243/",
    Aniborn: "https://aniborn.com/ja/s/d76883e7-c094-465c-9874-2afb7379e2f0"
  },
  "hikagami-school": {
    FANZA: "https://www.dmm.co.jp/dc/doujin/-/detail/=/cid=d_772274/",
    DLsite: "https://dlaf.jp/aix/dlaf/=/t/n/link/work/aid/esunamura/id/RJ01628452.html",
    Aniborn: "https://aniborn.com/ja/s/f4785b95-8fb8-4330-a96e-5487eaf39887"
  },
  "kinpatsu-miko": {
    FANZA: "https://www.dmm.co.jp/dc/doujin/-/detail/=/cid=d_746695/",
    DLsite: "https://dlaf.jp/aix/dlaf/=/t/n/link/work/aid/esunamura/id/RJ01591986.html",
    Aniborn: "https://aniborn.com/ja/s/b2709d2b-7b6d-4156-9e75-cd6f7c6686d2",
    DiGiket: "https://www.digiket.com/work/show/_data/ID=ITM0337791/AFID=esunamura/"
  },
  "ancient-capital-beauty": {
    FANZA: "https://www.dmm.co.jp/dc/doujin/-/detail/=/cid=d_743522/",
    Aniborn: "https://aniborn.com/ja/s/024ed546-b71b-4cda-afa4-5d2548f86dbd"
  },
  "momoiro-baito": {
    FANZA: "https://www.dmm.co.jp/dc/doujin/-/detail/=/cid=d_751890/",
    DLsite: "https://dlaf.jp/aix/dlaf/=/t/n/link/work/aid/esunamura/id/RJ01601145.html",
    Aniborn: "https://aniborn.com/ja/s/ddd231f2-060b-4f1c-a8af-f197c89f5073",
    DiGiket: "https://www.digiket.com/work/show/_data/ID=ITM0337792/AFID=esunamura/"
  },
  satogaeri: {
    FANZA: "https://www.dmm.co.jp/dc/doujin/-/detail/=/cid=d_741847/",
    DLsite: "https://dlaf.jp/aix/dlaf/=/t/s/link/work/aid/esunamura/id/RJ01783488.html",
    Aniborn: "https://aniborn.com/ja/s/361fdc2f-feb2-4de2-b4a6-e6f94807f074"
  },
  gokujiri: {
    DLsite: "https://dlaf.jp/aix/dlaf/=/t/n/link/work/aid/esunamura/id/RJ01605513.html",
    Aniborn: "https://aniborn.com/ja/s/d2adcab1-91eb-491d-b1d8-0133e0c9b04e"
  },
  "okinawa-soso": {
    Aniborn: "https://aniborn.com/ja/p/f2af63ce-b2f8-4c6d-ad0b-8340319531c4"
  },
  "hokkaido-omorashi": {
    FANZA: "https://www.dmm.co.jp/dc/doujin/-/detail/=/cid=d_745765/",
    DLsite: "https://dlaf.jp/aix/dlaf/=/t/n/link/work/aid/esunamura/id/RJ01591976.html",
    Aniborn: "https://aniborn.com/ja/p/2cbff6cf-bb88-4a78-8af0-cb43c5227164"
  },
  "kinpatsu-miko-isekai": {
    FANZA: "https://www.dmm.co.jp/dc/doujin/-/detail/=/cid=d_784862/",
    DLsite: "https://dlaf.jp/aix/dlaf/=/t/n/link/work/aid/esunamura/id/RJ01658559.html",
    Aniborn: "https://aniborn.com/ja/p/fcea3420-06fc-4a52-b3ff-1cf4343f588b"
  },
  "summer-schoolday": {
    FANZA: "https://www.dmm.co.jp/dc/doujin/-/detail/=/cid=d_796353/",
    DLsite: "https://dlaf.jp/aix/dlaf/=/t/n/link/work/aid/esunamura/id/RJ01677590.html",
    Aniborn: "https://aniborn.com/ja/p/8b9b037a-07e6-4954-8972-866bcb6e7237?rating=all",
    DiGiket: "https://www.digiket.com/work/show/_data/ID=ITM0344449/AFID=esunamura/"
  },
  "pink-haired-idol-encore": {
    FANZA: "https://www.dmm.co.jp/dc/doujin/-/detail/=/cid=d_828545/",
    DLsite: "https://dlaf.jp/aix/dlaf/=/t/s/link/work/aid/esunamura/id/RJ01730991.html"
  },
  "kurokami-kanojo": {
    FANZA: "https://www.dmm.co.jp/dc/doujin/-/detail/=/cid=d_823900/",
    DLsite: "https://dlaf.jp/aix/dlaf/=/t/s/link/work/aid/esunamura/id/RJ01723984.html",
    Aniborn: "https://aniborn.com/ja/p/f0afb5ad-dfd7-4de6-854a-522e7f1c265d?rating=all"
  }
};

works.forEach((work) => {
  const sales = salesByWorkId[work.id];
  if (!sales) return;
  const priority = ["FANZA", "DLsite", "DiGiket", "BOOTH", "Aniborn"];
  work.salesLinks = priority
    .filter((label) => sales[label])
    .map((label) => ({ label, url: sales[label] }));
});

window.archiveData = { works, siteCopy };
