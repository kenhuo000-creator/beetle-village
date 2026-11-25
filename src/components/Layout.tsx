import { Link, NavLink, Outlet } from 'react-router-dom'

const navItems = [
  { to: '/guide', label: '血統指南' },
  { to: '/business', label: '養蟲變現' },
  { to: '/quiz', label: '互動測驗' },
]

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2.5 group">
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-primary-foreground font-serif text-base font-bold transition-transform group-hover:scale-105">
              蟲
            </span>
            <span className="font-serif text-lg font-bold tracking-tight text-foreground">
              甲蟲新手村
            </span>
          </Link>

          <nav className="flex items-center gap-6 text-sm" aria-label="主要導覽">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `hidden sm:inline transition-colors ${
                    isActive
                      ? 'font-medium text-primary'
                      : 'text-muted-foreground hover:text-foreground'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-border bg-background/60 py-10 mt-16">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:flex-row sm:items-end sm:justify-between sm:px-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground font-serif text-sm font-bold">
                蟲
              </span>
              <span className="font-serif text-base font-bold">甲蟲新手村</span>
            </div>
            <p className="text-sm text-muted-foreground">
              給第一次養甲蟲的人：先看懂血統與累代，再開始養。
            </p>
          </div>
          <p className="text-xs text-muted-foreground sm:max-w-sm sm:text-right">
            血統名稱與判定依各飼育者而異，實際以賣方提供的親代紀錄為準。
          </p>
        </div>
      </footer>
    </div>
  )
}
