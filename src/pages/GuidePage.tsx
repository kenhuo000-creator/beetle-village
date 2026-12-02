import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, CheckSquare, RotateCcw, Sparkles, Square } from 'lucide-react'

const anchors = [
  { href: '#wd-cb', label: '野血與人工繁殖' },
  { href: '#generation', label: '累代怎麼算' },
  { href: '#simulator', label: '累代模擬器' },
  { href: '#jp-tw', label: '日血與台血' },
  { href: '#exchange', label: '換血' },
  { href: '#cases', label: '兩個實例' },
  { href: '#checklist', label: '新手檢查清單' },
]

const checklistItems = [
  '向賣方確認親代來源（WD 或 CB）與目前累代數（如 CBF1、CBF2）。',
  '詢問這批個體是否曾進行過換血，以及親代是否為同胎或近親配對。',
  '確認血統名稱（如能勢 YG、久留米、河野等）是否有對應的親代紀錄或標籤。',
  '先了解該物種適宜的飼育溫度、濕度與食材（菌瓶、發酵木屑等），確認家中環境可行。',
  '把體長尺寸、體幅比例（如極太）與齒型分開評估，不單憑毫米數決定價格。',
  '購買後自行保留交易與親代紀錄，方便未來交配繁殖或轉讓時交代來源。',
]

const CHECKLIST_STORAGE_KEY = 'beetle_village_guide_checklist_v1'

type ParentGen = 'WD' | 'CBF1' | 'CBF2' | 'CBF3'

function simulatePairing(p1: ParentGen, p2: ParentGen, sameLine: boolean) {
  if (p1 === 'WD' && p2 === 'WD') {
    return {
      result: 'WF1 / CBF1（第一代人工個體）',
      badge: '基因多樣性最高',
      tone: 'text-emerald-700 bg-emerald-50 border-emerald-200',
      advice:
        '雙親皆為野外採集個體，子代基因活力極佳，同時開始適應人工飼育環境，非常適合建立新血脈。',
    }
  }
  if (p1 === 'WD' || p2 === 'WD') {
    return {
      result: 'CBF1（回交野血／換血第一代）',
      badge: '成功導入野血新基因',
      tone: 'text-emerald-700 bg-emerald-50 border-emerald-200',
      advice:
        '透過單方 WD 野血回交，可大幅降低近親衰退並拉回活力；但原本選育的極端體型或體色表現可能會較分散，下一代可再挑選。',
    }
  }
  if (!sameLine) {
    return {
      result: 'CBF1（異血統換血子代）',
      badge: '不同來源換血',
      tone: 'text-primary bg-secondary border-primary/20',
      advice:
        '雙方皆為人工繁殖但來自不同無親緣系統，屬於標準換血操作。累代會重新計算為 CBF1，務必把兩邊親代血統名都記錄下來。',
    }
  }
  const genNum = (g: ParentGen) => (g === 'CBF1' ? 1 : g === 'CBF2' ? 2 : 3)
  const nextGen = Math.max(genNum(p1), genNum(p2)) + 1
  if (nextGen >= 3) {
    return {
      result: `CBF${nextGen}（高累代近親）`,
      badge: '建議留意近親衰退',
      tone: 'text-accent bg-accent/10 border-accent/30',
      advice:
        '同系統連續累代已達第 3 代以上，性狀會更集中，但基因庫明顯變窄。請留意孵化率與畸形率，建議於下一代安排不同來源換血。',
    }
  }
  return {
    result: `CBF${nextGen}（同系統累代）`,
    badge: '性狀穩定成長中',
    tone: 'text-primary bg-secondary border-primary/20',
    advice:
      '同系統第 2 代能進一步固定親代的優良外型或色系表現，同時維持合理的基因活力；記得留存親代規格與配對日期。',
  }
}

