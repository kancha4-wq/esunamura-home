const works = [
  {
    title: { ja: "里帰り / Satogaeri", en: "Satogaeri / 里帰り" },
    slug: "satogaeri",
    promotedStore: "DLsite",
    image: "images/01_里帰り.jpg",
    thumbnail: "images/optimized/01_里帰り-thumb.jpg",
    imageWidth: 1750,
    imageHeight: 1225,
    links: {
      FANZA: "https://www.dmm.co.jp/dc/doujin/-/detail/=/cid=d_741847/",
      DLsite: "https://dlaf.jp/aix/dlaf/=/t/s/link/work/aid/esunamura/id/RJ01783488.html",
      Aniborn: "https://aniborn.com/ja/s/361fdc2f-feb2-4de2-b4a6-e6f94807f074"
    }
  },
  {
    title: { ja: "古都美人 / Ancient Capital Beauty", en: "Ancient Capital Beauty / 古都美人" },
    slug: "ancient-capital-beauty",
    image: "images/02_古都美人.jpg",
    thumbnail: "images/optimized/02_古都美人-thumb.jpg",
    imageWidth: 4096,
    imageHeight: 2872,
    links: {
      FANZA: "https://www.dmm.co.jp/dc/doujin/-/detail/=/cid=d_743522/",
      Aniborn: "https://aniborn.com/ja/s/024ed546-b71b-4cda-afa4-5d2548f86dbd"
    }
  },
  {
    title: { ja: "ひかがみ / Hikagami", en: "Hikagami / ひかがみ" },
    slug: "hikagami",
    image: "images/03_ひかがみ.png",
    thumbnail: "images/optimized/03_ひかがみ-thumb.jpg",
    imageWidth: 1000,
    imageHeight: 700,
    links: {
      FANZA: "https://www.dmm.co.jp/dc/doujin/-/detail/=/cid=d_744243/",
      Aniborn: "https://aniborn.com/ja/s/d76883e7-c094-465c-9874-2afb7379e2f0"
    }
  },
  {
    title: { ja: "瀬戸内おもらし紀行 / Setouchi Omorashi Journey", en: "Setouchi Omorashi Journey / 瀬戸内おもらし紀行" },
    slug: "setouchi-omorashi-journey",
    image: "images/04_瀬戸内おもらし紀行.png",
    thumbnail: "images/optimized/04_瀬戸内おもらし紀行-thumb.jpg",
    imageWidth: 1000,
    imageHeight: 700,
    links: {
      FANZA: "https://www.dmm.co.jp/dc/doujin/-/detail/=/cid=d_745411/",
      DLsite: "https://dlaf.jp/aix/dlaf/=/t/n/link/work/aid/esunamura/id/RJ01591984.html",
      Aniborn: "https://aniborn.com/ja/s/c3479669-23c9-4236-a771-0a9ac78cecc2"
    }
  },
  {
    title: { ja: "北海道おもらし紀行 / Hokkaido Omorashi Journey", en: "Hokkaido Omorashi Journey / 北海道おもらし紀行" },
    slug: "hokkaido-omorashi-journey",
    image: "images/05_北海道おもらし紀行.jpg",
    thumbnail: "images/optimized/05_北海道おもらし紀行-thumb.jpg",
    imageWidth: 1260,
    imageHeight: 945,
    links: {
      FANZA: "https://www.dmm.co.jp/dc/doujin/-/detail/=/cid=d_745765/",
      DLsite: "https://dlaf.jp/aix/dlaf/=/t/n/link/work/aid/esunamura/id/RJ01591976.html",
      Aniborn: "https://aniborn.com/ja/p/2cbff6cf-bb88-4a78-8af0-cb43c5227164"
    }
  },
  {
    title: { ja: "金髪巫女 / Blonde Shrine Maiden", en: "Blonde Shrine Maiden / 金髪巫女" },
    slug: "blonde-shrine-maiden",
    image: "images/06_金髪巫女.jpg",
    thumbnail: "images/optimized/06_金髪巫女-thumb.jpg",
    imageWidth: 1375,
    imageHeight: 963,
    links: {
      FANZA: "https://www.dmm.co.jp/dc/doujin/-/detail/=/cid=d_746695/",
      DLsite: "https://dlaf.jp/aix/dlaf/=/t/n/link/work/aid/esunamura/id/RJ01591986.html",
      Aniborn: "https://aniborn.com/ja/s/b2709d2b-7b6d-4156-9e75-cd6f7c6686d2",
      DiGiket: "https://www.digiket.com/work/show/_data/ID=ITM0337791/AFID=esunamura/"
    }
  },
  {
    title: { ja: "ごくじり / Gokujiri", en: "Gokujiri / ごくじり" },
    slug: "gokujiri",
    image: "images/07_ごくじり.jpg",
    thumbnail: "images/optimized/07_ごくじり-thumb.jpg",
    imageWidth: 2048,
    imageHeight: 1536,
    links: {
      DLsite: "https://dlaf.jp/aix/dlaf/=/t/n/link/work/aid/esunamura/id/RJ01605513.html",
      Aniborn: "https://aniborn.com/ja/s/d2adcab1-91eb-491d-b1d8-0133e0c9b04e"
    }
  },
  {
    title: { ja: "沖縄ちゅらさん粗相 / Okinawa Churasan Accident", en: "Okinawa Churasan Accident / 沖縄ちゅらさん粗相" },
    slug: "okinawa-churasan-accident",
    image: "images/08_沖縄ちゅらさん粗相.jpg",
    thumbnail: "images/optimized/08_沖縄ちゅらさん粗相-thumb.jpg",
    imageWidth: 2867,
    imageHeight: 2867,
    links: {
      Aniborn: "https://aniborn.com/ja/p/f2af63ce-b2f8-4c6d-ad0b-8340319531c4"
    }
  },
  {
    title: { ja: "桃色バイト / Pink Part-Time Job", en: "Pink Part-Time Job / 桃色バイト" },
    slug: "pink-part-time-job",
    image: "images/09_桃色バイト.jpg",
    thumbnail: "images/optimized/09_桃色バイト-thumb.jpg",
    imageWidth: 1750,
    imageHeight: 1225,
    links: {
      FANZA: "https://www.dmm.co.jp/dc/doujin/-/detail/=/cid=d_751890/",
      DLsite: "https://dlaf.jp/aix/dlaf/=/t/n/link/work/aid/esunamura/id/RJ01601145.html",
      Aniborn: "https://aniborn.com/ja/s/ddd231f2-060b-4f1c-a8af-f197c89f5073",
      DiGiket: "https://www.digiket.com/work/show/_data/ID=ITM0337792/AFID=esunamura/"
    }
  },
  {
    title: { ja: "しずくの記録 / Shizuku no Kiroku", en: "Shizuku no Kiroku / しずくの記録" },
    slug: "shizuku-no-kiroku",
    image: "images/10_しずくの記録.jpg",
    thumbnail: "images/optimized/10_しずくの記録-thumb.jpg",
    imageWidth: 1000,
    imageHeight: 700,
    links: {
      DLsite: "https://dlaf.jp/aix/dlaf/=/t/n/link/work/aid/esunamura/id/RJ01604402.html",
      Aniborn: "https://aniborn.com/ja/s/4713754c-96db-405c-aa16-d6abfc873421"
    }
  },
  {
    title: { ja: "ひかがみ 登校編 / Hikagami School Route", en: "Hikagami School Route / ひかがみ 登校編" },
    slug: "hikagami-school-route",
    image: "0501_改修資料/ひかがみ 登校編/1_表紙/thumbnail.jpg",
    thumbnail: "0501_改修資料/ひかがみ 登校編/1_表紙/thumbnail.jpg",
    imageWidth: 560,
    imageHeight: 420,
    links: {
      FANZA: "https://www.dmm.co.jp/dc/doujin/-/detail/=/cid=d_772274/",
      DLsite: "https://dlaf.jp/aix/dlaf/=/t/n/link/work/aid/esunamura/id/RJ01628452.html",
      Aniborn: "https://aniborn.com/ja/s/f4785b95-8fb8-4330-a96e-5487eaf39887"
    }
  },
  {
    title: { ja: "エロボキシン4649 / Erobokishin 4649", en: "Erobokishin 4649 / エロボキシン4649" },
    slug: "erobokishin-4649",
    image: "images/11_エロボキシン4649.jpg",
    thumbnail: "images/optimized/11_エロボキシン4649-thumb.jpg",
    imageWidth: 1260,
    imageHeight: 945,
    links: {
      FANZA: "https://www.dmm.co.jp/dc/doujin/-/detail/=/cid=d_758170/",
      DLsite: "https://dlaf.jp/aix/dlaf/=/t/n/link/work/aid/esunamura/id/RJ01612902.html",
      Aniborn: "https://aniborn.com/ja/s/989fda92-21f4-49b3-bf70-8cb7adc2dd61",
      DiGiket: "https://www.digiket.com/work/show/_data/ID=ITM0337471/AFID=esunamura/"
    }
  },
  {
    title: {
      ja: "AI制服・美脚イラスト集: 足裏と通学のアートコレクション",
      en: "AI Seifuku Bikyaku Illustration Collection: Sole and School Commute Art Collection"
    },
    slug: "kindle-seifuku-bikyaku",
    image: "images/12_kindle_seifuku_bikyaku.jpg",
    thumbnail: "images/optimized/12_kindle_seifuku_bikyaku-thumb.jpg",
    imageWidth: 2048,
    imageHeight: 3512,
    note: {
      ja: "AIイラスト集",
      en: "AI illustration collection"
    },
    links: {}
  },
  {
    title: { ja: "エロボキシン4649 あかね / Erobokishin 4649 Akane", en: "Erobokishin 4649 Akane / エロボキシン4649 あかね" },
    slug: "erobokishin-4649-akane",
    image: "images/13_エロボキシン4649_あかね.jpg",
    thumbnail: "images/optimized/13_エロボキシン4649_あかね-thumb.jpg",
    imageWidth: 1000,
    imageHeight: 1000,
    links: {
      FANZA: "https://www.dmm.co.jp/dc/doujin/-/detail/=/cid=d_763759/",
      DLsite: "https://dlaf.jp/aix/dlaf/=/t/n/link/work/aid/esunamura/id/RJ01622810.html",
      Aniborn: "https://aniborn.com/ja/s/7073b5d6-4b35-4c77-a0d5-eefb11932083",
      DiGiket: "https://www.digiket.com/work/show/_data/ID=ITM0337472/AFID=esunamura/"
    }
  },
  {
    title: { ja: "おもらし三景セット / Omorashi Three-Scenery Set", en: "Omorashi Three-Scenery Set / おもらし三景セット" },
    slug: "omorashi-sankei-set",
    image: "0501_改修資料/おもらし三景/1_表紙/表紙.png",
    thumbnail: "0501_改修資料/おもらし三景/1_表紙/表紙.png",
    imageWidth: 1000,
    imageHeight: 700,
    links: {
      DiGiket: "https://www.digiket.com/work/show/_data/ID=ITM0337987/AFID=esunamura/",
    }
  },
  {
    title: { ja: "金髪巫女、異世界へ / Blonde Shrine Maiden, To Another World", en: "Blonde Shrine Maiden, To Another World / 金髪巫女、異世界へ" },
    slug: "blonde-shrine-maiden-isekai",
    image: "0501_改修資料/kinpatsu-miko-isekai/thumb.jpg?v=448",
    thumbnail: "0501_改修資料/kinpatsu-miko-isekai/thumb.jpg?v=448",
    imageWidth: 560,
    imageHeight: 420,
    links: {
      FANZA: "https://www.dmm.co.jp/dc/doujin/-/detail/=/cid=d_784862/",
      DLsite: "https://dlaf.jp/aix/dlaf/=/t/n/link/work/aid/esunamura/id/RJ01658559.html",
      Aniborn: "https://aniborn.com/ja/p/fcea3420-06fc-4a52-b3ff-1cf4343f588b"
    }
  },
  {
    title: { ja: "誰も来ない登校日。～夕暮れまで、彼女とふたり～ / The Day No One Comes to School", en: "The Day No One Comes to School / 誰も来ない登校日。" },
    slug: "summer-schoolday",
    image: "0501_改修資料/summer-schoolday/thumb.jpg?v=20260720",
    thumbnail: "0501_改修資料/summer-schoolday/thumb.jpg?v=20260720",
    imageWidth: 560,
    imageHeight: 420,
    links: {
      FANZA: "https://www.dmm.co.jp/dc/doujin/-/detail/=/cid=d_796353/",
      DLsite: "https://dlaf.jp/aix/dlaf/=/t/n/link/work/aid/esunamura/id/RJ01677590.html",
      Aniborn: "https://aniborn.com/ja/p/8b9b037a-07e6-4954-8972-866bcb6e7237?rating=all",
      DiGiket: "https://www.digiket.com/work/show/_data/ID=ITM0344449/AFID=esunamura/"
    }
  },
  {
    title: { ja: "黒髪彼女を独り占め1-2 ふたりで紡ぐ、やさしい時間。", en: "My Black-Haired Girlfriend, All to Myself 1-2 — Gentle Moments Together", zh: "独占黑发女友 1-2 ～两人共织的温柔时光～", ko: "흑발 여자친구를 독차지 1-2 ～함께 엮는 다정한 시간～" },
    slug: "kurokami-kanojo-1-2",
    image: "assets/images/kurokami-kanojo-1-2/cover.jpg",
    imageWidth: 560,
    imageHeight: 420,
    links: {
      FANZA: "https://www.dmm.co.jp/dc/doujin/-/detail/=/cid=d_853156/",
      DLsite: "https://dlaf.jp/aix/dlaf/=/t/s/link/work/aid/esunamura/id/RJ01771073.html"
    }
  },
  {
    title: { ja: "黒髪少女を独り占め４ 京の景色、ふたりの余韻", en: "My Black-Haired Girlfriend, All to Myself 4 — Kyoto and the Echoes of Our Day", zh: "独占黑发少女 4 ～京都风景，两人的余韵～", ko: "흑발 소녀를 독차지 4 ～교토의 풍경, 두 사람의 여운～" },
    slug: "kurokami-kanojo-4",
    image: "0501_改修資料/kurokami-kanojo-4/thumb.jpg",
    imageWidth: 560,
    imageHeight: 420,
    links: { DLsite: "https://dlaf.jp/aix/dlaf/=/t/s/link/work/aid/esunamura/id/RJ01773947.html" }
  },
  {
    title: {
      ja: "黒髪彼女を独り占め 3 ～もっと近くで、ふたりきり～",
      en: "My Black-Haired Girlfriend, All to Myself 3 — Closer Than Ever, Just the Two of Us",
      zh: "独占黑发女友 3 ～更近一些，只属于两人的时光～",
      ko: "흑발 여자친구를 독차지 3 ～더 가까이, 단둘이～"
    },
    slug: "kurokami-kanojo-3",
    image: "0501_改修資料/kurokami-kanojo-3/cover.jpg?v=20261030",
    thumbnail: "0501_改修資料/kurokami-kanojo-3/cover.jpg?v=20261030",
    imageWidth: 560,
    imageHeight: 420,
    links: {
      FANZA: "https://www.dmm.co.jp/dc/doujin/-/detail/=/cid=d_844377/",
      DLsite: "https://dlaf.jp/aix/dlaf/=/t/s/link/work/aid/esunamura/id/RJ01755868.html"
    }
  },
  {
    title: { ja: "黒髪彼女を独り占め 2 ～素顔のままの、ふたりきり～", en: "My Black-Haired Girlfriend, All to Myself 2" },
    slug: "kurokami-kanojo-2",
    image: "0501_改修資料/kurokami-kanojo-2/hero.jpg?v=20261022",
    thumbnail: "0501_改修資料/kurokami-kanojo-2/cover.jpg?v=20261022",
    imageWidth: 1000,
    imageHeight: 1000,
    links: {
      FANZA: "https://www.dmm.co.jp/dc/doujin/-/detail/=/cid=d_839231/",
      DLsite: "https://dlaf.jp/aix/dlaf/=/t/s/link/work/aid/esunamura/id/RJ01748389.html"
    }
  },
  {
    title: { ja: "桃髪アイドルとふたりきりのアンコール", en: "Encore Alone with the Pink-Haired Idol" },
    slug: "pink-haired-idol-encore",
    image: "0501_改修資料/pink-haired-idol-encore/hero.jpg?v=20260929",
    thumbnail: "0501_改修資料/pink-haired-idol-encore/cover.jpg?v=20260929",
    imageWidth: 1000,
    imageHeight: 1000,
    links: {
      FANZA: "https://www.dmm.co.jp/dc/doujin/-/detail/=/cid=d_828545/",
      DLsite: "https://dlaf.jp/aix/dlaf/=/t/s/link/work/aid/esunamura/id/RJ01730991.html"
    }
  },
  {
    title: { ja: "黒髪彼女を独り占め", en: "My Black-Haired Girlfriend, All to Myself" },
    slug: "kurokami-kanojo",
    image: "0501_改修資料/kurokami-kanojo/cover.jpg?v=20260923",
    thumbnail: "0501_改修資料/kurokami-kanojo/cover.jpg?v=20260923",
    imageWidth: 933,
    imageHeight: 1200,
    links: {
      FANZA: "https://www.dmm.co.jp/dc/doujin/-/detail/=/cid=d_823900/",
      DLsite: "https://dlaf.jp/aix/dlaf/=/t/s/link/work/aid/esunamura/id/RJ01723984.html",
      Aniborn: "https://aniborn.com/ja/p/f0afb5ad-dfd7-4de6-854a-522e7f1c265d?rating=all"
    }
  },
  {
    title: { ja: "Fanart Select [R15]", en: "Fanart Select [R15]" },
    slug: "fanart-select-r15",
    image: "works/fanart-r15/img/cover.jpg",
    thumbnail: "works/fanart-r15/img/cover.jpg",
    imageWidth: 1220,
    imageHeight: 916,
    links: {}
  },
  {
    title: { ja: "Fanart Select [R]", en: "Fanart Select [R]" },
    slug: "fanart-select",
    image: "works/fanart/img/cover.jpg",
    thumbnail: "works/fanart/img/cover.jpg",
    imageWidth: 1220,
    imageHeight: 916,
    links: {}
  }
];

