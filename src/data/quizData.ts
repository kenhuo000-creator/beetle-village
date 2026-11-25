export interface QuizQuestion {
  id: string
  category: string
  question: string
  options: string[]
  correctIndex: number
  explanation: string
}

export const DEFAULT_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    category: '血統',
    question: '血統代號 WD 代表什麼？',
    options: [
      '野外採集回來的個體',
      '人工繁殖的第一代',
      '日本玩家選育的血統',
      '台灣玩家選育的血統',
    ],
    correctIndex: 0,
    explanation:
      'WD 是 Wild 的縮寫，指直接從野外採集回來的個體，基因多樣性最豐富，也是所有人工血統的源頭。',
  },
  {
    id: 'q2',
    category: '累代',
    question: 'CBF1 的意思是什麼？',
    options: [
      '野外採集的第一代',
      '人工繁殖的第一代',
      '累代滿第一年',
      '第一名的血統',
    ],
    correctIndex: 1,
    explanation:
      'CB 是人工繁殖，F1 是第一子代，所以 CBF1 指人工繁殖的第一代，親代通常至少一方為野血。',
  },
  {
    id: 'q3',
    category: '累代',
    question: '累代數字越大，通常代表什麼？',
    options: [
      '體型一定越大',
      '連續人工繁殖的世代越多',
      '越接近野血',
      '價格一定越高',
    ],
    correctIndex: 1,
    explanation:
      '累代是連續人工繁殖的世代數。數字越大代表性狀越穩定，但基因庫也越窄，要留意近親衰退。',
  },
  {
    id: 'q4',
    category: '血統',
    question: '飼育者為什麼要「換血」？',
    options: [
      '讓蟲長得比較快',
      '避免近親衰退、補進新基因',
      '把蟲換成別的品種',
      '縮短幼蟲期',
    ],
    correctIndex: 1,
    explanation:
      '換血主要是避免近親衰退、補進新基因，或導入想要的性狀。換血是取捨，不是升級。',
  },
  {
    id: 'q5',
    category: '血統',
    question: '「日血」通常指哪一種血統？',
    options: [
      '日本玩家多年選育、性狀穩定的血統',
      '直接從日本野外採集的個體',
      '在日本飼養的台灣血統',
      '經過檢疫的進口個體',
    ],
    correctIndex: 0,
    explanation:
      '日血指日本資深玩家或知名飼育家多年選育、穩定下來的血統，例如日本大鍬的能勢 YG、久留米。血統名代表選育方向與紀錄，不是產地證明。',
  },
  {
    id: 'q6',
    category: '物種',
    question: '彩虹鍬形蟲最常被討論的特徵是什麼？',
    options: [
      '金屬光澤的體色變化',
      '特別長的體毛',
      '會發光的腹部',
      '完全沒有大顎',
    ],
    correctIndex: 0,
    explanation:
      '彩虹鍬形蟲以金屬光澤的體色聞名，從綠、藍綠到藍紫都有個體差異，人工累代也會挑特定色系繁殖。光線角度對顏色影響很大。',
  },
  {
    id: 'q7',
    category: '物種',
    question: '「極太」形容的是什麼？',
    options: [
      '體幅寬厚、比例厚實的體型',
      '大顎特別長',
      '幼蟲期特別長',
      '體色特別深',
    ],
    correctIndex: 0,
    explanation:
      '極太是日文飼育用語，指體幅寬厚、整體比例厚實的個體，通常搭配粗壯大顎。它跟齒型（大顎形狀）是分開看的。',
  },
  {
    id: 'q8',
    category: '飼養',
    question: '新手買蟲前，最該先確認的是什麼？',
    options: [
      '親代血統與累代紀錄',
      '成蟲的體長數字',
      '賣家的包裝方式',
      '蟲的價格高低',
    ],
    correctIndex: 0,
    explanation:
      '沒有親代與累代紀錄，就無法判斷近親程度與選育方向。紀錄比體長數字更能說明這隻蟲的來歷。',
  },
]
