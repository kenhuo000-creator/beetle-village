import { Link } from 'react-router-dom'
import { AlertTriangle, ArrowLeft } from 'lucide-react'

const stages = [
  {
    num: '01',
    phase: '前期',
    title: '本土市場：低買高賣，累積第一桶金與養功',
    logic:
      '從台灣市場流通度高的常見鍬形蟲、兜蟲與新手入門色蟲切入，練習從幼蟲養到成蟲、管理耗材成本，並在社團與市集建立穩定的出貨節奏。',
    reality:
      '這階段單價不高、競爭者多，毛利很容易被溫控電費、耗材與幼蟲折損吃掉。如果沒有基本養功與穩定存活率，單靠低買高賣很難持續獲利。',
    takeaway: '核心目標不是一次賺大錢，而是先把存活率、紀錄習慣與買家口碑建立起來。',
  },
  {
    num: '02',
    phase: '中期',
    title: '中日台三角貿易：賺資訊與通關的紅利',
    logic:
      '整合中國端貨源、台灣的飼育與 CB 化繁殖能力（例如轉化為台灣繁殖 CBF1），再銜接對血統與規格要求高、單價也較高的日本市場，利用資訊差與育成能力創造利潤。',
    reality:
      '跨國流通牽涉各國檢疫規定、日本植物防疫法與進出口許可文件。只要文件不齊、物種列管或溫控運輸失敗，整批貨物都可能面臨扣押、銷毀或全數折損。',
    takeaway: '這階段比的是合規文件、通關管道與品質控管，而不是誰養得最多。',
  },
  {
    num: '03',
    phase: '後期',
    title: '南美與紐澳：掌握頂級稀有貨源',
    logic:
      '切入秘魯、厄瓜多、玻利維亞等地的長戟大兜蟲（Dynastes hercules）、南洋大兜（Chalcosoma）與稀有鍬形蟲，或合法人工繁殖場供應的特殊物種，掌握高客單價市場。',
    reality:
      '澳洲與紐西蘭對野生動物出口管制極嚴，多數物種禁止野生輸出，必須透過合法繁殖場與完整許可證運作；加上長途空運冷鏈、折損風險與保險成本高，門檻極高。',
    takeaway: '後期決定成敗的是長期累積的合法證照、檢疫信譽與上游供應鏈關係。',
  },
]

const sharedPillars = [
  {
    title: '紀錄',
    desc: '親代、累代、進貨日期、溫濕度與耗材成本都要留存。紀錄越清楚，越能證明血統價值，也越容易算出真實利潤。',
  },
  {
    title: '口碑',
    desc: '甲蟲圈子不大，是否如實告知血統、有無隱瞞畸形或近親問題，很快就會傳開。長期經營靠的是回頭客與信任。',
  },
  {
    title: '法規',
    desc: '熟悉保育名錄、華盛頓公約（CITES）與各國檢疫規範，只走合法進出口與人工繁殖管道，是事業能走遠的底線。',
  },
]

export default function BusinessPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:py-16">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
        MAKING IT PAY
      </p>
      <h1 className="mt-2 font-serif text-3xl font-bold tracking-tight sm:text-4xl">
        靠養蟲賺錢的三個階段
      </h1>
      <p className="mt-4 text-base leading-relaxed text-muted-foreground">
        把養蟲從興趣變成收入，不同階段面對的門檻完全不同：前期比養功，中期比文件與管道，後期比證照與供應鏈關係。
      </p>

      {/* Legal warning */}
      <div className="mt-8 flex gap-3.5 rounded-xl border border-accent/30 bg-accent/10 p-5 text-sm leading-relaxed text-foreground">
        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
        <div>
          <p className="font-semibold text-foreground">法規與檢疫前提</p>
          <p className="mt-1 text-muted-foreground">
            活體昆蟲涉及華盛頓公約（CITES）、各國檢疫名錄、進出口許可與合法運輸規範。本頁僅整理市場運作結構與商業觀念，任何跨國貿易與繁殖銷售皆須嚴格遵守當地法規。
          </p>
        </div>
      </div>

      {/* Stages */}
      <div className="mt-12 space-y-10">
        {stages.map((s) => (
          <section
            key={s.num}
            className="rounded-2xl border border-border bg-card p-6 sm:p-8"
          >
            <div className="flex items-center gap-3">
              <span className="font-serif text-sm font-bold text-accent">{s.num}</span>
              <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground">
                {s.phase}
              </span>
            </div>
            <h2 className="mt-3 font-serif text-2xl font-bold">{s.title}</h2>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-secondary/50 p-5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-primary">
                  策略邏輯
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {s.logic}
                </p>
              </div>
              <div className="rounded-xl bg-secondary/50 p-5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-accent">
                  現實考量
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {s.reality}
                </p>
              </div>
            </div>

            <p className="mt-5 border-t border-border pt-4 text-sm font-medium text-foreground">
              階段重點：{s.takeaway}
            </p>
          </section>
        ))}
      </div>

      {/* Shared Pillars */}
      <section className="mt-14">
        <h2 className="font-serif text-2xl font-bold">三個階段共用的三件事</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-3">
          {sharedPillars.map((p) => (
            <div key={p.title} className="rounded-xl border border-border bg-card p-6">
              <h3 className="font-serif text-xl font-bold text-primary">{p.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                {p.desc}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-xs text-muted-foreground">
          ※ 本頁內容為興趣與產業結構科普整理，不構成投資、貿易或法律建議。
        </p>
      </section>

      {/* Bottom CTA */}
      <div className="mt-12 flex flex-col gap-4 rounded-2xl border border-border bg-secondary/60 p-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-serif text-xl font-bold">
            想先把血統與累代弄懂，再來談價差？
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            回到血統指南，把 WD、CB、CBF1 與換血觀念一次釐清。
          </p>
        </div>
        <Link
          to="/guide"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition hover:bg-primary/90"
        >
          <ArrowLeft className="h-4 w-4" />
          回血統指南
        </Link>
      </div>
    </div>
  )
}
