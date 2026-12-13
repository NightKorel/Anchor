// 台灣蔬菜契作訂單資料（學校營養午餐三章一 Q、在地餐飲、北農冷鏈大宗保價）
// 獨立資料檔（2026-12-13 反重力查證並實裝），由 index.html 載入。

const CONTRACT_CONFIG = {
  maxActive: 2,              // 同時進行中合約上限
  refreshPeriodDays: 15,     // 每 15 天更新媒合名單（依當月適種作物，絕不劇透未來價）
  completionBonusRate: 0.05, // 準時交滿約定公斤數之履約獎金（5%）
  breachPenaltyRate: 0.20    // 逾期未交齊（非天災不可抗力）依缺口貨款扣 20% 違約金
};

const CONTRACT_BUYERS = {
  local_bistro: {
    id: 'local_bistro',
    name: '臺北在地餐飲／健康餐盒小農契作',
    shortName: '在地餐飲契作',
    reqLabel: '無特殊門檻（0.5 分地即可接單）',
    priceMult: 1.00,
    slotMin: 1.2,
    slotMax: 1.8,
    extraDays: 28,
    desc: '雙北友善餐盒與在地餐廳直採，單量輕巧、免拍賣 1.5% 管理費，適合新手體驗保價收購。'
  },
  school_lunch: {
    id: 'school_lunch',
    name: '學校營養午餐（三章一 Q 可溯源）契作',
    shortName: '學校午餐契作',
    reqLabel: '需先免費登錄「生產追溯 QR Code」',
    priceMult: 1.03,
    slotMin: 2.0,
    slotMax: 2.8,
    extraDays: 32,
    desc: '依農業部學校午餐國產可溯源食材制度（三章一 Q），需具生產追溯 QR Code；穩定保價抗菜價崩盤。'
  },
  coldchain_mart: {
    id: 'coldchain_mart',
    name: '北農／量販冷鏈大宗保價契作',
    shortName: '冷鏈大宗契作',
    reqLabel: '需達 2 分地入「產銷班」並擁有「預冷冷藏庫」',
    priceMult: 1.06,
    slotMin: 3.2,
    slotMax: 4.5,
    extraDays: 36,
    desc: '對應北農低溫冷鏈物流與大型通路契作，單量最大且保價最高，讓後期擴建與冷藏庫發揮最大綜效。'
  }
};

// 12 種台灣農業部／學校午餐常見契作常備菜（基準價對齊 2025 台北一中位數～均價區間：崩盤保本、天價吃不到）
const CONTRACT_CROPS = {
  LB2: { code: 'LB2', basePrice: 22.0, note: '營養午餐與便當主力短期葉菜（2025 批發價 6.7～156.6 元／kg）' },
  LF2: { code: 'LF2', basePrice: 42.0, note: '夏季熱炒與團膳常備葉菜（2025 批發價 14.2～113.4 元／kg）' },
  LO1: { code: 'LO1', basePrice: 27.0, note: '全年耐操校園午餐主力葉菜（2025 批發價 10.8～108.3 元／kg）' },
  LI5: { code: 'LI5', basePrice: 25.0, note: '秋冬冷涼葉菜，契作可避開盛產破 5 元谷底（2025 價 4.6～131.6 元／kg）' },
  LH1: { code: 'LH1', basePrice: 34.0, note: '秋冬營養午餐指定深綠葉菜（2025 批發價 5.0～147.0 元／kg）' },
  LA1: { code: 'LA1', basePrice: 19.5, note: '平地大宗甘藍，保價可對抗冬春紫爆 6～8 元（2025 價 4.6～73.2 元／kg）' },
  SA3: { code: 'SA3', basePrice: 13.5, note: '冬季湯品與團膳耐放根莖主力（2025 批發價 4.5～41.1 元／kg）' },
  SB2: { code: 'SB2', basePrice: 18.0, note: '營養午餐必備配菜，耐放好調節交貨（2025 價 8.6～27.4 元／kg）' },
  FY6: { code: 'FY6', basePrice: 27.5, note: '台灣最典型契作鮮食雜糧之一（2025 批發價 7.7～74.7 元／kg）' },
  FD1: { code: 'FD1', basePrice: 46.0, note: '春秋涼拌與餐飲常用瓜果（2025 批發價 11.1～199.4 元／kg）' },
  FF1: { code: 'FF1', basePrice: 34.5, note: '夏季團膳與餐飲常備瓜菜（2025 批發價 9.4～111.7 元／kg）' },
  FK5: { code: 'FK5', basePrice: 48.0, note: '團膳配菜常客，耐貯運適合分批交貨（2025 價 11.8～142.9 元／kg）' }
};
