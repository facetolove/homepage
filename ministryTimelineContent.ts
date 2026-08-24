export type MinistryTimelineKey = "worship-music" | "training" | "mission" | "events";

type Localized = { zh: string; en: string };
type TimelineItem = { year: string; date: string; title: Localized; detail: Localized; location?: Localized; href?: string };

export const ministryTimelines: Record<MinistryTimelineKey, { eyebrow: Localized; title: Localized; lead: Localized; imageUrl: string; imagePosition: string; entries: TimelineItem[] }> = {
  "worship-music": {
    eyebrow: { zh: "WORSHIP & MUSIC · 敬拜與音樂", en: "WORSHIP & MUSIC" },
    title: { zh: "把每一首歌，寫成回應。", en: "Writing every song as a response." },
    lead: { zh: "從原創敬拜、國際錄音到影音創作，這些片段記錄我們如何以音樂分享信仰與生命故事。", en: "From original worship and international recording to visual storytelling, these moments trace how music carries stories of faith and life." },
    imageUrl: "/manus-storage/ministry-worship_abcef1a6.webp",
    imagePosition: "center 38%",
    entries: [
      { year: "108", date: "11.30", title: { zh: "《路》微電影與音樂分享會", en: "The Way · Film & Music Sharing" }, detail: { zh: "首次結合音樂與影像創作，讓故事與敬拜在同一個空間相遇。", en: "A first convergence of music and film, bringing story and worship into one space." }, href: "https://youtu.be/xAISPzcxQYA" },
      { year: "112", date: "全年", title: { zh: "Face to You 與 The God of Our Fathers 國際製作", en: "International production of two singles" }, detail: { zh: "委託美國音樂人製作首支單曲，並於 Nashville 完成錄音，展開國際音樂合作。", en: "The first single was produced with U.S. musicians and recorded in Nashville, beginning an international music partnership." }, href: "https://youtu.be/_xov9WOK3pk" },
      { year: "113", date: "10 月", title: { zh: "赴 Nashville 錄製完整專輯", en: "Full-album recording in Nashville" }, detail: { zh: "三首作品於 Nashville 完成錄音與製作，深化與國際音樂團隊的同行。", en: "Three songs were recorded and produced in Nashville, deepening collaboration with an international music team." } },
      { year: "114", date: "01.12", title: { zh: "《起行》專輯全球上架", en: "The Journey released globally" }, detail: { zh: "I will praise Him、首先與末後的、起行正式發行，讓敬拜走向更遠的地方。", en: "I Will Praise Him, First and Last, and The Journey were released for listeners around the world." }, href: "https://youtu.be/4JTB39GgXLc" },
      { year: "115", date: "05.15", title: { zh: "Take My Hand", en: "Take My Hand" }, detail: { zh: "持續推出原創敬拜作品，以新的歌回應這個季節。", en: "A continuing original worship release, written in response to this season." }, href: "https://youtu.be/s_NZLOAgMPY" },
    ],
  },
  training: {
    eyebrow: { zh: "TRAINING · 培訓", en: "TRAINING" },
    title: { zh: "為敬拜者，預備一個成長的空間。", en: "Making room for worshippers to grow." },
    lead: { zh: "敬拜訓練、創作課程、訪談與跨教會交流，讓恩賜與生命在同行中慢慢成熟。", en: "Worship training, creative courses, conversations, and interchurch exchange help gifts and lives mature in community." },
    imageUrl: "/manus-storage/ministry-training_009a9c47.jpg",
    imagePosition: "center 30%",
    entries: [
      { year: "114", date: "01.11", title: { zh: "音樂人聚集 × 創作故事館", en: "Musicians Gathering × Creative Story House" }, detail: { zh: "以敬拜創作訓練開展新的培育與交流空間。", en: "A worship songwriting training gathering opened a new space for formation and exchange." }, location: { zh: "Face to Love", en: "Face to Love" } },
      { year: "114", date: "04.06–06.22", title: { zh: "宜蘭新希望懷恩教會敬拜課程", en: "Worship training in Yilan" }, detail: { zh: "從敬拜團訓練到「焦點 × 恩膏 × 任務」課程系列，陪伴團隊建立健康文化。", en: "From team training to the Focus × Anointing × Mission course series, walking with teams toward a healthy culture." }, location: { zh: "宜蘭新希望懷恩教會", en: "New Hope Grace Church, Yilan" } },
      { year: "115", date: "02.28–03.01", title: { zh: "香港敬拜工作坊", en: "Hong Kong Worship Workshop" }, detail: { zh: "在跨地域同行中分享敬拜與音樂的學習。", en: "Sharing learning in worship and music through cross-regional fellowship." }, location: { zh: "香港", en: "Hong Kong" } },
      { year: "115", date: "04.17–18", title: { zh: "Make Room 敬拜特會與訓練", en: "Make Room worship gathering & training" }, detail: { zh: "與 Andrew Hopkins 牧師同行，讓敬拜、裝備與相遇彼此連結。", en: "With Pastor Andrew Hopkins, worship, equipping, and encounter were held together." } },
      { year: "115", date: "10.10–07.31", title: { zh: "Friday Night On The Air", en: "Friday Night On The Air" }, detail: { zh: "以信息分享、線上敬拜之夜與敬拜訪談，逐步建立固定的培育平台。", en: "Messages, online worship nights, and worship interviews formed a growing platform for formation." }, href: "https://youtu.be/cBOnyD8uANg" },
    ],
  },
  mission: {
    eyebrow: { zh: "MISSION & CROSS-CULTURAL · 宣教與跨文化", en: "MISSION & CROSS-CULTURAL" },
    title: { zh: "走向不同的地方，也走向彼此。", en: "Going to different places, and toward one another." },
    lead: { zh: "透過國際交流、短期宣教、兒童營隊與福音行動，與教會及社區一起分享基督的愛。", en: "Through international exchange, short-term mission, children’s camps, and Gospel outreach, we share Christ’s love with churches and communities." },
    imageUrl: "/manus-storage/ministry-mission-web_bdb4e109.jpg",
    imagePosition: "center 55%",
    entries: [
      { year: "108", date: "07", title: { zh: "美國教會青年營會", en: "U.S. church youth camp" }, detail: { zh: "受邀音樂演出，開啟海外交流的第一段旅程。", en: "An invited music performance opened the first chapter of overseas exchange." }, location: { zh: "美國", en: "United States" } },
      { year: "112", date: "全年", title: { zh: "丹佛敬拜之夜與 Nashville 合作", en: "Denver worship night & Nashville partnership" }, detail: { zh: "舉辦敬拜之夜、參訪教會，並因音樂製作建立跨國連結。", en: "A worship night, church visits, and music production together built cross-border partnership." }, location: { zh: "美國丹佛／Nashville", en: "Denver / Nashville, U.S." } },
      { year: "114", date: "06.12–07.31", title: { zh: "日本與美國教會交流", en: "Church exchange in Japan and the U.S." }, detail: { zh: "走訪 Awakening Tokyo Church 與 Heart of Life Church，在敬拜、觀摩與音樂交流中同行。", en: "Visits with Awakening Tokyo Church and Heart of Life Church brought shared worship, learning, and musical exchange." } },
      { year: "115", date: "03.13–14", title: { zh: "台美文化交流營", en: "Taiwan–U.S. culture exchange camp" }, detail: { zh: "Heart of Life Church 與宜蘭新希望懷恩教會一起建立文化與信仰的交流。", en: "Heart of Life Church and New Hope Grace Church, Yilan created a space for cultural and faith exchange." } },
      { year: "115", date: "07.06–18", title: { zh: "天外奇蹟暑期營與台東短宣", en: "Summer camp & Taitung short-term mission" }, detail: { zh: "與台灣各地教會及宣教夥伴同行，陪伴兒童與社區。", en: "Walking with churches and mission partners across Taiwan to accompany children and communities." } },
    ],
  },
  events: {
    eyebrow: { zh: "EVENTS · 活動", en: "EVENTS" },
    title: { zh: "讓聚集成為故事，也成為見證。", en: "Gatherings become stories, and stories become witness." },
    lead: { zh: "音樂會、敬拜聚集、特會與大型活動，讓不同世代在一首歌與一個真實故事中相遇。", en: "Concerts, worship gatherings, conferences, and major events create encounters across generations through song and true stories." },
    imageUrl: "/manus-storage/ministry-events_8cca0c01.jpg",
    imagePosition: "center 30%",
    entries: [
      { year: "108", date: "11.30", title: { zh: "《路》微電影與音樂分享會", en: "The Way · Film & Music Sharing" }, detail: { zh: "以音樂與影像邀請人回望生命中的路。", en: "An invitation to look back at the paths of life through music and film." } },
      { year: "112", date: "02.17–12.19", title: { zh: "Face to You 敬拜之夜與愛與希望聖誕音樂會", en: "Face to You worship night & Christmas concert" }, detail: { zh: "從台北、宜蘭到美國丹佛，以敬拜與音樂串起不同地方的相遇。", en: "From Taipei and Yilan to Denver, worship and music brought people together in different places." } },
      { year: "113", date: "09.06–10.13", title: { zh: "《起行》音樂會與美國敬拜之夜", en: "The Journey concert & U.S. worship night" }, detail: { zh: "讓新專輯、現場敬拜與跨文化同行在同一年發生。", en: "A year in which a new album, live worship, and cross-cultural partnership converged." } },
      { year: "115", date: "04.17–06.24", title: { zh: "Make Room 敬拜特會與敬拜之夜", en: "Make Room gatherings" }, detail: { zh: "一連串特會與敬拜之夜，為人預備停下來、重新回應神的空間。", en: "A series of gatherings made space to pause and respond to God again." } },
      { year: "115", date: "09.04", title: { zh: "Face to Love 五週年《Cross Road》演唱會", en: "Face to Love 5th Anniversary · Cross Road" }, detail: { zh: "免費入場、自由奉獻；一起敬拜並見證五年的故事。", en: "Free admission and a free-will offering: worship together and witness five years of stories." }, location: { zh: "台北市大同區民權西路 106 號 B1", en: "B1, No. 106, Minquan W. Rd., Datong District, Taipei" } },
    ],
  },
};
