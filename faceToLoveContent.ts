export type PublicLanguage = "zh" | "en";
export type PageSlug = "home" | "who-we-are" | "what-we-do" | "resources" | "news" | "support" | "contact";

export type LocalizedText = Record<PublicLanguage, string>;

export const pageSlugs: PageSlug[] = ["home", "who-we-are", "what-we-do", "resources", "news", "support", "contact"];

export const pageLabels: Record<PageSlug, LocalizedText> = {
  home: { zh: "首頁", en: "Home" },
  "who-we-are": { zh: "我們是誰", en: "Who We Are" },
  "what-we-do": { zh: "我們在做的事", en: "What We Do" },
  resources: { zh: "資源", en: "Resources" },
  news: { zh: "最新消息", en: "News" },
  support: { zh: "支持我們", en: "Support Us" },
  contact: { zh: "聯絡我們", en: "Contact" },
};

export const homeContent = {
  eyebrow: { zh: "FACE TO LOVE MINISTRY", en: "FACE TO LOVE MINISTRY" },
  title: { zh: "以敬拜，與世界相遇。", en: "Meeting the world through worship." },
  lead: {
    zh: "我們是一個以敬拜為核心的神國事工，透過音樂、藝術、培育與跨文化同行，陪伴更多人認識耶穌，活出神的呼召。",
    en: "We are a Kingdom ministry centred on worship. Through music, arts, formation, and cross-cultural partnership, we walk with people as they encounter Jesus and live out His calling.",
  },
  story: { zh: "說故事，也成為故事。", en: "Tell the Stories, and Be the Stories." },
};

export const whoWeAreContent = {
  about: {
    title: { zh: "關於 Face to Love", en: "About Face to Love" },
    paragraphs: {
      zh: [
        "神一直都在工作。在我們認識祂以前，祂已經愛我們；在我們回應祂以前，祂已經在世界中動工，吸引人歸向祂，更新生命，也一步一步成就祂的國度。",
        "Face to Love 的開始，只是因為一群人願意回應神的邀請。一路走來，我們越來越明白，真正重要的不是我們能為神成就多少，而是在每一個季節裡，都保有一顆單純向著耶穌的心，願意聆聽祂、跟隨祂，忠心回應祂的帶領。",
        "透過敬拜、音樂、藝術、創作、群體生活，以及與不同教會、文化和世代的同行，我們願意成為神手中的器皿，在祂所帶領的每一步中，與更多人一同經歷祂的同在，參與祂正在世界中成就的工作。",
      ],
      en: [
        "God has always been at work. Before we knew Him, He loved us; before we answered, He was already drawing people to Himself, renewing lives, and bringing His Kingdom to fulfilment step by step.",
        "Face to Love began because a group of people chose to answer God's invitation. We have learned that what matters is not how much we accomplish for God, but keeping a simple heart turned toward Jesus—listening, following, and faithfully responding in every season.",
        "Through worship, music, arts, creativity, shared life, and partnership with churches, cultures, and generations, we desire to be vessels in God's hands and to join others in the work He is accomplishing in the world.",
      ],
    },
  },
  story: {
    title: { zh: "我們的故事", en: "Our Story" },
    subtitle: { zh: "神一直都在帶領我們", en: "God Has Been Leading Us All Along" },
    paragraphs: {
      zh: [
        "回頭看 Face to Love 的開始，我們越來越確信，這一路並不是從人的計畫開始，而是在神的帶領中，一步一步走出來的。因著敬拜服事，我們相遇；從一起分享音樂、一起服事，到走進婚姻，我們逐漸明白，神不只是讓兩個生命彼此同行，更是帶領我們一同回應祂放在心中的感動。",
        "婚後，一場突如其來的意外，讓我們重新看見生命的有限，也再次思想神所託付的使命。那次經歷成為重要轉捩點，使我們願意踏出信心的步伐，將神所賜下的音樂與敬拜帶到更多人的生命中。",
        "2019 年，Face to Love 開始了。這個名字代表我們心中的盼望：願人能透過敬拜與創作，遇見神的愛，真實地與祂面對面。",
      ],
      en: [
        "Looking back, we are convinced that Face to Love did not begin as a human plan. It has been formed step by step through God's leading. We met in worship ministry, sharing music and serving together; through marriage, we came to see that God was inviting us to respond together to what He had placed in our hearts.",
        "After we were married, an unexpected accident reminded us of life's limits and of the calling God had entrusted to us. It became a turning point that moved us to take a step of faith and bring the music and worship God had given us into more lives.",
        "Face to Love began in 2019. The name carries our hope: that through worship and creative work, people may encounter God's love and meet Him face to face.",
      ],
    },
  },
  vision: {
    title: { zh: "異象與使命", en: "Vision & Mission" },
    vision: { zh: "我們盼望看見不同世代的人，在敬拜中遇見耶穌，在祂的愛中被更新，生命回轉歸向神，並活出祂所賦予的呼召。", en: "We long to see people of every generation encounter Jesus in worship, be renewed in His love, turn their lives toward God, and live out the calling He has given them." },
    pillars: [
      { title: { zh: "敬拜", en: "Worship" }, body: { zh: "透過敬拜與音樂，使人能安靜來到神面前，遇見祂的同在，並用生命回應祂的愛。", en: "Through worship and music, we make room for people to come before God, encounter His presence, and answer His love with their lives." } },
      { title: { zh: "創作", en: "Creativity" }, body: { zh: "透過詩歌、音樂與藝術創作，分享神所賜下的感動與盼望。", en: "Through songs, music, and artistic creation, we share the inspiration and hope God has entrusted to us." } },
      { title: { zh: "培育", en: "Training" }, body: { zh: "陪伴敬拜者、創作者與下一代，在生命、信仰與恩賜中一起成長。", en: "We walk with worshippers, creators, and the next generation as they grow in life, faith, and gifting." } },
      { title: { zh: "群體與宣教", en: "Community & Missions" }, body: { zh: "珍惜與教會、不同世代及不同文化同行的機會，透過敬拜與服事分享神的愛。", en: "We cherish partnership with churches, generations, and cultures, sharing God's love through worship and service." } },
    ],
  },
};

