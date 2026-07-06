import { useState } from "react"
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom"
import { BarChart3, ClipboardList, FileQuestion, LayoutDashboard, LogOut, Menu, X } from "lucide-react"
import { useAuthStore } from "@/stores/authStore"
import { cn } from "@/lib/utils"

const NAV_ITEMS = [
  { to: "/admin", label: "İdarə paneli", icon: LayoutDashboard, end: true },
  { to: "/admin/questions", label: "Suallar", icon: FileQuestion },
  { to: "/admin/exams", label: "İmtahanlar", icon: ClipboardList },
  { to: "/admin/results", label: "Nəticələr", icon: BarChart3 },
]

export function AppLayout() {
  const navigate = useNavigate()
  const location = useLocation()
  const { adminEmail, clearSession } = useAuthStore()
  // The mobile drawer closes on navigation: it is open only for the path it was opened on
  const [mobileNavOpenAt, setMobileNavOpenAt] = useState<string | null>(null)
  const mobileNavOpen = mobileNavOpenAt === location.pathname
  const setMobileNavOpen = (isOpen: boolean) => setMobileNavOpenAt(isOpen ? location.pathname : null)

  function handleLogout() {
    clearSession()
    navigate("/admin/login")
  }

  return (
    <div className="flex h-screen overflow-hidden bg-muted">
      {mobileNavOpen && (
        <div className="fixed inset-0 z-40 bg-black/40 md:hidden" onClick={() => setMobileNavOpen(false)} />
      )}

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-[220px] shrink-0 flex-col bg-[var(--dark-nav-bg)] transition-transform duration-200 md:static md:translate-x-0",
          mobileNavOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-3.5">
          <span className="text-[15px] font-semibold text-white">Exam Admin</span>
          <button className="text-white/60 hover:text-white md:hidden" onClick={() => setMobileNavOpen(false)} aria-label="Menyunu bağla">
            <X className="size-5" />
          </button>
        </div>
        <nav className="flex-1 space-y-0.5 overflow-y-auto px-2 py-2">
          {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-2.5 rounded-[4px] border-l-2 border-transparent px-2.5 py-2 text-[13px] font-medium text-[color:var(--color-nav-muted)] transition-colors hover:bg-white/10 hover:text-white",
                  isActive && "border-brand-primary bg-white/10 text-white",
                )
              }
            >
              <Icon className="size-4 shrink-0" />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="border-t border-white/10 px-2 py-2">
          <p className="truncate px-2.5 pb-2 text-[11px] text-[color:var(--color-nav-muted)]">{adminEmail}</p>
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-2.5 rounded-[4px] px-2.5 py-2 text-[13px] font-medium text-[color:var(--color-nav-muted)] transition-colors hover:bg-white/10 hover:text-white"
          >
            <LogOut className="size-4" />
            Çıxış
          </button>
        </div>
      </aside>

      <div className="flex flex-1 flex-col overflow-hidden">
        <div className="flex h-12 shrink-0 items-center gap-3 border-b bg-background px-4 md:hidden">
          <button onClick={() => setMobileNavOpen(true)} aria-label="Menyunu aç" className="text-foreground">
            <Menu className="size-5" />
          </button>
          <span className="text-sm font-semibold text-foreground">Exam Admin</span>
        </div>
        <main className="flex-1 overflow-y-auto">
          <Outlet key={location.pathname} />
        </main>
      </div>
    </div>
  )
}
