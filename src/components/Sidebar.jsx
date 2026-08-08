import { NavLink } from 'react-router-dom'
import { LayoutDashboard, ListChecks, BellRing, Settings, RotateCcw, CheckCircle2 } from 'lucide-react'
import { useOnboarding } from '../context/OnboardingContext'
import { HR_ACCOUNT } from '../data/mockData'
import { initials } from '../utils/format'

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/onboardings', label: 'Onboardings', icon: ListChecks },
  { to: '/reminders', label: 'Reminders', icon: BellRing },
]

export default function Sidebar() {
  const { resetDemo } = useOnboarding()

  return (
    <aside className="flex h-screen w-64 shrink-0 flex-col border-r border-border bg-surface">
      <div className="flex h-16 items-center gap-2.5 border-b border-border-soft px-5">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand text-white">
          <CheckCircle2 className="h-4 w-4" />
        </span>
        <span className="font-display text-[15px] font-semibold tracking-tight text-ink">Onboard Chaser</span>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-4">
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-2.5 rounded-lg px-3 py-2 text-[13.5px] font-medium transition-colors ${
                isActive
                  ? 'bg-brand-soft text-brand-dark'
                  : 'text-ink-soft hover:bg-surface-sunken hover:text-ink'
              }`
            }
          >
            <Icon className="h-4 w-4" />
            {label}
          </NavLink>
        ))}
        <button
          disabled
          title="Not available in this prototype"
          className="flex w-full cursor-not-allowed items-center gap-2.5 rounded-lg px-3 py-2 text-[13.5px] font-medium text-ink-faint"
        >
          <Settings className="h-4 w-4" />
          Settings
        </button>
      </nav>

      <div className="border-t border-border-soft p-3">
        <div className="mb-2 flex items-center gap-2 rounded-lg border border-dashed border-border px-3 py-2">
          <span className="text-[10px] font-semibold uppercase tracking-wide text-ink-faint">Demo mode</span>
          <button
            onClick={resetDemo}
            className="ml-auto inline-flex items-center gap-1 rounded-md px-1.5 py-1 text-[11px] font-medium text-ink-soft hover:bg-surface-sunken hover:text-ink"
          >
            <RotateCcw className="h-3 w-3" />
            Reset demo
          </button>
        </div>
        <div className="flex items-center gap-2.5 rounded-lg px-2 py-2">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy text-[11px] font-semibold text-white">
            {initials(HR_ACCOUNT.name)}
          </span>
          <div className="min-w-0">
            <p className="truncate text-[13px] font-medium text-ink">Demo Account</p>
            <p className="truncate text-xs text-ink-faint">{HR_ACCOUNT.role}</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