export const teamMembers = [
  {
    name: { zh: "鴻揚", en: "Joseph Hong" },
    role: { zh: "創辦人｜執行牧師｜敬拜音樂創作者｜跨文化宣教者", en: "Founder · Executive Pastor · Worship Music Creator · Cross-Cultural Missionary" },
    body: {
      zh: "鴻揚自幼成長於教會，長年投入敬拜服事與音樂創作，致力透過敬拜、媒體及藝術，將福音帶進教會之外的世界。他帶領 Face to Love 團隊以音樂、影像、戲劇、藝術教育及文化交流，向不同世代分享神的愛，並持續推動敬拜創作、青年培育及跨文化宣教事工。",
      en: "Raised in the church, Joseph has devoted many years to worship ministry and music creation. Through worship, media, and the arts, he seeks to bring the Gospel beyond church walls. He leads Face to Love in sharing God's love across generations through music, image, theatre, arts education, cultural exchange, worship formation, youth development, and cross-cultural mission.",
    },
  },
  {
    name: { zh: "鐘涵雯", en: "Esther Chung" },
    role: { zh: "總幹事｜音樂總監｜鋼琴合作藝術家｜敬拜音樂創作者", en: "General Secretary · Music Director · Collaborative Pianist · Worship Music Creator" },
    body: {
      zh: "鐘涵雯長年投入音樂教育、演奏與敬拜事工，專長涵蓋敬拜主領、鋼琴、歌唱、音樂創作、教學及大型活動策劃。她現任 Face to Love 總幹事暨音樂總監，負責原創詩歌、音樂製作、敬拜培訓及大型聚會與藝文活動統籌。",
      en: "Esther has served for many years in music education, performance, and worship ministry. Her work spans worship leading, piano, singing, composition, teaching, and large-event planning. As Face to Love's General Secretary and Music Director, she oversees original songs, music production, worship training, and ministry gatherings.",
    },
  },
  {
    name: { zh: "鐘涵筠", en: "Han-Yun Chung" },
    role: { zh: "行政同工", en: "Administrative Ministry Staff" },
    body: {
      zh: "鐘涵筠曾於多個非營利組織及社福機構服務，擁有十餘年社會工作與行政實務經驗，長期投入婦女、兒童及家庭關懷工作，服務領域涵蓋家庭暴力、性暴力防治、個案管理、教育宣導及方案企劃等。歷年曾服務於台灣世界展望會、原住民家庭暨婦女服務中心、高雄市婦女新知協會、現代婦女基金會等機構，累積豐富的助人工作經驗，培養專案執行、行政管理及跨領域整合能力，亦曾於欣興電子股份有限公司擔任 CAM 技術人員。現於 Face to Love 擔任行政同工，負責行政管理、活動企劃與事工推動，相信每一個生命都值得被愛，也盼望透過陪伴、教育與連結，讓更多人經歷愛與盼望，並看見生命的價值。",
      en: "Han-Yun Chung brings more than a decade of social-work and administrative experience from nonprofit and social-welfare organisations. Her long-term service with women, children, and families has included domestic- and sexual-violence prevention, case management, education, and programme planning. Her experience with World Vision Taiwan, Indigenous Family and Women's Service Center, Kaohsiung Women's Association, the Modern Women's Foundation, and industry has developed strengths in project delivery, administration, and cross-disciplinary coordination. At Face to Love, she supports administration, event planning, and ministry development. She believes every life is worthy of love and hopes that accompaniment, education, and connection will help more people encounter love, hope, and their own value.",
    },
  },
];

