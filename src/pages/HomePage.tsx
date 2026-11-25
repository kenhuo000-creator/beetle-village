import { Link } from 'react-router-dom'
import { ArrowRight, ClipboardList, Search, Tag, Thermometer } from 'lucide-react'

const startCards = [
  {
    num: '01',
    icon: Tag,
    title: '先看懂代號',
    desc: 'WD 是野外採集，CB 是人工繁殖，CBF1 是人工繁殖的第一代。代號寫的是來源，不是等級。',
  },
  {
    num: '02',
    icon: Search,
    title: '問清楚血統',
    desc: '買蟲時問親代、累代數與是否換過血。沒有紀錄的個體，之後很難判斷近親問題。',
  },
  {
    num: '03',
    icon: Thermometer,
    title: '再談環境',
    desc: '溫度、濕度、食材穩定，比追求尺寸更影響存活。先把蟲養穩，再談美型。',
  },
]

const bloodlineCodes = [
  {
    code: 'WD',
    tag: '野血 Wild',
    desc: '野外採集個體，基因多樣性最高，是所有人工血統的源頭。',
  },
  {
    code: 'CB',
    tag: '人工繁殖',
    desc: '在人工環境下交配產下的個體，不含野外新血。',
  },
  {
    code: 'CBF1',
    tag: '第一代',
    desc: '親代至少一方為野血的第一代人工個體，常被視為兼顧野性與穩定。',
  },
  {
    code: '日血／台血',
    tag: '選育血統',
    desc: '日本或台灣玩家長期選育、性狀穩定的系統，例如能勢 YG、久留米。',
  },
]

const practicalPitfalls = [
  {
    num: '01',
    title: '沒有紀錄的蟲，先當作沒有血統',
    desc: '親代、累代、換血時間都問不到時，就無法判斷近親程度。價格便宜，但後續繁殖的風險要自己承擔。',
  },
  {
    num: '02',
    title: '累代不是越高越好',
    desc: '累代高代表性狀穩定，也代表基因庫變窄。同一血統連續繁殖多代，通常會安排換血。',
  },
  {
    num: '03',
    title: '尺寸與美型要分開看',
    desc: '體長大不代表體幅寬。像「極太」這種說法，講的是比例與厚度，不是單純的毫米數。',
  },
  {
    num: '04',
    title: '環境先穩，再談表現',
    desc: '溫濕度劇烈變化、食材不穩定，會讓再好的血統也養不出該有的樣子。新手先顧穩定。',
  },
]

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section aria-label="甲蟲新手村" className="border-b border-border/60">
        <div className="mx-auto grid max-w-6xl lg:grid-cols-2">
          <div className="flex flex-col justify-center px-4 py-16 sm:px-6 lg:py-24 lg:pr-12">
            <h1 className="font-serif text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl">
              第一隻蟲，
              <br />
              先看懂血統
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
              WD、CB、CBF1、換血、累代，新手最常卡住的幾個字，其實都在回答同一件事：這隻蟲從哪裡來、被養了幾代。看懂代號，你才知道自己買到什麼、該怎麼養。
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/guide"
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-sm transition hover:bg-primary/90"
              >
                看血統指南
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/records"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-5 py-3 text-sm font-medium text-foreground transition hover:border-primary hover:text-primary"
              >
                <ClipboardList className="h-4 w-4" />
                飼育紀錄本
              </Link>
            </div>
          </div>

          <div className="hero-forest-stripes relative flex min-h-[380px] items-center justify-center overflow-hidden p-8 lg:min-h-[520px]">
            <div className="relative w-64 sm:w-72 overflow-hidden rounded-xl shadow-2xl ring-1 ring-white/15">
              <img
                src="/images/stag-beetle-hero.jpg"
                alt="一隻鍬形蟲停在長苔的木頭上"
                className="aspect-[3/4] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Start Here */}
      <section id="start" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
          START HERE
        </p>
        <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight">
          新手先弄懂這三件事
        </h2>
        <p className="mt-3 max-w-2xl text-base text-muted-foreground">
          血統、累代、飼育環境，是新手最常搞混也最容易吃虧的三塊。先把名詞對上，再決定要買什麼蟲。
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {startCards.map((card) => {
            const Icon = card.icon
            return (
              <div
                key={card.num}
                className="rounded-xl border border-border bg-card p-6 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-primary">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-serif text-sm text-muted-foreground">
                    {card.num}
                  </span>
                </div>
                <h3 className="mt-5 font-serif text-xl font-bold">{card.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {card.desc}
                </p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Bloodline */}
      <section className="border-y border-border/60 bg-secondary/50 py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                BLOODLINE
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight">
                四個代號，先記起來
              </h2>
              <p className="mt-3 max-w-xl text-base text-muted-foreground">
                買蟲時看到的一串英文字，代表這隻蟲的來源與世代。完整說明、換血時機與物種例子都在指南裡。
              </p>
            </div>
            <Link
              to="/guide"
              className="inline-flex items-center gap-1.5 self-start rounded-lg border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground transition hover:border-primary hover:text-primary sm:self-auto"
            >
              完整血統指南
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <dl className="mt-10 grid gap-6 md:grid-cols-2">
            {bloodlineCodes.map((item) => (
              <div
                key={item.code}
                className="rounded-xl border border-border bg-card p-6"
              >
                <div className="flex items-baseline gap-3">
                  <dt className="font-serif text-2xl font-bold text-primary">
                    {item.code}
                  </dt>
                  <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground">
                    {item.tag}
                  </span>
                </div>
                <dd className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {item.desc}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Practical */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
          PRACTICAL
        </p>
        <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight">
          四件新手最容易吃虧的事
        </h2>
        <p className="mt-3 max-w-2xl text-base text-muted-foreground">
          這些是實際飼育現場最常遇到的判斷題，比記名詞更有用。
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {practicalPitfalls.map((item) => (
            <div
              key={item.num}
              className="rounded-xl border border-border bg-card p-6"
            >
              <span className="font-serif text-sm font-semibold text-accent">
                {item.num}
              </span>
              <h3 className="mt-2 font-serif text-xl font-bold">{item.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Quiz CTA */}
      <section className="mx-auto max-w-6xl px-4 pb-8 sm:px-6">
        <div className="flex flex-col gap-6 rounded-2xl bg-primary p-8 text-primary-foreground sm:flex-row sm:items-center sm:justify-between sm:p-12">
          <div>
            <h2 className="font-serif text-2xl font-bold sm:text-3xl">
              看完名詞，先測一下自己懂多少
            </h2>
            <p className="mt-2.5 text-sm text-primary-foreground/85 sm:text-base">
              八題、約三分鐘。每題作答後都有解說，答錯也能順便學起來。
            </p>
          </div>
          <Link
            to="/quiz"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-medium text-accent-foreground shadow-sm transition hover:bg-accent/90"
          >
            開始測驗
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}
