// 台灣農會蔬果評鑑（6 項具備真實歷史／官方實測上下限之作物）與 18 項純娛樂成就定義
// 獨立資料檔（2026-12-13 反重力查證並實裝），由 index.html 載入。

const CONTEST_SPECS = {
  '74': {
    code: '74',
    category: 'sugar',
    title: '玉女小番茄・糖度評鑑',
    eventRef: '臺南區農改場「健康優質設施小果番茄競賽」',
    metricName: '平均糖度',
    unit: '°Brix',
    decimals: 1,
    minVal: 9.0,
    maxVal: 12.5,
    healthReq: 85,
    agronomyTip: '防雨溫網室避雨防裂果（+顯著）、施用台肥生技 1 號有機肥、維持土壤 pH 6.0～6.8',
    sourceNote: '農業部設施番茄試驗糖度 9.1～11.0 °Brix；2021–2022 全國冠軍平均 12.3 °Brix；2027 屆冠軍獎金 3 萬元、亞軍 1.2 萬元。',
    sourceUrl: 'https://kmweb.moa.gov.tw/knowledgebase.php?id=415344',
    tiers: [
      { id: 'honorable', label: '佳作', minScore: 10.2, prize: 2000 },
      { id: 'bronze', label: '季軍', minScore: 11.0, prize: 5000 },
      { id: 'silver', label: '亞軍', minScore: 11.6, prize: 12000 },
      { id: 'gold', label: '冠軍', minScore: 12.1, prize: 30000 }
    ]
  },
  FY6: {
    code: 'FY6',
    category: 'sugar',
    title: '甜玉米・鮮食糖度評鑑',
    eventRef: '農業部玉米鮮食品質評鑑基準',
    metricName: '果穗糖度',
    unit: '°Brix',
    decimals: 1,
    minVal: 12.0,
    maxVal: 17.5,
    healthReq: 85,
    agronomyTip: '於春秋適溫季（2～4、8～10 月）栽培、施用有機肥、維持土壤 pH 6.0～6.8',
    sourceNote: '農業部「玉米主題館」：甜質種糖度 8～18 °Brix，其中超甜玉米（sh2 基因）含糖量 12～17 °Brix。',
    sourceUrl: 'https://kmweb.moa.gov.tw/subject/subject.php?id=31646',
    tiers: [
      { id: 'honorable', label: '佳作', minScore: 14.0, prize: 1500 },
      { id: 'bronze', label: '季軍', minScore: 15.2, prize: 4000 },
      { id: 'silver', label: '亞軍', minScore: 16.2, prize: 8000 },
      { id: 'gold', label: '冠軍', minScore: 16.9, prize: 15000 }
    ]
  },
  LA1: {
    code: 'LA1',
    category: 'size',
    title: '初秋高麗菜・競重大賽',
    eventRef: '澎湖烏崁高麗菜王／農會巨菜競賽',
    metricName: '單球重量',
    unit: 'kg',
    decimals: 2,
    minVal: 2.00,
    maxVal: 5.50,
    healthReq: 85,
    agronomyTip: '平地秋冬冷涼季（9～2 月）種植、施用有機肥、維持土壤 pH 6.0～6.8（防根瘤）',
    sourceNote: '農業知識入口網甘藍秋冬單球重 1.8～3.0 kg 以上；澎湖烏崁高麗菜王參賽門檻 6 台斤（3.6 kg）、獎勵金 2,000 元（註：半年特種巨無霸可達 13～21 kg）。',
    sourceUrl: 'https://kmweb.moa.gov.tw/knowledgebase.php?id=365199',
    tiers: [
      { id: 'honorable', label: '佳作', minScore: 3.20, prize: 2000 },
      { id: 'bronze', label: '季軍', minScore: 3.80, prize: 5000 },
      { id: 'silver', label: '亞軍', minScore: 4.40, prize: 10000 },
      { id: 'gold', label: '冠軍', minScore: 4.95, prize: 20000 }
    ]
  },
  SA3: {
    code: 'SA3',
    category: 'size',
    title: '白蘿蔔・菜頭競重大賽',
    eventRef: '桃園觀音農民節蔬菜競大比賽',
    metricName: '單根重量',
    unit: 'kg',
    decimals: 2,
    minVal: 1.00,
    maxVal: 5.45,
    healthReq: 85,
    agronomyTip: '先將台北黏土改良為疏鬆壤土（+顯著，防分叉）、施用有機肥、維持 pH 6.0～6.8',
    sourceNote: '農業部食農教育平臺二林特優級重達 1.0 kg；2024 桃園觀音蔬菜競大蘿蔔組第 1 名重達 9.08 台斤（約 5.45 kg）。',
    sourceUrl: 'https://fae.moa.gov.tw/theme_data.php?theme=topics&sub_theme=knowledge&id=4746',
    tiers: [
      { id: 'honorable', label: '佳作', minScore: 2.20, prize: 1500 },
      { id: 'bronze', label: '季軍', minScore: 3.20, prize: 4000 },
      { id: 'silver', label: '亞軍', minScore: 4.10, prize: 8000 },
      { id: 'gold', label: '冠軍', minScore: 4.85, prize: 15000 }
    ]
  },
  FF1: {
    code: 'FF1',
    category: 'size',
    title: '絲瓜・鮮嫩優果評鑑',
    eventRef: '農業部圓筒絲瓜品種優良規格基準',
    metricName: '單果重量',
    unit: 'g',
    decimals: 0,
    minVal: 500,
    maxVal: 850,
    healthReq: 85,
    agronomyTip: '不罩密閉防蟲網讓蜜蜂自然授粉（+顯著）、施用有機肥、維持土壤 pH 6.0～6.8',
    sourceNote: '農業部「絲瓜主題館」＆種苗場：白皮圓筒適收期 400～600 g、高雄 4 號 670 g、東光 750 g、種苗 3 號平均 795 g。',
    sourceUrl: 'https://kmweb.moa.gov.tw/knowledgebase.php?id=426853',
    tiers: [
      { id: 'honorable', label: '佳作', minScore: 640, prize: 1200 },
      { id: 'bronze', label: '季軍', minScore: 700, prize: 3000 },
      { id: 'silver', label: '亞軍', minScore: 760, prize: 6000 },
      { id: 'gold', label: '冠軍', minScore: 810, prize: 12000 }
    ]
  },
  SE6: {
    code: 'SE6',
    category: 'size',
    title: '青蔥・蔥白品質評鑑',
    eventRef: '臺中大安區農會「安農青蔥評鑑」',
    metricName: '蔥白長度',
    unit: 'cm',
    decimals: 1,
    minVal: 13.0,
    maxVal: 21.5,
    healthReq: 85,
    agronomyTip: '鋪設稻草覆蓋培土拉長蔥白（+顯著）、改良為疏鬆壤土、施用有機肥',
    sourceNote: '臺中大安區農會青蔥評鑑重視蔥白長度與外觀色澤，2021 年特等獎得主種出蔥白長達 21 cm 之粉蔥。',
    sourceUrl: 'https://ezgo.ardswc.gov.tw/zh-tw/seasonal-foods/',
    tiers: [
      { id: 'honorable', label: '佳作', minScore: 16.5, prize: 1500 },
      { id: 'bronze', label: '季軍', minScore: 18.0, prize: 4000 },
      { id: 'silver', label: '亞軍', minScore: 19.5, prize: 8000 },
      { id: 'gold', label: '冠軍', minScore: 20.6, prize: 15000 }
    ]
  }
};