export const ministryAreas = [
  { key: "worship-music", title: { zh: "敬拜與音樂", en: "Worship & Music" }, body: { zh: "透過原創音樂、敬拜創作、錄音製作與影音內容，創作能帶給人力量、勇氣與盼望的作品，並透過音樂分享信仰與生命故事。", en: "Through original music, worship songwriting, recording, and media, we create work that carries strength, courage, and hope while sharing stories of faith and life." } },
  { key: "training", title: { zh: "培訓", en: "Training" }, body: { zh: "透過敬拜培訓、創作課程、敬拜訪談及跨教會交流，培育更多敬拜者與音樂事奉者，建立敬拜文化與生命。", en: "Through worship formation, creative courses, worship conversations, and interchurch exchange, we equip worshippers and music ministers and cultivate a culture of worship." } },
  { key: "mission", title: { zh: "宣教與跨文化", en: "Mission & Cross-Cultural" }, body: { zh: "透過跨文化交流、短期宣教、兒童營隊及福音行動，走進不同城市與國家，連結教會、服事社區，分享基督的愛。", en: "Through cross-cultural exchange, short-term mission, children's camps, and Gospel outreach, we enter cities and nations, connect churches, serve communities, and share Christ's love." } },
  { key: "events", title: { zh: "活動", en: "Events" }, body: { zh: "透過音樂會、敬拜聚集、特會及大型活動，串連教會、社區與不同世代，透過音樂、敬拜與生命故事傳遞信仰與盼望。", en: "Through concerts, worship gatherings, conferences, and larger events, we connect churches, communities, and generations through music, worship, and stories of faith and hope." } },
];

export const annualMusic = [
  { title: "Face to You", type: { zh: "單曲（美國製作）", en: "Single · Produced in the United States" }, url: "https://youtu.be/_xov9WOK3pk" },
  { title: "The God of Our Fathers", type: { zh: "單曲（Nashville 錄製）", en: "Single · Recorded in Nashville" }, url: "https://youtu.be/d9D0Sys-wWM" },
  { title: "起行", type: { zh: "《起行》專輯", en: "The Journey Album" }, url: "https://youtu.be/4JTB39GgXLc" },
  { title: "讓我們來登耶和華的山", type: { zh: "原創敬拜", en: "Original Worship" }, url: "https://www.youtube.com/watch?v=dctjad4hM7o" },
  { title: "Take My Hand", type: { zh: "原創敬拜", en: "Original Worship" }, url: "https://youtu.be/s_NZLOAgMPY" },
];

export const annualVideos = [
  { title: { zh: "《路，The Way》微電影（上）", en: "The Way · Short Film, Part I" }, series: "Music Videos", url: "https://youtu.be/9ryvuVyEB0" },
  { title: { zh: "《路，The Way》微電影（中）", en: "The Way · Short Film, Part II" }, series: "Music Videos", url: "https://youtu.be/EnnTnvBM138" },
  { title: { zh: "Face to You 敬拜之夜回顧", en: "Face to You Worship Night Recap" }, series: "Music Videos", url: "https://www.facebook.com/share/v/1DBRycSm5P/" },
  { title: { zh: "Jo's Talk｜你很寶貴", en: "Jo's Talk · You Are Precious" }, series: "Jo's Talk", url: "https://youtu.be/mgTxKbP3LbI" },
  { title: { zh: "敬拜，宣教使命的起點與動力", en: "Worship: The Starting Point and Power of Mission" }, series: "Friday Night On The Air", url: "https://youtu.be/cBOnyD8uANg" },
  { title: { zh: "Why Taiwan?", en: "Why Taiwan?" }, series: "Friday Night On The Air", url: "https://youtu.be/aijOPnDF6FA" },
];

export const contactInformation = {
  phone: "0952-040-915",
  email: "facetolove.taiwan@gmail.com",
  address: { zh: "106 台北市大安區忠孝東路四段181巷7弄3號B1（需預約）", en: "B1, No. 3, Alley 7, Lane 181, Sec. 4, Zhongxiao E. Rd., Da'an District, Taipei 106, Taiwan (by appointment)" },
  instagram: "@facetolove.taiwan",
  facebook: "facetolove.tw",
  donation: {
    holder: "中華民國FACE TO LOVE國度藝文推廣協會",
    bank: { zh: "國泰世華銀行（013）", en: "Cathay United Bank (013)" },
    account: "129 035 005 164",
    url: "https://donation.sinopac.com/OnlineSinoPac/OnlineSinopac/ProjList?OrgID=O107",
  },
};