let currentLanguage = "ja";
const ageGateStorageKey = "esunamuraAgeGateAccepted";
const ageGateLeaveUrl = "https://www.google.com/";

const worksGrid = document.querySelector("#worksGrid");
const pickupGrid = document.querySelector("#pickupGrid");
const languageButtons = document.querySelectorAll(".lang-button");
const translatableNodes = document.querySelectorAll("[data-ja]");
const pathPrefix = document.body.dataset.pathPrefix || "";
const ageGateEnter = document.querySelector(".age-gate-enter");
const ageGateLeave = document.querySelector(".age-gate-leave");
const readingTabs = document.querySelectorAll("[data-reading-tab]");
const readingPanels = document.querySelectorAll("[data-reading-panel]");
const pixivTabs = document.querySelectorAll("[data-pixiv-tab]");
const pixivPanels = document.querySelectorAll("[data-pixiv-panel]");
const promptcomTabs = document.querySelectorAll("[data-promptcom-tab]");
const promptcomPanels = document.querySelectorAll("[data-promptcom-panel]");

const workDescriptions = {
  "kurokami-kanojo-1-2": { ja: "桜の小道や紫陽花の庭を巡り、黒髪ショートの彼女と京都で過ごす四季を描いた、全400枚の4K AI生成CG集です。FANZA・DLsiteで販売中。", en: "Explore Kyoto through the seasons with a short-haired, black-haired girlfriend, from cherry blossom lanes to hydrangea gardens, in 400 AI-generated 4K illustrations. Available on FANZA and DLsite.", zh: "从樱花小径到绣球花庭院，描绘与黑色短发女友在京都度过的四季。全400张4K AI生成CG。FANZA及DLsite发售中。", ko: "벚꽃이 핀 오솔길부터 수국 정원까지, 짧은 흑발의 여자친구와 교토에서 보내는 사계절을 담은 400장의 4K AI 생성 CG집입니다. FANZA와 DLsite에서 판매 중." },
  "kurokami-kanojo-4": { ja: "京都の小道から、木漏れ日が揺れるプール、ふたりで過ごす夜へ。黒髪の彼女の表情を全319枚の4K AI生成CGで描きます。DLsiteで販売中。FANZA予告公開中。", en: "From Kyoto’s quiet lanes to a sun-dappled pool and a night together, this collection follows her changing expressions across 319 AI-generated 4K illustrations. Available on DLsite. Coming soon on FANZA.", zh: "从京都小径到树影摇曳的泳池，再到两人共度的夜晚。全319张4K AI生成CG，描绘黑发女主随景色变化的神情。DLsite发售中。FANZA预告已公开。", ko: "교토의 골목길에서 햇살이 비치는 수영장을 지나 둘만의 밤으로. 풍경에 따라 달라지는 흑발 그녀의 표정을 319장의 4K AI 생성 CG에 담았습니다. DLsite 판매 중. FANZA 예고 공개 중." },
  "kurokami-kanojo-3": {
    ja: "黒髪ボブの彼女と過ごす、さらに甘く濃密な恋人時間。制服やネクタイシャツ姿から部屋着へ、ふたりの距離が限界まで近づいていく全328枚・4KのAI生成CG集です。DLsite・FANZAで販売中。",
    en: "An even sweeter, more intimate time alone with a black-haired, bob-cut girlfriend. A 328-image 4K AI-generated CG collection that moves from uniforms and tie shirts to relaxed roomwear as the two of you draw closer than ever. Now on sale at DLsite and FANZA.",
    zh: "与黑色短发女友共度更加甜蜜而亲密的恋人时光。从制服、领带衬衫到轻松的居家服，两人的距离不断拉近。全328张、4K AI生成CG集。现已在DLsite和FANZA发售。",
    ko: "검은 단발머리 여자친구와 보내는 한층 더 달콤하고 깊어진 연인 시간. 교복과 넥타이 셔츠 차림에서 편안한 실내복까지, 두 사람의 거리가 어느 때보다 가까워지는 328장·4K AI 생성 CG집입니다. DLsite와 FANZA에서 판매 중입니다."
  },
  "kurokami-kanojo-2": {
    ja: "黒髪ボブの彼女と過ごす、ふたりきりの特別な一日。日常の笑顔から少しずつ距離が近づく流れを描いた、全340枚・4KのAI生成CG集です。DLsite・FANZAで販売中。",
    en: "A special day alone with a black-haired bob-cut girlfriend. A 340-image 4K AI-generated CG collection moving from everyday smiles to increasingly intimate moments. Now on sale at DLsite and FANZA.",
    zh: "与黑色短发女友独处的特别一天。从日常笑容到逐渐拉近的距离，共340张4K AI生成CG。现已在DLsite和FANZA发售。",
    ko: "검은 단발머리 여자친구와 단둘이 보내는 특별한 하루. 일상의 미소에서 점차 가까워지는 순간까지 담은 340장·4K AI 생성 CG집입니다. DLsite와 FANZA에서 판매 중입니다."
  },
  "pink-haired-idol-encore": {
    ja: "59の衣装、ひとりの彼女。ステージで輝く桃髪アイドルの笑顔と照れた表情を集めた、本編460枚・長辺4KのAI生成CG集。体験版225枚を公開。FANZA・DLsiteで販売中です。",
    en: "59 outfits, one idol. A 460-image, long-edge 4K AI-generated CG collection capturing a pink-haired idol's radiant smile and bashful expressions. A 225-image trial is available. Now on sale at FANZA and DLsite.",
    zh: "59套服装，一位偶像。收录桃发偶像在舞台上的灿烂笑容与羞涩表情，共460张、长边4K的AI生成CG集。现已公开225张体验版，并于FANZA和DLsite发售。",
    ko: "59벌의 의상, 한 명의 아이돌. 무대에서 빛나는 분홍 머리 아이돌의 미소와 수줍은 표정을 담은 본편 460장·긴 변 4K AI 생성 CG집입니다. 체험판 225장을 공개했으며 FANZA・DLsite에서 판매 중입니다."
  },
  "kurokami-kanojo": {
    ja: "黒髪の彼女とふたりきりで過ごす時間を、日常から少しずつ距離が近づいていく流れで描いた全311枚のAI生成CG集。FANZA・DLsite・Anibornで販売中。",
    en: "A 311-image AI-generated CG collection following private moments with a black-haired girlfriend as everyday distance gradually becomes more intimate. Now available on FANZA, DLsite, and Aniborn.",
    zh: "描绘与黑发女友独处、从日常逐渐拉近距离的311张AI生成CG集。现已在FANZA、DLsite与Aniborn发售。",
    ko: "흑발 여자친구와 단둘이 보내며 일상의 거리가 점차 가까워지는 흐름을 담은 311장 AI 생성 CG집. FANZA・DLsite・Aniborn에서 판매 중입니다."
  },
  "blonde-shrine-maiden-isekai": {
    ja: "気がつくと見知らぬ異世界。灯りのともる宿での日常から街の探索、そして“災難”へ。物語仕立ての全448枚（本編300枚＋体験版148枚）の高解像度イラスト集。DLsiteで販売中（FANZA・Anibornでも配信）。",
    en: "A story-style isekai CG collection: from inn-side daily life to town exploration and an unavoidable calamity. 448 high-res images in total (300 main + 148 trial). On sale now at DLsite (also available on FANZA and Aniborn).",
    zh: "故事感异世界CG集：从旅店日常到街区探索，再到无法回避的“灾难”。全448张高分辨率（本篇300张＋体验版148张）。现已在 DLsite 发售（FANZA・Aniborn 亦有上架）。",
    ko: "이야기형 이세계 CG집: 여관에서의 일상부터 거리 탐색, 피할 수 없는 ‘재난’까지. 총 448장 고해상도(본편 300장＋체험판 148장). DLsite에서 판매 중(FANZA·Aniborn에서도 이용 가능)."
  },
  "satogaeri": {
    ja: "田舎の夏、幼馴染、覗き見感。帰省先で距離が少しずつ変わっていく流れを描く作品。",
    en: "A countryside summer story where distance with a childhood friend gradually changes.",
    zh: "乡下夏日、青梅竹马与窥视感。描绘归乡后距离逐渐变化的作品。",
    ko: "시골의 여름, 소꿉친구, 엿보는 듯한 시선. 귀향지에서 거리가 조금씩 변해가는 작품."
  },
  "ancient-capital-beauty": {
    ja: "古都の情景と和装美人を軸にした、しっとりした空気感の作品。",
    en: "A calm, atmospheric work built around ancient-city scenery and kimono beauty.",
    zh: "以古都景色与和装美人为核心，氛围沉静柔和的作品。",
    ko: "고도 풍경과 와복 미인을 중심으로 한 차분한 분위기의 작품."
  },
  "hikagami": {
    ja: "太ももから膝裏、ヒップラインへ視線が流れる、ひかがみフェチ特化のオムニバス。",
    en: "A hikagami-focused omnibus built around thighs, knee backs, and hip-line flow.",
    zh: "视线从大腿、膝后到臀线流动的膝后主题合集。",
    ko: "허벅지에서 오금, 힙라인으로 시선이 흐르는 오금 페티시 옴니버스."
  },
  "setouchi-omorashi-journey": {
    ja: "瀬戸内の坂道と港町を歩きながら、日常、我慢、決壊、放心へ進む主力アーカイブ作品。",
    en: "A Setouchi archive work moving from daily scenes to restraint, release, and afterglow.",
    zh: "在濑户内坡道与港町中，从日常、忍耐到崩溃与余韵的主力档案作品。",
    ko: "세토우치의 언덕길과 항구 마을을 배경으로 일상, 참음, 무너짐, 여운으로 이어지는 대표 아카이브 작품."
  },
  "hokkaido-omorashi-journey": {
    ja: "雪景色、温泉街、駅、雪道。冬の旅先で限界へ近づいていく旅行シチュエーション。",
    en: "A winter travel scenario through snow, inns, stations, and growing tension.",
    zh: "雪景、温泉街、车站与雪路。冬季旅途中逐渐逼近极限的情境作品。",
    ko: "설경, 온천 마을, 역, 눈길. 겨울 여행지에서 한계에 가까워지는 여행 시추에이션."
  },
  "omorashi-sankei-set": {
    ja: "北海道・瀬戸内・沖縄の地域テーマを各100枚ずつまとめた、旅情系おもらしCGセット。",
    en: "A 300-image travel-themed omorashi set collecting Hokkaido, Setouchi, and Okinawa scenes.",
    zh: "汇总北海道、濑户内、冲绳三个地域主题，各100张、共300张的旅情系失禁CG套装。",
    ko: "홋카이도, 세토우치, 오키나와 지역 테마를 각 100장씩 모은 총 300장 여행 정취 오모라시 CG 세트."
  },
  "blonde-shrine-maiden": {
    ja: "導入、催眠、理性崩壊、放心へ。和装と肌質感を重視した段階進行の作品。",
    en: "A phased shrine-maiden story moving through induction, hypnosis, collapse, and afterglow.",
    zh: "从导入、催眠到理性崩坏与失神。重视和装与肌肤质感的阶段式作品。",
    ko: "도입, 최면, 이성 붕괴, 멍한 여운으로 이어지는 와복과 피부 질감 중심의 단계 진행 작품."
  },
  "gokujiri": {
    ja: "密着感、圧迫感、ローアングル。ヒップラインと肉感を中心に再構成した特化作品。",
    en: "A close-contact hip-focused work emphasizing pressure, low angles, and physical texture.",
    zh: "强调贴近感、压迫感与低角度，以臀线和肉感为中心的特化作品。",
    ko: "밀착감, 압박감, 로우앵글. 힙라인과 육감을 중심으로 재구성한 특화 작품."
  },
  "okinawa-churasan-accident": {
    ja: "南国リゾートの明るい空気と、少しずつ限界へ追い込まれるギャップを描く作品。",
    en: "A tropical resort work built around bright scenery and rising tension.",
    zh: "描绘南国度假氛围与逐渐被逼近极限之间反差的作品。",
    ko: "남국 리조트의 밝은 분위기와 조금씩 한계로 몰리는 대비를 그린 작품."
  },
  "pink-part-time-job": {
    ja: "昼は沖縄リゾートの日常、夜はホテル密室。昼夜の空気差が核になるストーリー。",
    en: "A day-and-night resort story moving from bright work scenes to a closed hotel room.",
    zh: "白天是冲绳度假日常，夜晚转入酒店密室。昼夜气氛差是核心。",
    ko: "낮에는 오키나와 리조트의 일상, 밤에는 호텔 밀실. 낮과 밤의 공기 차이가 핵심인 이야기."
  },
  "shizuku-no-kiroku": {
    ja: "唇、吐息、零れるしずく。湿度と接写構図を重視した口元フェチ作品。",
    en: "A mouth-detail work focused on lips, breath, droplets, humidity, and close framing.",
    zh: "唇、吐息与滴落的水珠。重视湿度和近距离构图的口元主题作品。",
    ko: "입술, 숨결, 떨어지는 물방울. 습도와 클로즈업 구도를 중시한 입가 페티시 작품."
  },
  "hikagami-school-route": {
    ja: "起床、着替え、登校、教室、放課後、帰宅、部屋。学校生活の1日ルーティーン作品。",
    en: "A school-life routine from waking up to changing, commuting, class, after school, and home.",
    zh: "从起床、换衣、上学、教室到放学、回家与房间。学校生活的一日动线作品。",
    ko: "기상, 갈아입기, 등교, 교실, 방과 후, 귀가, 방까지 이어지는 학교생활 하루 루틴 작품."
  },
  "erobokishin-4649": {
    ja: "キッチン、居間、お風呂、寝室へ。日常空間が徐々に濃密な時間へ変わっていく作品。",
    en: "A domestic story moving through kitchen, living room, bath, and bedroom.",
    zh: "从厨房、客厅、浴室到卧室。日常空间逐渐变得浓密的作品。",
    ko: "주방, 거실, 욕실, 침실로 이어지며 일상 공간이 점점 짙은 시간으로 바뀌는 작품."
  },
  "kindle-seifuku-bikyaku": {
    ja: "通学路、階段、教室。制服姿と美脚・足元の表情をまとめたアートコレクション。",
    en: "A school-uniform leg and foot art collection across commutes, stairs, and classrooms.",
    zh: "通学路、楼梯、教室。收录制服、美腿与足部表情的艺术合集。",
    ko: "통학로, 계단, 교실. 교복 차림과 미각, 발 주변의 분위기를 모은 아트 컬렉션."
  },
  "erobokishin-4649-akane": {
    ja: "ナイトプール、最上階ラウンジ、大浴場、ベッドルーム。高級リゾート空間を移動する作品。",
    en: "A luxury resort-hotel story moving through night pool, lounge, bathhouse, and bedroom.",
    zh: "夜间泳池、顶层酒廊、大浴场、卧室。穿梭于高级度假酒店空间的作品。",
    ko: "나이트풀, 최상층 라운지, 대욕장, 침실. 고급 리조트 공간을 이동하는 작품."
  },
  "kyoto-prompt-pack": {
    ja: "研究室公開記念の無料Prompt Pack。SDXL / illustriousXL 系モデル向けの京都風・和風背景プロンプト検証素材です。",
    en: "A free research-linked Prompt Pack for SDXL / illustriousXL background prompt verification with Kyoto-inspired atmosphere.",
    zh: "研究室公开纪念免费 Prompt Pack。面向 SDXL / illustriousXL 系模型的京都风・和风背景 prompt 验证素材。",
    ko: "연구실 공개 기념 무료 Prompt Pack. SDXL / illustriousXL 계열 모델용 교토풍・일본풍 배경 프롬프트 검증 소재입니다."
  },
  "summer-schoolday": {
    ja: "夏休みの登校日、誰もいない教室で彼女とふたりきり。同じシチュエーションを3人のヒロインそれぞれで描いた物語仕立ての高解像度CG集。全327枚（1ヒロイン109枚×3人）。FANZA・DLsite・DiGiket・Aniborn で販売中。chichi-puiでも、本編をご覧いただけます。",
    en: "Alone with her in an empty summer classroom. A story-style high-res CG collection portraying one situation through three heroines — 327 images total (109 x 3). Now on sale at FANZA, DLsite, DiGiket, and Aniborn. The full collection is also available on chichi-pui.",
    zh: "暑假上学日，在无人的教室与她独处。以三位女主角描绘同一情境的故事感高分辨率CG集，全327张（109×3）。现已在 FANZA、DLsite、DiGiket、Aniborn 发售。也可在 chichi-pui 浏览完整版。",
    ko: "여름방학 등교일, 아무도 없는 교실에서 그녀와 단둘이. 하나의 상황을 3명의 히로인으로 그린 이야기형 고해상도 CG집. 총 327장(109×3). FANZA・DLsite・DiGiket・Aniborn에서 판매 중. chichi-pui에서도 본편을 보실 수 있습니다."
  },
  "fanart-select-r15": {
    ja: "R15対象の二次創作キャラクターごとのAIイラストをまとめたシリーズです。42キャラのサンプルを公開しています。本編・追加イラスト・過去公開分は、chichi-pui「R15 二次創作アーカイブ」でまとめてご覧いただけます。",
    en: "An R15 AI illustration series organized by fanwork character, with samples for 42 characters. Full sets, additional illustrations, and past releases are collected on chichi-pui in “R15 二次創作アーカイブ.”",
    zh: "按 R15 二次创作角色整理的 AI 插画系列，公开42位角色的样图。完整版、追加插画及往期作品，可在 chichi-pui 的“R15 二次創作アーカイブ”中集中查看。",
    ko: "R15 2차 창작 캐릭터별 AI 일러스트를 모은 시리즈로, 42명의 샘플을 공개합니다. 본편·추가 일러스트·이전 공개분은 chichi-pui의 “R15 二次創作アーカイブ”에서 한꺼번에 보실 수 있습니다."
  },
  "fanart-select": {
    ja: "二次創作キャラクターごとのAIイラストをまとめたシリーズです。各キャラクターのサンプルを無料公開しています。本編・追加イラスト・過去公開分は、chichi-pui「R18 二次創作アーカイブ」でまとめてご覧いただけます。",
    en: "An AI illustration series organized by fanwork character. Free samples are available for each character. Full sets, additional illustrations, and past releases are collected on chichi-pui in “R18 二次創作アーカイブ.”",
    zh: "按二次创作角色整理的 AI 插画系列。每位角色均提供免费样图。完整版、追加插画及往期公开作品，可在 chichi-pui 的“R18 二次創作アーカイブ”中集中查看。",
    ko: "2차 창작 캐릭터별 AI 일러스트를 모은 시리즈입니다. 각 캐릭터의 샘플을 무료로 공개하고 있습니다. 본편·추가 일러스트·이전 공개분은 chichi-pui의 “R18 二次創作アーカイブ”에서 한꺼번에 보실 수 있습니다."
  }
};

