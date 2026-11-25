import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const anchors = [
  { href: '#wd-cb', label: '野血與人工繁殖' },
  { href: '#generation', label: '累代怎麼算' },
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

export default function GuidePage() {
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
          <div className="grid gap-6 md:grid-cols-2">
            <article className="rounded-xl border border-border bg-card p-6">
              <span className="text-xs font-medium text-accent">Phalacrognathus muelleri</span>
              <h3 className="mt-1 font-serif text-xl font-bold">彩虹鍬形蟲：體色的變化</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                原產於澳洲的彩虹鍬形蟲，以迷人的金屬光澤著稱。人工累代常會針對體色進行選育，從標準綠、藍綠、藍紫一路到接近黑色的暗色系都有。選購時除了看血統紀錄，也要注意不同光線與拍攝角度會大幅影響視覺色澤。
              </p>
            </article>
            <article className="rounded-xl border border-border bg-card p-6">
              <span className="text-xs font-medium text-accent">Dorcus titanus yasuokai</span>
              <h3 className="mt-1 font-serif text-xl font-bold">蘇門答臘亞齊巨扁：「極太」在講什麼</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                「極太」源自日文飼育用語，指的是體幅寬厚、大顎粗壯、整體比例厚實的體型表現，而不是單純體長比較長。實務上「極太」會與「齒型」（大顎內齒排列與形狀）分開看，兩者共同影響觀賞價值與選育方向。
              </p>
            </article>
          </div>
        </section>

        {/* 06 */}
        <section id="checklist" className="scroll-mt-24 space-y-4">
          <div className="flex items-baseline gap-3">
            <span className="font-serif text-sm font-semibold text-accent">06</span>
            <h2 className="font-serif text-2xl font-bold">新手買蟲前的檢查清單</h2>
          </div>
          <ul className="space-y-3 rounded-xl border border-border bg-card p-6">
            {checklistItems.map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm leading-relaxed text-foreground">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-semibold text-primary">
                  {idx + 1}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="text-xs text-muted-foreground">
            ※ 血統名稱與累代標示依各飼育者習慣略有差異，實際交配與交易請以雙方確認的親代紀錄為準。
          </p>
        </section>
      </div>

      {/* Bottom CTA */}
      <div className="mt-14 flex flex-col gap-4 rounded-2xl bg-primary p-8 text-primary-foreground sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-serif text-2xl font-bold">
            看完這頁，用八題測驗確認自己記住了多少。
          </h2>
          <p className="mt-1.5 text-sm text-primary-foreground/80">
            每題作答後立即顯示解析，幫你把 WD、CBF1 與換血觀念一次弄熟。
          </p>
        </div>
        <Link
          to="/quiz"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-medium text-accent-foreground transition hover:bg-accent/90"
        >
          開始測驗
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  )
}