export default function GuidePage() {
  const [checked, setChecked] = useState<boolean[]>(() => {
    try {
      const raw = localStorage.getItem(CHECKLIST_STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw)
        if (Array.isArray(parsed) && parsed.length === checklistItems.length) {
          return parsed
        }
      }
    } catch {
      // ignore storage read error
    }
    return checklistItems.map(() => false)
  })

  const [parentA, setParentA] = useState<ParentGen>('WD')
  const [parentB, setParentB] = useState<ParentGen>('CBF2')
  const [sameLine, setSameLine] = useState<boolean>(false)

  useEffect(() => {
    localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(checked))
  }, [checked])

  const completedCount = checked.filter(Boolean).length
  const simResult = useMemo(
    () => simulatePairing(parentA, parentB, sameLine),
    [parentA, parentB, sameLine]
  )

  const toggleCheck = (idx: number) => {
    setChecked((prev) => prev.map((v, i) => (i === idx ? !v : v)))
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:py-16">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
        BLOODLINE &amp; GENERATION
      </p>
      <h1 className="mt-2 font-serif text-3xl font-bold tracking-tight sm:text-4xl">
        血統與累代指南
      </h1>
      <p className="mt-4 text-base leading-relaxed text-muted-foreground">
        在甲蟲圈裡，商品標題常寫著「WD」、「CBF1」、「能勢 YG」、「極太」等術語。這份指南把這些代號拆開講清楚，讓你在下手買第一隻蟲之前，先看懂來源、世代與換血邏輯。
      </p>

      {/* Quick anchors */}
      <nav aria-label="章節快速導覽" className="mt-8 flex flex-wrap gap-2">
        {anchors.map((a) => (
          <a
            key={a.href}
            href={a.href}
            className="rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-foreground transition hover:border-primary hover:text-primary"
          >
            {a.label}
          </a>
        ))}
      </nav>

      <div className="mt-12 space-y-14">
        {/* 01 */}
        <section id="wd-cb" className="scroll-mt-24 space-y-4">
          <div className="flex items-baseline gap-3">
            <span className="font-serif text-sm font-semibold text-accent">01</span>
            <h2 className="font-serif text-2xl font-bold">野血 WD 與人工繁殖 CB</h2>
          </div>
          <p className="leading-relaxed text-muted-foreground">
            買蟲時最常看到的三組代號是 <strong className="text-foreground">WD（Wild）</strong>、<strong className="text-foreground">CB（Captive Bred）</strong> 與 <strong className="text-foreground">CBF1</strong>。它們記錄的是這隻蟲的出身來源，並不是品質高低的評等。
          </p>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-border bg-card p-5">
              <h3 className="font-serif text-lg font-bold text-primary">WD / Wild</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                直接從野外採集的個體。基因多樣性最高，但年齡、交配史與寄生蟲狀況較難完全掌握。
              </p>
            </div>
            <div className="rounded-xl border border-border bg-card p-5">
              <h3 className="font-serif text-lg font-bold text-primary">CB</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                在人工環境中交配產下的個體。生活史明確、較適應人工食材與空間，但已不含新引入的野血。
              </p>
            </div>
            <div className="rounded-xl border border-border bg-card p-5">
              <h3 className="font-serif text-lg font-bold text-primary">CBF1</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                親代至少一方為野血所產下的第一代人工個體（往後為 CBF2、CBF3），常兼顧基因活力與環境適應度。
              </p>
            </div>
          </div>
          <div className="rounded-xl border border-primary/20 bg-secondary/60 p-4 text-sm text-secondary-foreground">
            重點提醒：代號寫的是「來源與世代」，不是好壞等級。對新手而言，來源清楚、健康穩定的 CB 或 CBF1 往往比野血更容易上手。
          </div>
        </section>

        {/* 02 */}
        <section id="generation" className="scroll-mt-24 space-y-4">
          <div className="flex items-baseline gap-3">
            <span className="font-serif text-sm font-semibold text-accent">02</span>
            <h2 className="font-serif text-2xl font-bold">累代怎麼算</h2>
          </div>
          <p className="leading-relaxed text-muted-foreground">
            累代代表在人工環境中連續繁殖的世代數，常見的演進順序為：
          </p>
          <div className="flex flex-wrap items-center gap-2 rounded-xl border border-border bg-card p-4 font-serif text-base font-semibold text-primary">
            <span>WD</span>
            <span className="text-muted-foreground">→</span>
            <span>CBF1</span>
            <span className="text-muted-foreground">→</span>
            <span>CBF2</span>
            <span className="text-muted-foreground">→</span>
            <span>CBF3 ...</span>
          </div>
          <p className="leading-relaxed text-muted-foreground">
            累代數字越高，代表這個系統經過越多代人工挑選，表現出來的體型、色系或性狀會越來越穩定；但同時基因庫也會越來越窄。如果同一系統連續近親交配多代，就可能出現「近親衰退」，常見徵兆包含孵化率下降、羽化畸形增加、體型變小或活力偏弱。
          </p>

          {/* Interactive Generation & Outcross Simulator */}
          <div
            id="simulator"
            className="scroll-mt-24 rounded-2xl border border-primary/25 bg-card p-6 shadow-sm"
          >
            <div className="flex items-center gap-2 text-primary">
              <Sparkles className="h-4 w-4" />
              <h3 className="font-serif text-lg font-bold">互動工具：累代與換血模擬器</h3>
            </div>
            <p className="mt-1.5 text-sm text-muted-foreground">
              選擇公蟲與母蟲的代號，以及是否屬於同一血統近親，立即預估子代標示與飼育建議。
            </p>

            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-xs font-medium text-muted-foreground">
                  父本（♂）代號
                </label>
                <select
                  value={parentA}
                  onChange={(e) => setParentA(e.target.value as ParentGen)}
                  className="mt-1.5 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
                >
                  <option value="WD">WD（野血）</option>
                  <option value="CBF1">CBF1</option>
                  <option value="CBF2">CBF2</option>
                  <option value="CBF3">CBF3</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-muted-foreground">
                  母本（♀）代號
                </label>
                <select
                  value={parentB}
                  onChange={(e) => setParentB(e.target.value as ParentGen)}
                  className="mt-1.5 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
                >
                  <option value="WD">WD（野血）</option>
                  <option value="CBF1">CBF1</option>
                  <option value="CBF2">CBF2</option>
                  <option value="CBF3">CBF3</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-muted-foreground">
                  血緣關係
                </label>
                <select
                  value={sameLine ? 'same' : 'diff'}
                  onChange={(e) => setSameLine(e.target.value === 'same')}
                  disabled={parentA === 'WD' || parentB === 'WD'}
                  className="mt-1.5 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm disabled:opacity-50"
                >
                  <option value="diff">不同來源（換血）</option>
                  <option value="same">同系統近親累代</option>
                </select>
              </div>
            </div>

            <div className={`mt-5 rounded-xl border p-4 ${simResult.tone}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-serif text-lg font-bold">{simResult.result}</p>
                <span className="rounded-full bg-white/80 px-2.5 py-0.5 text-xs font-semibold">
                  {simResult.badge}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-foreground/85">
                {simResult.advice}
              </p>
            </div>
          </div>
        </section>

        {/* 03 */}
        <section id="jp-tw" className="scroll-mt-24 space-y-4">
          <div className="flex items-baseline gap-3">
            <span className="font-serif text-sm font-semibold text-accent">03</span>
            <h2 className="font-serif text-2xl font-bold">日血與台血：選育出來的血統</h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="font-serif text-xl font-bold text-primary">日血</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                指日本資深玩家或知名飼育家多年選育、性狀已經高度穩定的血統。例如日本大鍬形蟲的「能勢 YG」、「久留米」，或長戟大兜蟲的「河野」、「HirokA」。血統名稱代表選育方向與紀錄，不等於原產地證明。
              </p>
            </div>
            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="font-serif text-xl font-bold text-primary">台血</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                由台灣本土玩家長期累代與選育出的系統，更適應台灣本地的氣候與常用食材。無論日血或台血，真正有價值的是完整、可追溯的親代紀錄與穩定的表現。
              </p>
            </div>
          </div>
        </section>

        {/* 04 */}
        <section id="exchange" className="scroll-mt-24 space-y-4">
          <div className="flex items-baseline gap-3">
            <span className="font-serif text-sm font-semibold text-accent">04</span>
            <h2 className="font-serif text-2xl font-bold">換血：什麼時候該換，怎麼換</h2>
          </div>
          <p className="leading-relaxed text-muted-foreground">
            當累代進行到第 3～4 代以上，或發現產卵數、孵化率、羽化率開始下滑時，飼育者就會安排「換血」來補進新基因、避免近親衰退。換血是取捨，而不是保證升級，常見有三種做法：
          </p>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-border bg-card p-5">
              <h3 className="font-serif text-base font-bold">同系統、不同來源</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                向其他飼育者尋找同一血統、但已分開累代數代的個體配對，盡量保留既有性狀同時降低近親程度。
              </p>
            </div>
            <div className="rounded-xl border border-border bg-card p-5">
              <h3 className="font-serif text-base font-bold">不同血統雜交</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                將不同選育系統配對，希望結合雙方優點（如尺寸與體幅），但子代性狀會較分散，需要再挑選。
              </p>
            </div>
            <div className="rounded-xl border border-border bg-card p-5">
              <h3 className="font-serif text-base font-bold">回交野血</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                引入同產地 WD 野血補進基因多樣性，能大幅拉回活力，但原本選育的極端外型表現可能會被稀釋。
              </p>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">
            無論採用哪一種換血策略，都務必記錄親代來源、血統與配對日期，避免日後血脈混亂。
          </p>
        </section>

        {/* 05 */}
        <section id="cases" className="scroll-mt-24 space-y-4">
          <div className="flex items-baseline gap-3">
            <span className="font-serif text-sm font-semibold text-accent">05</span>
            <h2 className="font-serif text-2xl font-bold">兩個實例：顏色與體型</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 items-start">
            <article className="rounded-xl border border-border bg-card p-6">
              <span className="text-xs font-medium text-accent">Phalacrognathus muelleri</span>
              <h3 className="mt-1 font-serif text-xl font-bold">彩虹鍬形蟲：體色的變化</h3>
              <figure className="mt-4">
                <div className="overflow-hidden rounded-lg border border-border/70 bg-secondary/30">
                  <img
                    src="/images/rainbow-stag-colors.jpg"
                    alt="四隻不同金屬體色表現的彩虹鍬形蟲（從紅綠光澤到深色暗紫）"
                    className="block h-auto w-full"
                    loading="lazy"
                  />
                </div>
                <figcaption className="mt-2 text-xs text-muted-foreground">
                  同種彩虹鍬形蟲在不同選育色系與光線角度下的金屬光澤差異。
                </figcaption>
              </figure>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                原產於澳洲的彩虹鍬形蟲，以迷人的金屬光澤著稱。人工累代常會針對體色進行選育，從標準綠、藍綠、藍紫一路到接近黑色的暗色系都有。選購時除了看血統紀錄，也要注意不同光線與拍攝角度會大幅影響視覺色澤。
              </p>
            </article>
            <article className="rounded-xl border border-border bg-card p-6">
              <span className="text-xs font-medium text-accent">Dorcus titanus yasuokai</span>
              <h3 className="mt-1 font-serif text-xl font-bold">蘇門答臘亞齊巨扁：「極太」在講什麼</h3>
              <figure className="mt-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <div className="overflow-hidden rounded-lg border border-border/70 bg-secondary/30">
                      <img
                        src="/images/aceh-standard.jpg"
                        alt="一般比例的蘇門答臘亞齊巨扁，大顎修長"
                        className="block h-auto w-full"
                        loading="lazy"
                      />
                    </div>
                    <p className="mt-1.5 text-center text-xs font-medium text-muted-foreground">
                      一般體型比例
                    </p>
                  </div>
                  <div>
                    <div className="overflow-hidden rounded-lg border border-border/70 bg-secondary/30">
                      <img
                        src="/images/aceh-gokubuto.jpg"
                        alt="極太血統蘇門答臘亞齊巨扁，大顎粗壯且頭胸幅寬厚"
                        className="block h-auto w-full"
                        loading="lazy"
                      />
                    </div>
                    <p className="mt-1.5 text-center text-xs font-medium text-primary">
                      極太血統（寬厚粗大顎）
                    </p>
                  </div>
                </div>
                <figcaption className="mt-2 text-xs text-muted-foreground">
                  左為一般比例個體、右為極太選育個體，可明顯看出頭胸幅與大顎厚度的差異。
                </figcaption>
              </figure>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                「極太」源自日文飼育用語，指的是體幅寬厚、大顎粗壯、整體比例厚實的體型表現，而不是單純體長比較長。實務上「極太」會與「齒型」（大顎內齒排列與形狀）分開看，兩者共同影響觀賞價值與選育方向。
              </p>
            </article>
          </div>
        </section>

        {/* 06 Interactive Checklist */}
        <section id="checklist" className="scroll-mt-24 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-baseline gap-3">
              <span className="font-serif text-sm font-semibold text-accent">06</span>
              <h2 className="font-serif text-2xl font-bold">新手買蟲前的檢查清單</h2>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs font-medium text-primary">
                已完成 {completedCount} / {checklistItems.length} 項
              </span>
              {completedCount > 0 && (
                <button
                  type="button"
                  onClick={() => setChecked(checklistItems.map(() => false))}
                  className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  重設
                </button>
              )}
            </div>
          </div>

          <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
            <div
              className="h-full rounded-full bg-primary transition-all duration-300"
              style={{ width: `${(completedCount / checklistItems.length) * 100}%` }}
            />
          </div>

          <ul className="space-y-2.5 rounded-xl border border-border bg-card p-5">
            {checklistItems.map((item, idx) => {
              const isDone = checked[idx]
              return (
                <li key={idx}>
                  <button
                    type="button"
                    onClick={() => toggleCheck(idx)}
                    className={`flex w-full items-start gap-3 rounded-lg p-2.5 text-left text-sm leading-relaxed transition ${
                      isDone
                        ? 'bg-secondary/60 text-muted-foreground line-through'
                        : 'text-foreground hover:bg-secondary/40'
                    }`}
                  >
                    {isDone ? (
                      <CheckSquare className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    ) : (
                      <Square className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground" />
                    )}
                    <span>{item}</span>
                  </button>
                </li>
              )
            })}
          </ul>

          {completedCount === checklistItems.length && (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-medium text-emerald-800">
              6 項檢查全部完成！買蟲後記得前往「飼育紀錄」把親代與血統資料建檔保存。
            </div>
          )}

          <p className="text-xs text-muted-foreground">
            ※ 血統名稱與累代標示依各飼育者習慣略有差異，實際交配與交易請以雙方確認的親代紀錄為準。
          </p>
        </section>
      </div>

      {/* Bottom CTA */}
      <div className="mt-14 flex flex-col gap-4 rounded-2xl bg-primary p-8 text-primary-foreground sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-serif text-2xl font-bold">
            看完這頁，用互動測驗確認自己記住了多少。
          </h2>
          <p className="mt-1.5 text-sm text-primary-foreground/80">
            每題作答後立即顯示解析，也能把買回來的蟲記錄到飼育紀錄本。
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Link
            to="/records"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-white/15 px-5 py-3 text-sm font-medium text-primary-foreground transition hover:bg-white/25"
          >
            前往飼育紀錄
          </Link>
          <Link
            to="/quiz"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-medium text-accent-foreground transition hover:bg-accent/90"
          >
            開始測驗
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  )
}