const workTitleTranslations = {
  "kurokami-kanojo-2": { zh: "独占黑发女友 2 ～最真实的她，只属于你～", ko: "흑발 여자친구를 독차지 2 ～꾸밈없는 모습으로, 단둘이～" },
  "pink-haired-idol-encore": { zh: "与桃发偶像独处的安可时光", ko: "분홍 머리 아이돌과 단둘이 보내는 앙코르" },
  "kurokami-kanojo": { zh: "独占黑发女友", ko: "흑발 여자친구를 독차지" },
  "blonde-shrine-maiden-isekai": { zh: "金发巫女、异世界 / Blonde Shrine Maiden, To Another World", ko: "금발 무녀, 이세계로 / Blonde Shrine Maiden, To Another World" },
  "satogaeri": { zh: "返乡 / Satogaeri", ko: "귀향 / Satogaeri" },
  "ancient-capital-beauty": { zh: "古都美人 / Ancient Capital Beauty", ko: "고도미인 / Ancient Capital Beauty" },
  "hikagami": { zh: "膝后 / Hikagami", ko: "오금 / Hikagami" },
  "setouchi-omorashi-journey": { zh: "濑户内失禁纪行 / Setouchi Omorashi Journey", ko: "세토우치 오모라시 기행 / Setouchi Omorashi Journey" },
  "hokkaido-omorashi-journey": { zh: "北海道失禁纪行 / Hokkaido Omorashi Journey", ko: "홋카이도 오모라시 기행 / Hokkaido Omorashi Journey" },
  "omorashi-sankei-set": { zh: "失禁三景套装 / Omorashi Three-Scenery Set", ko: "오모라시 삼경 세트 / Omorashi Three-Scenery Set" },
  "blonde-shrine-maiden": { zh: "金发巫女 / Blonde Shrine Maiden", ko: "금발 무녀 / Blonde Shrine Maiden" },
  "gokujiri": { zh: "极臀 / Gokujiri", ko: "고쿠지리 / Gokujiri" },
  "okinawa-churasan-accident": { zh: "冲绳美少女失误 / Okinawa Churasan Accident", ko: "오키나와 추라상 사고 / Okinawa Churasan Accident" },
  "pink-part-time-job": { zh: "桃色打工 / Pink Part-Time Job", ko: "분홍빛 아르바이트 / Pink Part-Time Job" },
  "shizuku-no-kiroku": { zh: "水滴记录 / Shizuku no Kiroku", ko: "물방울의 기록 / Shizuku no Kiroku" },
  "hikagami-school-route": { zh: "膝后 登校篇 / Hikagami School Route", ko: "오금 등교편 / Hikagami School Route" },
  "erobokishin-4649": { zh: "Erobokishin 4649", ko: "에로복신 4649" },
  "kindle-seifuku-bikyaku": { zh: "AI制服美腿插画集", ko: "AI 교복 미각 일러스트집" },
  "erobokishin-4649-akane": { zh: "Erobokishin 4649 Akane", ko: "에로복신 4649 아카네" },
  "kyoto-prompt-pack": { zh: "Kyoto Atmosphere Prompt Pack Vol.1", ko: "Kyoto Atmosphere Prompt Pack Vol.1" },
  "summer-schoolday": { zh: "无人到来的上学日 / The Day No One Comes to School", ko: "아무도 오지 않는 등교일 / The Day No One Comes to School" },
  "fanart-select-r15": { zh: "Fanart Select [R15]", ko: "Fanart Select [R15]" },
  "fanart-select": { zh: "Fanart Select [R]", ko: "Fanart Select [R]" }
};

