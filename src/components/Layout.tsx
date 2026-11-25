import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const navItems = [
  { to: '/guide', label: '血統指南' },
  { to: '/business', label: '養蟲變現' },
  { to: '/records', label: '飼育紀錄' },
  { to: '/quiz', label: '互動測驗' },
]

export default function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2.5 group"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-primary-foreground font-serif text-base font-bold transition-transform group-hover:scale-105">
              蟲
            </span>
            <span className="font-serif text-lg font-bold tracking-tight text-foreground">
              甲蟲新手村
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden sm:flex items-center gap-6 text-sm" aria-label="主要導覽">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `relative py-1 transition-colors ${
                    isActive
                      ? 'font-semibold text-primary after:absolute after:inset-x-0 after:-bottom-[1px] after:h-0.5 after:bg-primary'
                      : 'text-muted-foreground hover:text-foreground'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex sm:hidden h-10 w-10 items-center justify-center rounded-lg border border-border bg-card text-foreground transition hover:border-primary hover:text-primary"
            aria-label={mobileOpen ? '關閉導覽選單' : '開啟導覽選單'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <nav
            aria-label="行動裝置導覽"
            className="sm:hidden border-t border-border bg-card px-4 py-3 shadow-md"
          >
            <div className="flex flex-col gap-1">
              <NavLink
                to="/"
                end
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? 'bg-secondary text-primary'
                      : 'text-muted-foreground hover:bg-secondary/60 hover:text-foreground'
                  }`
                }
              >
                首頁
              </NavLink>
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                      isActive
                        ? 'bg-secondary text-primary'
                        : 'text-muted-foreground hover:bg-secondary/60 hover:text-foreground'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </nav>
        )}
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