const CONTEST_CROP_ORDER = ['74', 'FY6', 'LA1', 'SA3', 'FF1', 'SE6'];

const ACHIEVEMENTS = [
  // 開園與農藝（5 項）
  { id: 'first_harvest', cat: 'farming', catLabel: '開園與農藝', title: '第一桶金', desc: '完成農園首次作物採收並送往台北一市場拍賣。' },
  { id: 'soil_doctor', cat: 'farming', catLabel: '開園與農藝', title: '土質健檢師', desc: '完成農改場免費土壤健檢，並將至少 1 格改良為疏鬆壤土且 pH ≥ 6.0。' },
  { id: 'rotation_keeper', cat: 'farming', catLabel: '開園與農藝', title: '養地輪作手', desc: '透過種植綠肥或採收豆科四季豆，成功消除地塊連作風險。' },
  { id: 'crop_variety_10', cat: 'farming', catLabel: '開園與農藝', title: '百菜栽培家', desc: '累計採收過 10 種以上不同台灣作物。' },
  { id: 'crop_variety_all', cat: 'farming', catLabel: '開園與農藝', title: '全圖鑑制霸', desc: '累計採收過全遊戲 19 種作物，體驗四季輪作百態。' },

  // 規模與建設（4 項）
  { id: 'tier_1fen', cat: 'growth', catLabel: '規模與建設', title: '一分地起步', desc: '開墾滿 10 格並完成首次全園翻倍擴建至「1 分地」。' },
  { id: 'tier_8fen', cat: 'growth', catLabel: '規模與建設', title: '台灣農戶平均', desc: '將農園擴建至「8 分地」，追上台灣平均每戶耕地面積（約 7.6 分地）。' },
  { id: 'tier_16fen', cat: 'growth', catLabel: '規模與建設', title: '十六分地大農', desc: '將農園擴建至最高規模「16 分地」（共 320 畦）。' },
  { id: 'modern_farm', cat: 'growth', catLabel: '規模與建設', title: '現代化農園', desc: '同時擁有農用搬運小貨卡、預冷冷藏庫與簡易防雨溫網室。' },

  // 天災與韌性（4 項）
  { id: 'storm_survivor', cat: 'resilience', catLabel: '天災與韌性', title: '風雨同行', desc: '經歷至少 1 場臺北本地氣象災害後，仍持續完成作物採收。' },
  { id: 'relief_claimed', cat: 'resilience', catLabel: '天災與韌性', title: '防災有道', desc: '依《農業天然災害救助辦法》成功領取 1 次農業部現金救助。' },
  { id: 'coop_partner', cat: 'resilience', catLabel: '天災與韌性', title: '農會老主顧', desc: '於農會信用部開立過定期儲蓄存款，或申貸後全額清償農貸。' },
  { id: 'first_year_done', cat: 'resilience', catLabel: '天災與韌性', title: '歲月長青', desc: '完成一整年 365 天耕作並解鎖首份「農園年度回顧」。' },

  // 評鑑與榮譽（5 項）
  { id: 'contest_first', cat: 'honor', catLabel: '評鑑與榮譽', title: '評鑑初登場', desc: '於農會蔬果評鑑送件參賽並首度獲得獎項。' },
  { id: 'sugar_king', cat: 'honor', catLabel: '評鑑與榮譽', title: '高糖度職人', desc: '在玉女小番茄或甜玉米糖度評鑑中奪得「冠軍」。' },
  { id: 'giant_king', cat: 'honor', catLabel: '評鑑與榮譽', title: '巨無霸菜王', desc: '在高麗菜、白蘿蔔或絲瓜評鑑中奪得「冠軍」。' },
  { id: 'scallion_master', cat: 'honor', catLabel: '評鑑與榮譽', title: '蔥白美學家', desc: '在青蔥蔥白評鑑中奪得「冠軍」（蔥白 ≥ 20.6 cm）。' },
  { id: 'contest_grand_slam', cat: 'honor', catLabel: '評鑑與榮譽', title: '評鑑大滿貫', desc: '6 項台灣農會蔬果評鑑全數拿過「冠軍」頭銜！' },
  { id: 'contract_first', cat: 'honor', catLabel: '評鑑與榮譽', title: '信守承諾', desc: '完成第 1 張農會契作訂單並準時交滿約定公斤數。' },
  { id: 'contract_school', cat: 'honor', catLabel: '評鑑與榮譽', title: '校園食安夥伴', desc: '以「生產追溯 QR Code」完成 1 張學校營養午餐三章一 Q 契作訂單。' }
];