const workArchiveMeta = {
  "kurokami-kanojo-1-2": {
    count: { ja: "400枚収録", en: "400 images", zh: "收录400张", ko: "400장 수록" },
    quality: "4K",
    series: { ja: "京都", en: "Kyoto", zh: "京都", ko: "교토" },
    tags: { ja: ["FANZA・DLsite販売中"], en: ["On sale at FANZA and DLsite"], zh: ["FANZA及DLsite发售中"], ko: ["FANZA·DLsite 판매 중"] }
  },
  "kurokami-kanojo-4": {
    count: { ja: "319枚収録", en: "319 images", zh: "收录319张", ko: "319장 수록" },
    quality: "4K",
    series: { ja: "京都", en: "Kyoto", zh: "京都", ko: "교토" },
    tags: { ja: ["FANZA予告公開中"], en: ["Coming soon on FANZA"], zh: ["FANZA预告已公开"], ko: ["FANZA 예고 공개 중"] }
  },
  "kurokami-kanojo-3": {
    count: { ja: "328枚収録", en: "328 images", zh: "收录328张", ko: "328장 수록" },
    quality: "4K",
    series: { ja: "彼女とふたりきり", en: "Alone with Her", zh: "与她独处", ko: "그녀와 단둘이" },
    tags: { ja: ["DLsite販売中", "FANZA販売中", "黒髪ボブ"], en: ["On sale at DLsite", "On sale at FANZA", "Black bob"], zh: ["DLsite发售中", "FANZA发售中", "黑色短发"], ko: ["DLsite 판매 중", "FANZA 판매 중", "검은 단발"] }
  },
  "kurokami-kanojo-2": {
    count: { ja: "340枚収録", en: "340 images", zh: "收录340张", ko: "340장 수록" },
    quality: "4K",
    series: { ja: "彼女とふたりきり", en: "Alone with Her", zh: "与她独处", ko: "그녀와 단둘이" },
    tags: { ja: ["DLsite販売中", "FANZA販売中"], en: ["On sale at DLsite", "On sale at FANZA"], zh: ["DLsite发售中", "FANZA发售中"], ko: ["DLsite 판매 중", "FANZA 판매 중"] }
  },
  "pink-haired-idol-encore": {
    count: { ja: "460枚収録", en: "460 images", zh: "收录460张", ko: "460장 수록" },
    quality: "4K",
    series: { ja: "桃髪アイドル", en: "Pink-Haired Idol", zh: "桃发偶像", ko: "분홍 머리 아이돌" },
    tags: { ja: ["59衣装", "DLsite販売中"], en: ["59 outfits", "On sale at DLsite"], zh: ["59套服装", "DLsite发售中"], ko: ["59벌 의상", "DLsite 판매 중"] }
  },
  "kurokami-kanojo": {
    count: { ja: "311枚収録", en: "311 images", zh: "收录311张", ko: "311장 수록" },
    quality: "4K",
    series: { ja: "彼女とふたりきり", en: "Alone with Her", zh: "与她独处", ko: "그녀와 단둘이" },
    tags: { ja: ["黒髪", "物語仕立て"], en: ["Black hair", "Story format"], zh: ["黑发", "故事形式"], ko: ["흑발", "이야기 구성"] }
  },
  "blonde-shrine-maiden-isekai": {
    count: { ja: "448枚収録", en: "448 images", zh: "收录448张", ko: "448장 수록" },
    quality: "4K",
    series: { ja: "異世界ストーリー", en: "Isekai Story", zh: "异世界故事", ko: "이세계 스토리" },
    tags: { ja: ["異世界", "巫女"], en: ["Isekai", "Shrine maiden"], zh: ["异世界", "巫女"], ko: ["이세계", "무녀"] }
  },
  "satogaeri": {
    count: { ja: "227枚収録", en: "227 images", zh: "收录227张", ko: "227장 수록" },
    quality: "4K",
    series: { ja: "夏の帰省", en: "Summer Homecoming", zh: "夏日返乡", ko: "여름 귀향" },
    tags: { ja: ["幼馴染", "覗き見感"], en: ["Childhood friend", "Observed mood"], zh: ["青梅竹马", "窥视感"], ko: ["소꿉친구", "엿보는 시선"] }
  },
  "ancient-capital-beauty": {
    count: { ja: "303枚収録", en: "303 images", zh: "收录303张", ko: "303장 수록" },
    quality: "4K",
    series: { ja: "和装情景", en: "Kimono Scenery", zh: "和装情景", ko: "와복 정경" },
    tags: { ja: ["古都", "旅館"], en: ["Old capital", "Ryokan"], zh: ["古都", "旅馆"], ko: ["고도", "료칸"] }
  },
  "hikagami": {
    count: { ja: "322枚収録", en: "322 images", zh: "收录322张", ko: "322장 수록" },
    quality: "4K",
    series: { ja: "ひかがみ", en: "Hikagami", zh: "膝后", ko: "오금" },
    tags: { ja: ["膝裏", "ローアングル"], en: ["Knee backs", "Low angle"], zh: ["膝后", "低角度"], ko: ["오금", "로우앵글"] }
  },
  "setouchi-omorashi-journey": {
    count: { ja: "500枚収録", en: "500 images", zh: "收录500张", ko: "500장 수록" },
    quality: "4K",
    series: { ja: "旅情フェチ紀行", en: "Travel Fetish Archive", zh: "旅情主题纪行", ko: "여행 정취 페티시" },
    tags: { ja: ["瀬戸内", "観察視点"], en: ["Setouchi", "Observer view"], zh: ["濑户内", "观察视点"], ko: ["세토우치", "관찰 시점"] }
  },
  "hokkaido-omorashi-journey": {
    count: { ja: "100枚収録", en: "100 images", zh: "收录100张", ko: "100장 수록" },
    quality: "4K",
    series: { ja: "旅情フェチ紀行", en: "Travel Fetish Archive", zh: "旅情主题纪行", ko: "여행 정취 페티시" },
    tags: { ja: ["北海道", "冬背景"], en: ["Hokkaido", "Winter"], zh: ["北海道", "冬季背景"], ko: ["홋카이도", "겨울 배경"] }
  },
  "omorashi-sankei-set": {
    count: { ja: "300枚収録", en: "300 images", zh: "收录300张", ko: "300장 수록" },
    quality: "4K",
    series: { ja: "三景セット", en: "Three-Scenery Set", zh: "三景套装", ko: "삼경 세트" },
    tags: { ja: ["旅情", "地域テーマ"], en: ["Travel mood", "Regional themes"], zh: ["旅情", "地域主题"], ko: ["여행 정취", "지역 테마"] }
  },
  "blonde-shrine-maiden": {
    count: { ja: "300枚収録", en: "300 images", zh: "收录300张", ko: "300장 수록" },
    quality: "4K",
    series: { ja: "催眠ストーリー", en: "Hypnosis Story", zh: "催眠故事", ko: "최면 스토리" },
    tags: { ja: ["和装", "段階進行"], en: ["Shrine attire", "Phased flow"], zh: ["和装", "阶段推进"], ko: ["와복", "단계 진행"] }
  },
  "gokujiri": {
    count: { ja: "400枚収録", en: "400 images", zh: "收录400张", ko: "400장 수록" },
    quality: "4K",
    series: { ja: "質感フェチ", en: "Texture Fetish", zh: "质感主题", ko: "질감 페티시" },
    tags: { ja: ["ヒップ特化", "密着感"], en: ["Hip focus", "Close contact"], zh: ["臀部特化", "贴近感"], ko: ["힙 특화", "밀착감"] }
  },
  "okinawa-churasan-accident": {
    count: { ja: "100枚収録", en: "100 images", zh: "收录100张", ko: "100장 수록" },
    quality: "4K",
    series: { ja: "旅情フェチ紀行", en: "Travel Fetish Archive", zh: "旅情主题纪行", ko: "여행 정취 페티시" },
    tags: { ja: ["南国", "リゾート"], en: ["Tropical", "Resort"], zh: ["南国", "度假"], ko: ["남국", "리조트"] }
  },
  "pink-part-time-job": {
    count: { ja: "300枚収録", en: "300 images", zh: "收录300张", ko: "300장 수록" },
    quality: "4K",
    series: { ja: "催眠ストーリー", en: "Hypnosis Story", zh: "催眠故事", ko: "최면 스토리" },
    tags: { ja: ["昼夜ギャップ", "南国"], en: ["Day / night gap", "Tropical"], zh: ["昼夜反差", "南国"], ko: ["낮밤 대비", "남국"] }
  },
  "shizuku-no-kiroku": {
    count: { ja: "420枚収録", en: "420 images", zh: "收录420张", ko: "420장 수록" },
    quality: "4K",
    series: { ja: "質感フェチ", en: "Texture Fetish", zh: "质感主题", ko: "질감 페티시" },
    tags: { ja: ["口元", "しずく"], en: ["Mouth detail", "Droplets"], zh: ["口元", "水滴"], ko: ["입가", "물방울"] }
  },
  "hikagami-school-route": {
    count: { ja: "300枚収録", en: "300 images", zh: "收录300张", ko: "300장 수록" },
    quality: "4K",
    series: { ja: "ひかがみ", en: "Hikagami", zh: "膝后", ko: "오금" },
    tags: { ja: ["制服", "生活動線"], en: ["School uniform", "Daily route"], zh: ["制服", "生活动线"], ko: ["교복", "생활 동선"] }
  },
  "erobokishin-4649": {
    count: { ja: "300枚収録", en: "300 images", zh: "收录300张", ko: "300장 수록" },
    quality: "4K",
    series: { ja: "エロボキシン4649", en: "Erobokishin Series", zh: "Erobokishin系列", ko: "에로복신 시리즈" },
    tags: { ja: ["日常空間", "段階進行"], en: ["Domestic rooms", "Phased flow"], zh: ["日常空间", "阶段推进"], ko: ["일상 공간", "단계 진행"] }
  },
  "kindle-seifuku-bikyaku": {
    count: { ja: "110ページ", en: "110 pages", zh: "110页", ko: "110페이지" },
    quality: "ART",
    series: { ja: "制服美脚", en: "Uniform Leg Art", zh: "制服美腿", ko: "교복 미각" },
    tags: { ja: ["通学", "足元"], en: ["Commute", "Feet"], zh: ["通学", "足部"], ko: ["통학", "발 주변"] }
  },
  "erobokishin-4649-akane": {
    count: { ja: "300枚収録", en: "300 images", zh: "收录300张", ko: "300장 수록" },
    quality: "4K",
    series: { ja: "エロボキシン4649", en: "Erobokishin Series", zh: "Erobokishin系列", ko: "에로복신 시리즈" },
    tags: { ja: ["高級リゾート", "夜景"], en: ["Luxury resort", "Night view"], zh: ["高级度假", "夜景"], ko: ["고급 리조트", "야경"] }
  },
  "kyoto-prompt-pack": {
    count: { ja: "無料Prompt Pack", en: "Free Prompt Pack", zh: "免费Prompt Pack", ko: "무료 Prompt Pack" },
    quality: "SDXL",
    series: { ja: "研究室連動", en: "Research-linked", zh: "研究室联动", ko: "연구실 연동" },
    tags: { ja: ["背景検証", "京都風"], en: ["Background test", "Kyoto style"], zh: ["背景验证", "京都风"], ko: ["배경 검증", "교토풍"] }
  },
  "summer-schoolday": {
    count: { ja: "327枚収録", en: "327 images", zh: "收录327张", ko: "327장 수록" },
    quality: "4K",
    series: { ja: "夏の教室", en: "Summer Classroom", zh: "夏日教室", ko: "여름 교실" },
    tags: { ja: ["制服", "3人ヒロイン"], en: ["School uniform", "3 heroines"], zh: ["制服", "三位女主"], ko: ["교복", "3인 히로인"] }
  },
  "fanart-select-r15": {
    count: { ja: "42キャラ", en: "42 characters", zh: "42位角色", ko: "42명" },
    quality: "R15",
    series: { ja: "キャラ別ポートレート", en: "Character Portraits", zh: "角色头像集", ko: "캐릭터 포트레이트" },
    tags: { ja: ["chichi-pui"], en: ["chichi-pui"], zh: ["chichi-pui"], ko: ["chichi-pui"] }
  },
  "fanart-select": {
    count: { ja: "二次創作", en: "Fanwork", zh: "二次创作", ko: "2차 창작" },
    quality: "PORTRAIT",
    series: { ja: "キャラ別ポートレート", en: "Character Portraits", zh: "角色头像集", ko: "캐릭터 포트레이트" },
    tags: { ja: ["chichi-pui"], en: ["chichi-pui"], zh: ["chichi-pui"], ko: ["chichi-pui"] }
  }
};

