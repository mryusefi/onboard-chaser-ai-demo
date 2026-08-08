import { Outlet, Link } from 'react-router-dom'
import { CheckCircle2, ArrowLeft } from 'lucide-react'

export default function CandidateLayout() {
  return (
    <div className="min-h-screen bg-paper">
      <header className="border-b border-border-soft bg-surface">
        <div className="mx-auto flex h-14 max-w-2xl items-center gap-2 px-5">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-brand text-white">
            <CheckCircle2 className="h-4 w-4" />
          </span>
          <span className="font-display text-[14px] font-semibold tracking-tight text-ink">Onboard Chaser</span>
          <Link
            to="/dashboard"
            className="ml-auto flex items-center gap-1.5 rounded-md border border-dashed border-border px-2.5 py-1 text-[11px] font-medium text-ink-faint hover:text-ink-soft"
            title="Demo-only: return to the HR view"
          >
            <ArrowLeft className="h-3 w-3" />
            HR view
          </Link>
        </div>
      </header>
      <div className="mx-auto max-w-2xl px-5 py-8 sm:py-12">
        <Outlet />
      </div>
    </div>
  )
}
