export type BloodlineCode = 'WD' | 'CB' | 'CBF1' | 'CBF2' | 'CBF3+' | '日血/台血'
export type LifeStage = '幼蟲 L1-L2' | '幼蟲 L3' | '前蛹/蛹' | '成蟲'

export interface BeetleRecord {
  id: string
  species: string
  bloodlineName: string
  code: BloodlineCode
  parentsInfo: string
  stage: LifeStage
  sizeMm?: string
  acquiredDate: string
  needsOutcross: boolean
  notes: string
}

export const RECORDS_STORAGE_KEY = 'beetle_village_records_v1'

export const DEFAULT_BEETLE_RECORDS: BeetleRecord[] = [
  {
    id: 'rec-1',
    species: '日本大鍬形蟲',
    bloodlineName: '能勢 YG 系統（日血）',
    code: '日血/台血',
    parentsInfo: '父 84.5mm × 母 53.2mm（同系統不同來源換血）',
    stage: '幼蟲 L3',
    sizeMm: '預期 80mm+',
    acquiredDate: '2026-09-12',
    needsOutcross: false,
    notes: '目前入第二支菌瓶，飼育溫度維持 22°C，食痕穩定。',
  },
  {
    id: 'rec-2',
    species: '彩虹鍬形蟲',
    bloodlineName: '藍紫特殊色系',
    code: 'CBF1',
    parentsInfo: '澳洲昆士蘭 WD × 人工選育藍綠系',
    stage: '成蟲',
    sizeMm: '♂ 56mm / ♀ 41mm',
    acquiredDate: '2026-08-03',
    needsOutcross: false,
    notes: '金屬藍紫光澤明顯，預計休眠結束後安排首次配對產卵。',
  },
  {
    id: 'rec-3',
    species: '蘇門答臘亞齊巨扁',
    bloodlineName: '極太粗大顎選育線',
    code: 'CBF3+',
    parentsInfo: '同胎近親累代第 3 代（95mm × 48mm）',
    stage: '成蟲',
    sizeMm: '♂ 92mm（頭幅 33mm）',
    acquiredDate: '2026-07-20',
    needsOutcross: true,
    notes: '體幅厚實表現佳，但已累代至 CBF3，下一代建議引入外來母蟲換血以避免近親衰退。',
  },
  {
    id: 'rec-4',
    species: '長戟大兜蟲（赫克力士）',
    bloodlineName: '河野血統（台繁殖）',
    code: 'CBF2',
    parentsInfo: '♂ 152mm × ♀ 68mm（賣家提供標籤與親代照）',
    stage: '幼蟲 L1-L2',
    sizeMm: '目前體重 28g',
    acquiredDate: '2026-10-18',
    needsOutcross: false,
    notes: '使用發酵木屑單獨飼養，每 2 個月記錄體重與更換底材。',
  },
]

export function loadBeetleRecords(): BeetleRecord[] {
  try {
    const raw = localStorage.getItem(RECORDS_STORAGE_KEY)
    if (!raw) return DEFAULT_BEETLE_RECORDS
    const parsed = JSON.parse(raw)
    if (Array.isArray(parsed)) return parsed
    return DEFAULT_BEETLE_RECORDS
  } catch {
    return DEFAULT_BEETLE_RECORDS
  }
}

export function saveBeetleRecords(records: BeetleRecord[]): void {
  localStorage.setItem(RECORDS_STORAGE_KEY, JSON.stringify(records))
}