const allAgesWorkSlugs = new Set([
  "kindle-seifuku-bikyaku",
  "hikagami-school-route",
  "hikagami"
]);

const r15WorkSlugs = new Set([
  "fanart-select-r15"
]);

const pickupSlugs = ["satogaeri", "erobokishin-4649", "blonde-shrine-maiden", "setouchi-omorashi-journey"];

const detailPageBySlug = {
  "kurokami-kanojo-4": "kurokami-kanojo-4",
  "kurokami-kanojo-3": "kurokami-kanojo-3",
  "kurokami-kanojo-2": "kurokami-kanojo-2",
  "pink-haired-idol-encore": "pink-haired-idol-encore",
  "kurokami-kanojo": "kurokami-kanojo",
  "blonde-shrine-maiden-isekai": "kinpatsu-miko-isekai",
  "satogaeri": "satogaeri",
  "hikagami": "hikagami",
  "setouchi-omorashi-journey": "setouchi-omorashi",
  "hokkaido-omorashi-journey": "hokkaido-omorashi",
  "omorashi-sankei-set": "omorashi-sankei",
  "blonde-shrine-maiden": "kinpatsu-miko",
  "gokujiri": "gokujiri",
  "okinawa-churasan-accident": "okinawa-soso",
  "pink-part-time-job": "momoiro-baito",
  "shizuku-no-kiroku": "shizuku-record",
  "hikagami-school-route": "hikagami-school",
  "erobokishin-4649": "eroboxin-4649",
  "kindle-seifuku-bikyaku": "school-legs",
  "erobokishin-4649-akane": "eroboxin-akane",
  "kyoto-prompt-pack": "kyoto-prompt-pack/index.html",
  "summer-schoolday": "summer-schoolday",
  "fanart-select-r15": "works/fanart-r15/index.html",
  "fanart-select": "works/fanart/index.html"
};

