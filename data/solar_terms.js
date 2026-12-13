// 二十四節氣傳統農諺與現代農改場對照（小奈第二批 v2 交付，2025 節氣日依中央氣象署 2025cal.pdf）
// 獨立資料檔（2026-12-13 反重力接進遊戲），由 index.html 載入。
const SOLAR_TERMS_2025 = [
  {
    "term": "小寒",
    "date_2025": "2025-01-05",
    "saying": "小寒大冷人馬安",
    "saying_meaning": "冬至過後進入小寒時節，天氣應該順應時序轉冷，人和牲畜才不容易發生災疫。",
    "modern_note": "台灣平地冬季氣候不像中國北方嚴寒，依中央氣象署統計，全台平地全年平均最低溫皆高於 14.4 度，但 1 月受大陸冷高壓南下影響仍是全年較冷時段。農業部食農教育資訊整合平臺指出，小寒期間台灣中北部葉菜（如萵苣、芹菜、高麗菜）與養殖魚塭易因冷氣團造成氣溫驟降而發生寒害，現代農漁業重點在於依預報提前防寒。",
    "sources": [
      "https://fae.moa.gov.tw/theme_data.php?theme=topics&sub_theme=knowledge&id=35",
      "https://kids.moa.gov.tw/view.php?func=solar&id=1",
      "https://www.cwa.gov.tw/Data/astronomy/season/2025cal.pdf"
    ]
  },
  {
    "term": "大寒",
    "date_2025": "2025-01-20",
    "saying": "大寒不寒，人馬不安",
    "saying_meaning": "大寒是一年中最冷的時節，理應天寒讓害蟲減少；如果大寒不夠冷，人畜與作物就容易遭遇災殃。",
    "modern_note": "中央氣象署統計 1989 至 2018 年各測站最低溫發生日期顯示，台灣一年中最冷的時段確實多落在 1 月下旬大寒前後。不過台灣平地不會結冰封凍，農業部食農教育資訊整合平臺說明，北部大寒適合栽培紅菜頭、茼蒿、菠菜等耐寒蔬菜，同時須留意寒流防寒。",
    "sources": [
      "https://fae.moa.gov.tw/theme_data.php?theme=topics&sub_theme=knowledge&id=35",
      "https://www.cwa.gov.tw/Data/astronomy/season/2025cal.pdf"
    ]
  },
  {
    "term": "立春",
    "date_2025": "2025-02-03",
    "saying": "立春落雨透清明",
    "saying_meaning": "立春當天如果下雨，直到清明節之前都會經常下雨。",
    "modern_note": "以台灣北部氣候來看，這句農諺反映出 2 至 4 月春雨季多雨的大趨勢，但並非以立春單日天氣精準決定未來兩個月晴雨。中央氣象署分區雨量資料指出，北部 2 至 4 月進入春雨季，日均雨量升至約 6 毫米，為冬季的兩倍；農業部食農教育平臺指出，立春時北部因季風影響仍冷，適合種植茄子、番茄、大蔥與牛蒡。",
    "sources": [
      "https://fae.moa.gov.tw/theme_data.php?theme=topics&sub_theme=knowledge&id=38",
      "https://www.cwa.gov.tw/Data/astronomy/season/2025cal.pdf"
    ]
  },
  {
    "term": "雨水",
    "date_2025": "2025-02-18",
    "saying": "雨水連綿是豐年，農夫不用力耕田",
    "saying_meaning": "雨水時節若能降下適度綿延的春雨，有利翻土耕作與作物生長，預兆當年農作豐收。",
    "modern_note": "這句農諺在台灣具有明顯的南北差異，北部相當貼近實際氣候，中南部則較不適用。農業部食農教育平臺與中央氣象署資料均顯示，雨水節氣時東北季風與高空暖濕西風輻合成雲致雨，降雨多集中在北部地區，南部仍屬乾季少雨；北部此時適合播種絲瓜、辣椒、韭菜與萵苣。",
    "sources": [
      "https://fae.moa.gov.tw/theme_data.php?theme=topics&sub_theme=knowledge&id=38",
      "https://www.cwa.gov.tw/Data/astronomy/season/2025cal.pdf"
    ]
  },
  {
    "term": "驚蟄",
    "date_2025": "2025-03-05",
    "saying": "未驚蟄打雷，會四十九日烏",
    "saying_meaning": "如果在驚蟄節氣之前就先打雷，接下來可能會連續四十九天都是陰雨綿綿的天氣。",
    "modern_note": "春雷的氣象成因是春季鋒面南下，冷暖空氣交會引發旺盛對流帶來雷雨。農業部食農教育平臺指出，驚蟄前後是中北部一期水稻插秧盛期，北部也適合種植胡瓜、茭白筍與落花生；若驚蟄前提前打雷雖可能伴隨春雨鋒面多雨，但連續四十九天陰雨的長期預測缺乏現代氣象學根據。",
    "sources": [
      "https://fae.moa.gov.tw/theme_data.php?theme=topics&sub_theme=knowledge&id=42",
      "https://www.cwa.gov.tw/Data/astronomy/season/2025cal.pdf"
    ]
  },
  {
    "term": "春分",
    "date_2025": "2025-03-20",
    "saying": "春分前好布田，春分後好種豆",
    "saying_meaning": "春分之前適合完成水稻插秧，春分過後氣溫漸暖，則適合播種豆類等旱作。",
    "modern_note": "這句農諺相當符合台灣北部地區的傳統農事節奏（南部插秧時程較早）。農業部食農教育平臺指出，春分晝夜等長、之後白晝漸長，北部適合種植苦瓜、空心菜、菜豆與山藥；但此時正值春季鋒面與季風交替，氣溫忽冷忽熱，田間管理須特別留意病蟲害防治。",
    "sources": [
      "https://fae.moa.gov.tw/theme_data.php?theme=topics&sub_theme=knowledge&id=42",
      "https://kids.moa.gov.tw/view.php?func=solar&subfunc=view&id=6",
      "https://www.cwa.gov.tw/Data/astronomy/season/2025cal.pdf"
    ]
  },
  {
    "term": "清明",
    "date_2025": "2025-04-04",
    "saying": "清明芋，穀雨薑",
    "saying_meaning": "清明時節適合種植芋頭，到了穀雨時節則適合種植生薑。",
    "modern_note": "清明時節台灣北部仍受春雨鋒面影響。中央氣象署統計 2000 至 2019 年清明前後降雨機率指出，基隆、北部山區及花蓮約有五成機率下雨，中南部則較乾燥。農業部食農教育平臺說明，清明時天氣漸暖、雨量增多，北部適合栽培莧菜、萵苣、茭白筍與甘藷，但若遇北風降溫或霪雨連綿會影響作物生長。",
    "sources": [
      "https://fae.moa.gov.tw/theme_data.php?theme=topics&sub_theme=knowledge&id=2",
      "https://www.cwa.gov.tw/Data/astronomy/season/2025cal.pdf"
    ]
  },
  {
    "term": "穀雨",
    "date_2025": "2025-04-20",
    "saying": "穀雨寒死虎母",
    "saying_meaning": "雖然已經過了清明來到暮春的穀雨，但偶爾仍有冷鋒過境造成氣溫驟降，冷到連母老虎都會受不了。",
    "modern_note": "在台灣北部仍有一定寫實性。中央氣象署氣候資料指出，1 至 5 月台灣仍受大陸冷高壓影響，端午節前仍有機會出現較低氣溫，只是在全球暖化趨勢下發生機率已逐漸降低。農業部食農教育平臺提醒，穀雨時節冷熱無常，突來冷鋒容易影響稻作孕穗與春茶品質。",
    "sources": [
      "https://fae.moa.gov.tw/theme_data.php?theme=topics&sub_theme=knowledge&id=2",
      "https://kids.moa.gov.tw/view.php?func=solar&id=8",
      "https://www.cwa.gov.tw/Data/astronomy/season/2025cal.pdf"
    ]
  },
  {
    "term": "立夏",
    "date_2025": "2025-05-05",
    "saying": "立夏北，無水通磨墨",
    "saying_meaning": "立夏當天如果吹北風，預兆接下來天氣偏乾少雨，連磨墨的水都不夠。",
    "modern_note": "立夏進入 5 月，正是台灣冬季東北季風轉換為夏季西南季風的過渡期。中央氣象署氣候資料指出，5 月中旬起南方暖濕西南季風北推與北方冷空氣交會，才會形成梅雨滯留鋒面；若北方冷空氣過強而西南季風尚未建立，水氣不足確實容易偏乾。農業部食農教育平臺指出，立夏時北部適合種植黃秋葵、芥菜與甘藷。",
    "sources": [
      "https://fae.moa.gov.tw/theme_data.php?theme=topics&sub_theme=knowledge&id=6",
      "https://kids.moa.gov.tw/view.php?func=solar&id=9",
      "https://www.cwa.gov.tw/Data/astronomy/season/2025cal.pdf"
    ]
  },
  {
    "term": "小滿",
    "date_2025": "2025-05-21",
    "saying": "小滿雨水相趕",
    "saying_meaning": "小滿時節一場雨接著一場雨到來，正是台灣進入梅雨季的多雨時期。",
    "modern_note": "這句農諺在台灣（包含北部）準確度相當高。中央氣象署統計指出，台灣西半部雨量約在 5 月中旬快速上升，小滿至芒種期間受梅雨滯留鋒面影響是全台顯著多雨期，梅雨約占北部年雨量 25%。農業部食農教育平臺提醒此時須疏通田間排水溝渠防根腐，北部適種大蔥、胡瓜、茄子與菜豆。",
    "sources": [
      "https://fae.moa.gov.tw/theme_data.php?theme=topics&sub_theme=knowledge&id=6",
      "https://www.cwa.gov.tw/Data/astronomy/season/2025cal.pdf"
    ]
  },
  {
    "term": "芒種",
    "date_2025": "2025-06-05",
    "saying": "四月芒種雨，五月無乾土，六月火燒埔",
    "saying_meaning": "農曆四月芒種前後若下雨，整個農曆五月都會潮濕多雨，到了農曆六月則會轉為酷熱乾旱。",
    "modern_note": "這句農諺高度符合台灣的季節氣候轉換。中央氣象署 30 年統計顯示，台灣全年平均降水量的第一個極大值正落在芒種（6 月上中旬梅雨高峰），芒種過後轉由副熱帶高壓主導，6 月下旬梅雨結束後隨即進入酷熱盛夏。農業部食農教育平臺指出，芒種前後北部適種分蔥、蔥與胡瓜。",
    "sources": [
      "https://fae.moa.gov.tw/theme_data.php?theme=topics&sub_theme=knowledge&id=16",
      "https://kids.moa.gov.tw/view.php?func=solar&id=11",
      "https://www.cwa.gov.tw/Data/astronomy/season/2025cal.pdf"
    ]
  },
  {
    "term": "夏至",
    "date_2025": "2025-06-21",
    "saying": "夏至，風颱就出世",
    "saying_meaning": "過了夏至之後，梅雨季逐漸結束，台灣開始進入颱風生成的季節。",
    "modern_note": "這句農諺大致符合台灣的氣候節律。中央氣象署統計指出，6 月下旬雨量下降宣告梅雨結束，隨後 7 至 9 月進入颱風為主要雨源的夏季，6 月下旬至 10 月為西北太平洋颱風活動高峰期。農業部食農教育平臺指出，北部此時適合種植小白菜、蘿蔔與金針菜，並應留意防颱。",
    "sources": [
      "https://fae.moa.gov.tw/theme_data.php?theme=topics&sub_theme=knowledge&id=16",
      "https://www.cwa.gov.tw/Data/astronomy/season/2025cal.pdf"
    ]
  },
  {
    "term": "小暑",
    "date_2025": "2025-07-07",
    "saying": "小暑過，一日熱三分",
    "saying_meaning": "過了小暑之後，天氣一天比一天更加炎熱，逐步邁向盛夏最熱的時期。",
    "modern_note": "這句農諺在台灣（特別是北部地區）相當準確。中央氣象署 30 年統計指出，北部地區由小暑至立秋平均最高氣溫為全台最高，皆大於 33 度，且氣溫在夏至後持續攀升至 7 月下旬大暑前後才達高峰。農業部食農教育平臺指出，小暑時北部適種芹菜、越瓜與甘藷。",
    "sources": [
      "https://fae.moa.gov.tw/theme_data.php?theme=topics&sub_theme=knowledge&id=17",
      "https://kids.moa.gov.tw/view.php?func=solar&id=13",
      "https://www.cwa.gov.tw/Data/astronomy/season/2025cal.pdf"
    ]
  },
  {
    "term": "大暑",
    "date_2025": "2025-07-22",
    "saying": "大暑有青粟無青米",
    "saying_meaning": "到了大暑時節，台北等北部地區的一期稻作即使稻殼外觀還帶青色，裡面的米粒都已成熟飽滿，全部可以收割。",
    "modern_note": "此諺語是針對台灣北部稻作生育期的寫實紀錄。農業部食農教育平臺指出，台北地區一期稻作至大暑已全數可收割；氣象方面，中央氣象署長期統計證實台灣多數測站一年中最高溫的時期就落在 7 月下旬大暑左右，且北部夏季午後對流旺盛，常出現短時強降雨的西北雨。",
    "sources": [
      "https://fae.moa.gov.tw/theme_data.php?theme=topics&sub_theme=knowledge&id=17",
      "https://kids.moa.gov.tw/view.php?func=solar&id=14",
      "https://www.ia.gov.tw/zh-TW/fun/StoryContent?a=173&id=343&p=1&listid=173",
      "https://www.cwa.gov.tw/Data/astronomy/season/2025cal.pdf"
    ]
  },
  {
    "term": "立秋",
    "date_2025": "2025-08-07",
    "saying": "雷打秋，年冬高地半收，低地水漂流",
    "saying_meaning": "立秋當天如果打雷，預兆下半年二期稻作收成不佳，高地減收一半，低窪地區則容易淹水成災。",
    "modern_note": "以台灣氣候來說，立秋（8 月上旬）並無明顯秋意，反而正處高溫與颱風豪雨高峰。中央氣象署統計顯示，北部立秋期間平均最高溫仍大於 33 度，且全台全年平均降水量的第二個極大值正落在立秋（主要來自颱風降水），低窪農田確實易有淹水風險，但以立秋單日打雷預測整季收成並無氣象統計依據。北部此時適種大蔥、芹菜、花椰菜與甘藍。",
    "sources": [
      "https://fae.moa.gov.tw/theme_data.php?theme=topics&sub_theme=knowledge&id=18",
      "https://www.cwa.gov.tw/Data/astronomy/season/2025cal.pdf"
    ]
  },
  {
    "term": "處暑",
    "date_2025": "2025-08-23",
    "saying": "處暑，會曝死老鼠",
    "saying_meaning": "雖然已進入秋季的處暑節氣，但白天陽光依然毒辣酷熱，熱到連老鼠都可能被曬死。",
    "modern_note": "這句農諺在台灣（包含北部）相當寫實。中央氣象署氣候資料指出，7 至 8 月全台仍受副熱帶高壓主導，北部維持高均溫與強日照，正是民間所稱的秋老虎。農業部食農教育平臺指出，8 月下旬仍為颱風旺季，須防強風豪雨，北部此時適合種植菜豆、芥蘭菜、甘藷與高麗菜。",
    "sources": [
      "https://fae.moa.gov.tw/theme_data.php?theme=topics&sub_theme=knowledge&id=18",
      "https://www.cwa.gov.tw/Data/astronomy/season/2025cal.pdf"
    ]
  },
  {
    "term": "白露",
    "date_2025": "2025-09-07",
    "saying": "白露大落大白",
    "saying_meaning": "白露時節如果下大雨，二期水稻正值孕穗抽穗期，容易造成授粉不良而出現大量白穗（空包彈）。",
    "modern_note": "此諺語在農藝生理上有明確根據。農業部食農教育平臺說明，白露時二期水稻正值孕穗抽穗期，遇豪雨強風確實易致白穗減產；臺南區農業改良場亦指出，白露起早晚溫差增大、晨間易凝結露水，極易誘發瓜類、十字花科及葉菜類露菌病，北部此時適種菜豆、菠菜、萵苣與青椒。",
    "sources": [
      "https://fae.moa.gov.tw/theme_data.php?theme=topics&sub_theme=knowledge&id=22",
      "https://www.cwa.gov.tw/Data/astronomy/season/2025cal.pdf"
    ]
  },
  {
    "term": "秋分",
    "date_2025": "2025-09-23",
    "saying": "秋分暝日對分",
    "saying_meaning": "秋分這一天太陽直射赤道，白天與黑夜的時間一樣長，之後北半球逐漸進入晝短夜長。",
    "modern_note": "天文與氣候特徵皆準確。中央氣象署氣候資料指出，9 月下旬以後亞洲大陸冷氣團勢力漸強，入秋首道鋒面平均於 9 月 18 日前後影響台灣，東北季風逐漸建立，北部與東北部開始轉為迎風面降雨。農業部食農教育平臺指出，北部此時適合栽培韭菜、萵苣、白菜與胡蘿蔔等秋冬蔬菜。",
    "sources": [
      "https://fae.moa.gov.tw/theme_data.php?theme=topics&sub_theme=knowledge&id=22",
      "https://www.cwa.gov.tw/Data/astronomy/season/2025cal.pdf"
    ]
  },
  {
    "term": "寒露",
    "date_2025": "2025-10-08",
    "saying": "九月颱，無人知",
    "saying_meaning": "農曆九月（國曆 10 月寒露前後）已過一般人認知的夏季颱風季，防颱警覺鬆懈，若有秋颱來襲往往令人措手不及。",
    "modern_note": "這句農諺在台灣（特別是北部與東北部）具有高度警示價值。中央氣象署統計指出，秋季颱風強度常偏強，且 10 月後東北季風風向漸穩，秋颱與東北季風產生共伴效應時常在北部與東北部引發致災性豪雨，而中南部則自寒露起進入枯水期。北部此時適合種植蘿蔔、馬鈴薯與豌豆。",
    "sources": [
      "https://fae.moa.gov.tw/theme_data.php?theme=topics&sub_theme=knowledge&id=26",
      "https://www.cwa.gov.tw/Data/astronomy/season/2025cal.pdf"
    ]
  },
  {
    "term": "霜降",
    "date_2025": "2025-10-23",
    "saying": "霜降，風颱走去藏",
    "saying_meaning": "到了霜降節氣之後，天氣轉涼，颱風季節也就跟著結束了。",
    "modern_note": "這句農諺在台灣不完全準確。農業部食農教育平臺明確指出，實際上一直到 11 月台灣仍有颱風侵襲紀錄；此外台灣平地地處亞熱帶與熱帶，並無平地結霜紀錄，中央氣象署資料亦指出霜降在台不具字面降霜意義，此時北部受鋒面影響仍有降雨峰值，北部適種高麗菜、刈菜與馬鈴薯。",
    "sources": [
      "https://fae.moa.gov.tw/theme_data.php?theme=topics&sub_theme=knowledge&id=26",
      "https://www.cwa.gov.tw/Data/astronomy/season/2025cal.pdf"
    ]
  },
  {
    "term": "立冬",
    "date_2025": "2025-11-07",
    "saying": "立冬過，稻仔一日黃三分，有青粟無青菜",
    "saying_meaning": "立冬過後稻穗加速轉黃，中南部地區二期稻作此時皆已成熟可收穫（註：農業部各官方平臺對全句僅提供此統一釋義，查無官方或學術文獻針對「有青粟無青菜」五字提供逐字訓詁）。",
    "modern_note": "農業部食農教育平臺指出，立冬在氣候上代表東北季風增強、北方冷空氣開始頻繁南下，中南部進入二期稻作收割尾聲與冬季裡作蔬菜播種期；北部則因東北季風迎風面轉為濕涼多雨，日照減少，但氣溫轉涼正適合菠菜、白蘿蔔、白菜與萵苣等冷涼葉菜與根莖類生長。",
    "sources": [
      "https://fae.moa.gov.tw/theme_data.php?theme=topics&sub_theme=knowledge&id=28",
      "https://kids.moa.gov.tw/view.php?func=solar&id=21",
      "https://www.ia.gov.tw/zh-TW/fun/StoryContent?a=173&id=350&p=1&listid=173",
      "https://www.frs.gov.tw/view.php?theme=saying&subtheme=&id=222",
      "https://www.cwa.gov.tw/Data/astronomy/season/2025cal.pdf"
    ]
  },
  {
    "term": "小雪",
    "date_2025": "2025-11-22",
    "saying": "月內若陳（響）雷，豬牛飼不肥",
    "saying_meaning": "農曆十月小雪時節已入冬，正常氣候應不再打雷；若入冬後仍聽見雷聲，代表天候異常不順，會影響往後各種作物生長，且豬牛等六畜容易發生災疫、不易養肥。",
    "modern_note": "台灣平地小雪並不降雪，特徵為東北季風增強與偶見十月小陽春暖陽；若出現異常雷雨或劇烈溫差易誘發病害。北部適種萵苣、芹菜與刈菜，中南部適合大蔥、玉米與胡瓜，農友須注意防風與排水。",
    "sources": [
      "https://fae.moa.gov.tw/theme_data.php?theme=topics&sub_theme=knowledge&id=28",
      "https://kmweb.moa.gov.tw/theme_data.php?theme=solar_terms&id=325",
      "https://www.ia.gov.tw/zh-TW/fun/StoryContent?a=173&id=351&p=1&listid=173",
      "https://kids.moa.gov.tw/view.php?func=solar&id=22",
      "https://www.cwa.gov.tw/Data/astronomy/season/2025cal.pdf"
    ]
  },
  {
    "term": "大雪",
    "date_2025": "2025-12-07",
    "saying": "冬天雨，卡貴麻油",
    "saying_meaning": "冬天的雨水比麻油還要珍貴，形容冬季降雨稀少對農作物十分重要。",
    "modern_note": "這句農諺在台灣具有鮮明的區域對比。農業部食農教育平臺指出，大雪過後台灣受鋒面與東北季風影響，降雨多集中在北部與東部地區，因此這句諺語對冬季進入枯水期、常鬧水荒的中南部非常貼切，但對濕冷多雨的北部地區則相反；此外大雪起寒流開始頻繁南下，農作物與魚塭皆須防範寒害。",
    "sources": [
      "https://fae.moa.gov.tw/theme_data.php?theme=topics&sub_theme=knowledge&id=32",
      "https://www.cwa.gov.tw/Data/astronomy/season/2025cal.pdf"
    ]
  },
  {
    "term": "冬至",
    "date_2025": "2025-12-21",
    "saying": "冬至烏，過年酥",
    "saying_meaning": "冬至當天如果是陰雨天，隔年農曆過年就會是放晴的好天氣。",
    "modern_note": "天文上冬至太陽直射南回歸線、北半球晝最短夜最長，這一點完全準確。但以現代氣象學來看，台灣冬季受短期鋒面與東北季風週期性波動影響，冬至單日陰晴與一個多月後的農曆春節天氣之間並無科學因果關聯，農業部與中央氣象署資料皆建議將此類占候諺語視為民俗觀察，實際農事防寒與採收仍應以氣象預報為準。",
    "sources": [
      "https://fae.moa.gov.tw/theme_data.php?theme=topics&sub_theme=knowledge&id=32",
      "https://www.cwa.gov.tw/Data/astronomy/season/2025cal.pdf"
    ]
  }
];