const newReleaseLabels = {
  "satogaeri": "DLsite NEW / 2026.12",
  "kurokami-kanojo-1-2": "NEW / 2026.11",
  "kurokami-kanojo-3": "NEW / 2026.11",
  "kurokami-kanojo-2": "NEW / 2026.10",
  "pink-haired-idol-encore": "NEW / 2026.09",
  "kurokami-kanojo": "NEW / 2026.09",
  "hikagami-school-route": "NEW / 2026.09",
  "fanart-select-r15": "NEW / 2026.07",
  "summer-schoolday": "NEW / 2026.07",
  "blonde-shrine-maiden-isekai": "NEW / 2026.06",
  "kyoto-prompt-pack": "NEW / 2026.05"
};

const worksGridPrioritySlugs = ["satogaeri", "kurokami-kanojo-1-2", "kurokami-kanojo-4", "kurokami-kanojo-3", "kurokami-kanojo-2", "pink-haired-idol-encore", "kurokami-kanojo", "hikagami-school-route", "summer-schoolday", "fanart-select-r15", "fanart-select", "blonde-shrine-maiden-isekai"];

function ratingBadgeFor(work) {
  if (allAgesWorkSlugs.has(work.slug)) return null;
  if (r15WorkSlugs.has(work.slug)) {
    return {
      label: "R15",
      type: "primary"
    };
  }
  return {
    label: "R18",
    type: "primary"
  };
}

function detailHref(work) {
  const id = detailPageBySlug[work.slug] || work.slug;
  if (id.includes("/")) {
    return `${pathPrefix}${id}`;
  }
  return `${pathPrefix}titles/${encodeURIComponent(id)}.html`;
}

function localAssetPath(path) {
  if (!path || /^(?:[a-z]+:)?\/\//i.test(path) || path.startsWith("/") || path.startsWith("#")) {
    return path;
  }
  return `${pathPrefix}${path}`;
}

function workDescription(work) {
  return workDescriptions[work.slug]?.[currentLanguage] || workDescriptions[work.slug]?.ja || "";
}

function workTitle(work) {
  return workTitleTranslations[work.slug]?.[currentLanguage] || work.title[currentLanguage] || work.title.en || work.title.ja;
}

function localizedMetaValue(value) {
  if (Array.isArray(value)) return value;
  if (typeof value === "object" && value !== null) {
    return value[currentLanguage] || value.ja || value.en || "";
  }
  return value || "";
}

function archiveBadgesFor(work) {
  const meta = workArchiveMeta[work.slug];
  if (!meta) return [];
  const contentBadges = [
    { label: localizedMetaValue(meta.count), type: "primary" },
    { label: localizedMetaValue(meta.series), type: "genre" },
    ...localizedMetaValue(meta.tags).map((label) => ({ label, type: "genre" }))
  ].filter((badge) => badge.label);
  const formatBadges = salesFormatBadgesFor(work).map((label) => ({ label, type: "format" }));
  return [...contentBadges, ...formatBadges].slice(0, 7);
}

function salesFormatBadgesFor(work) {
  if (work.slug === "kyoto-prompt-pack") {
    return [{
      ja: "無料配布",
      en: "Free distribution",
      zh: "免费配布",
      ko: "무료 배포"
    }[currentLanguage] || "無料配布"];
  }
  const labelJoin = currentLanguage === "ja" ? "：" : ": ";
  const formats = {
    FANZA: "4K ZIP",
    DLsite: "4K ZIP",
    DiGiket: "4K ZIP + PDF",
    BOOTH: work.slug === "kyoto-prompt-pack" ? "Prompt Pack" : "ZIP + PDF",
  };
  return Object.keys(formats)
    .filter((store) => work.links?.[store])
    .map((store) => `${store}${labelJoin}${formats[store]}`);
}

function createArchiveBadges(work, compact = false) {
  const badges = document.createElement("div");
  badges.className = compact ? "archive-badges compact" : "archive-badges";
  archiveBadgesFor(work).forEach((item) => {
    const badge = document.createElement("span");
    badge.className = `archive-badge ${item.type}`;
    badge.textContent = item.label;
    badges.append(badge);
  });
  return badges;
}

function createNewReleaseBadge(work) {
  const label = newReleaseLabels[work.slug];
  if (!label) return null;
  const badge = document.createElement("span");
  badge.className = "new-release-badge";
  badge.textContent = label;
  return badge;
}

function createRatingOverlayBadge(work) {
  const rating = ratingBadgeFor(work);
  if (!rating) return null;
  const badge = document.createElement("span");
  badge.className = `rating-overlay-badge is-${rating.label.toLowerCase()}`;
  badge.textContent = rating.label;
  return badge;
}

function keepImageFrameStable(image, imageFrame) {
  image.addEventListener("error", () => {
    const fileName = image.getAttribute("src")?.split("/").pop() || "";
    imageFrame.dataset.sample = fileName;
    imageFrame.classList.add("is-missing");
    image.hidden = true;
  });
}

function detailButtonText(full = false) {
  const labels = {
    ja: full ? "作品詳細を見る" : "作品詳細を見る",
    en: full ? "View work details" : "View details",
    zh: "查看详情",
    ko: "상세 보기"
  };
  return labels[currentLanguage] || labels.ja;
}

function setAgeGateState(accepted) {
  document.body.classList.toggle("age-verified", accepted);
  document.body.classList.toggle("age-gate-active", !accepted);
  document.body.classList.remove("age-gate-pending");
}

function hasAcceptedAgeGate() {
  try {
    return window.localStorage.getItem(ageGateStorageKey) === "yes";
  } catch (error) {
    return false;
  }
}

function acceptAgeGate() {
  try {
    window.localStorage.setItem(ageGateStorageKey, "yes");
  } catch (error) {
    // Continue even when storage is blocked so the current visit can proceed.
  }

  setAgeGateState(true);
}

function leaveAgeGate() {
  window.location.href = ageGateLeaveUrl;
}

function setReadingTab(activeTab) {
  readingTabs.forEach((tab) => {
    const isActive = tab.dataset.readingTab === activeTab;
    tab.classList.toggle("is-active", isActive);
    tab.setAttribute("aria-selected", String(isActive));
  });

  readingPanels.forEach((panel) => {
    panel.hidden = panel.dataset.readingPanel !== activeTab;
  });
}

function setPixivTab(activeTab) {
  pixivTabs.forEach((tab) => {
    const isActive = tab.dataset.pixivTab === activeTab;
    tab.classList.toggle("is-active", isActive);
    tab.setAttribute("aria-selected", String(isActive));
  });

  pixivPanels.forEach((panel) => {
    panel.hidden = panel.dataset.pixivPanel !== activeTab;
  });
}

function setPromptcomTab(activeTab) {
  promptcomTabs.forEach((tab) => {
    const isActive = tab.dataset.promptcomTab === activeTab;
    tab.classList.toggle("is-active", isActive);
    tab.setAttribute("aria-selected", String(isActive));
  });

  promptcomPanels.forEach((panel) => {
    panel.hidden = panel.dataset.promptcomPanel !== activeTab;
  });
}

function analyticsKey(label) {
  return label.toLowerCase().replace(/\s+/g, "-");
}

function createLink(label, url, workSlug, area = "works") {
  const link = document.createElement("a");

  link.className = "link-button";
  link.href = url;
  link.target = "_blank";
  link.rel = ["FANZA", "DLsite"].includes(label)
    ? "noopener noreferrer sponsored"
    : "noopener noreferrer";
  link.dataset.analyticsLink = analyticsKey(label);
  link.dataset.analyticsArea = area;
  link.dataset.analyticsWork = workSlug;
  link.textContent = label;
  return link;
}

function salesNoteText(work) {
  const zipStores = ["BOOTH"].filter((store) => work.links[store]);
  const highResStores = ["FANZA", "DLsite"].filter((store) => work.links[store]);
  const hasDigiket = Boolean(work.links.DiGiket);
  const parts = [];

  if (work.note) {
    parts.push(work.note[currentLanguage]);
  }

  if (zipStores.length > 0) {
    parts.push(
      currentLanguage === "ja"
        ? `${zipStores.join(" / ")}: ZIP + PDF`
        : `${zipStores.join(" / ")}: ZIP + PDF editions`
    );
  }

  if (highResStores.length > 0) {
    parts.push(
      currentLanguage === "ja"
        ? `${highResStores.join(" / ")}: 高解像度4K`
        : `${highResStores.join(" / ")}: 4K versions`
    );
  }

  if (hasDigiket) {
    parts.push(
      currentLanguage === "ja"
        ? "DiGiket: ZIP + PDF（4K対応）"
        : "DiGiket: ZIP + PDF (4K supported)"
    );
  }

  return parts.join("\n");
}

function renderPickups() {
  if (!pickupGrid) return;
  pickupGrid.textContent = "";

  pickupSlugs
    .map((slug) => works.find((work) => work.slug === slug))
    .filter(Boolean)
    .forEach((work) => {
      const card = document.createElement("article");
      card.className = "pickup-card";

      const imageFrame = document.createElement("a");
      imageFrame.className = "card-image-frame";
      imageFrame.href = detailHref(work);
      imageFrame.dataset.analyticsEvent = "work_detail_click";
      imageFrame.dataset.analyticsArea = "pickup-card";
      imageFrame.dataset.analyticsWork = work.slug;
      imageFrame.dataset.analyticsWorkTitle = workTitle(work);
      imageFrame.setAttribute("aria-label", `${workTitle(work)} ${detailButtonText(true)}`);

      const image = document.createElement("img");
      image.src = localAssetPath(work.thumbnail || work.image);
      image.alt = work.title.ja;
      image.width = work.imageWidth;
      image.height = work.imageHeight;
      image.loading = "lazy";
      image.decoding = "async";
      keepImageFrameStable(image, imageFrame);
      imageFrame.append(image, createArchiveBadges(work, true));
      const ratingOverlay = createRatingOverlayBadge(work);
      if (ratingOverlay) imageFrame.append(ratingOverlay);

      const copy = document.createElement("div");

      const title = document.createElement("h3");
      title.textContent = workTitle(work);

      const text = document.createElement("p");
      text.textContent = workDescription(work);

      const link = document.createElement("a");
      link.className = "link-button primary";
      link.href = detailHref(work);
      link.textContent = detailButtonText(true);
      link.dataset.analyticsEvent = "work_detail_click";
      link.dataset.analyticsArea = "pickup-card";
      link.dataset.analyticsWork = work.slug;
      link.dataset.analyticsWorkTitle = workTitle(work);

      const links = document.createElement("div");
      links.className = "work-links";
      links.append(link);
      if (work.promotedStore) {
        links.append(createLink(work.promotedStore, work.links[work.promotedStore], work.slug, "pickup-card"));
      }
      copy.append(title, text, links);
      card.append(imageFrame, copy);
      const releaseBadge = createNewReleaseBadge(work);
      if (releaseBadge) card.append(releaseBadge);
      pickupGrid.append(card);
    });
}

function renderWorks() {
  worksGrid.textContent = "";

  const priorityWorks = worksGridPrioritySlugs
    .map((slug) => works.find((work) => work.slug === slug))
    .filter(Boolean);
  const orderedWorks = [
    ...priorityWorks,
    ...works.slice().reverse().filter((work) => !worksGridPrioritySlugs.includes(work.slug))
  ];

  orderedWorks.forEach((work) => {
    const card = document.createElement("article");
    card.className = "work-card";

    const imageFrame = document.createElement("a");
    imageFrame.className = "card-image-frame";
    imageFrame.href = detailHref(work);
    imageFrame.dataset.analyticsEvent = "work_detail_click";
    imageFrame.dataset.analyticsArea = "work-card";
    imageFrame.dataset.analyticsWork = work.slug;
    imageFrame.dataset.analyticsWorkTitle = workTitle(work);
    imageFrame.setAttribute("aria-label", `${workTitle(work)} ${detailButtonText(true)}`);

    const image = document.createElement("img");
    image.src = localAssetPath(work.thumbnail || work.image);
    image.alt = work.title.ja;
    image.width = work.imageWidth;
    image.height = work.imageHeight;
    image.loading = "lazy";
    image.decoding = "async";
    keepImageFrameStable(image, imageFrame);
    imageFrame.append(image, createArchiveBadges(work));
    const ratingOverlay = createRatingOverlayBadge(work);
    if (ratingOverlay) imageFrame.append(ratingOverlay);

    const copy = document.createElement("div");
    copy.className = "work-copy";

    const title = document.createElement("h3");
    title.textContent = workTitle(work);

    const note = document.createElement("p");
    note.className = "work-note";
    note.textContent = workDescription(work) || salesNoteText(work);

    const links = document.createElement("div");
    links.className = "work-links";

    const detailLink = document.createElement("a");
    detailLink.className = "link-button primary";
    detailLink.href = detailHref(work);
    detailLink.textContent = detailButtonText();
    detailLink.dataset.analyticsEvent = "work_detail_click";
    detailLink.dataset.analyticsArea = "work-card";
    detailLink.dataset.analyticsWork = work.slug;
    detailLink.dataset.analyticsWorkTitle = workTitle(work);
    links.append(detailLink);
    if (work.promotedStore) {
      links.append(createLink(work.promotedStore, work.links[work.promotedStore], work.slug, "work-card"));
    }

    copy.append(title, note, links);
    card.append(imageFrame, copy);
    const releaseBadge = createNewReleaseBadge(work);
    if (releaseBadge) card.append(releaseBadge);
    worksGrid.append(card);
  });
}

function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  try {
    window.localStorage.setItem("archiveLang", language);
  } catch (error) {
    // Language switching still works for the current page when storage is blocked.
  }

  translatableNodes.forEach((node) => {
    node.textContent = node.dataset[language] || node.dataset.ja;
  });

  languageButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.lang === language);
  });

  renderWorks();
  renderPickups();
}

languageButtons.forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.lang));
});

readingTabs.forEach((tab) => {
  tab.addEventListener("click", () => setReadingTab(tab.dataset.readingTab));
});

pixivTabs.forEach((tab) => {
  tab.addEventListener("click", () => setPixivTab(tab.dataset.pixivTab));
});

promptcomTabs.forEach((tab) => {
  tab.addEventListener("click", () => setPromptcomTab(tab.dataset.promptcomTab));
});

setLanguage(window.localStorage?.getItem("archiveLang") || "ja");
setReadingTab("pixiv");
setPixivTab("recommended");
setPromptcomTab("free");
setAgeGateState(hasAcceptedAgeGate() || location.hostname === "127.0.0.1" || location.hostname === "localhost");

ageGateEnter?.addEventListener("click", acceptAgeGate);
ageGateLeave?.addEventListener("click", leaveAgeGate);
