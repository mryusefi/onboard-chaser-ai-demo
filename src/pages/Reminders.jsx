import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Topbar from '../components/Topbar'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'
import { useOnboarding } from '../context/OnboardingContext'
import { useToast } from '../context/ToastContext'
import { formatDateTime } from '../utils/format'

const DEFAULT_RULES = [
  { id: 'first', title: 'First reminder', description: '24 hours before deadline', enabled: true },
  { id: 'second', title: 'Second reminder', description: '12 hours before deadline', enabled: true },
  { id: 'final', title: 'Final reminder', description: 'On due date', enabled: true },
]

function Toggle({ checked, onChange }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={onChange}
      className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${checked ? 'bg-brand' : 'bg-border'}`}
    >
      <span
        className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
          checked ? 'translate-x-[22px]' : 'translate-x-0.5'
        }`}
      />
    </button>
  )
}

export default function Reminders() {
  const { candidates } = useOnboarding()
  const { showToast } = useToast()
  const [rules, setRules] = useState(DEFAULT_RULES)

  function toggleRule(id) {
    setRules((prev) => prev.map((r) => (r.id === id ? { ...r, enabled: !r.enabled } : r)))
  }

  function handleSave(e) {
    e.preventDefault()
    showToast('Reminder preferences saved.')
  }

  const activity = useMemo(() => {
    const rows = []
    candidates.forEach((c) => {
      c.reminders.forEach((r) => {
        if (r.type === 'Invitation sent') return
        rows.push({ ...r, candidateName: c.name, candidateId: c.id })
      })
    })
    return rows.sort((a, b) => {
      if (a.status === 'scheduled' && b.status !== 'scheduled') return 1
      if (b.status === 'scheduled' && a.status !== 'scheduled') return -1
      return new Date(b.date) - new Date(a.date)
    })
  }, [candidates])

  return (
    <div className="pb-16">
      <Topbar
        eyebrow="Reminders"
        title="Automated reminders"
        subtitle="Automatically follow up when onboarding tasks are incomplete."
      />

      <div className="px-8 py-7">
        <form onSubmit={handleSave}>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {rules.map((rule) => (
              <Card key={rule.id} className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[13.5px] font-semibold text-ink">{rule.title}</p>
                    <p className="mt-1 text-xs text-ink-faint">{rule.description}</p>
                  </div>
                  <Toggle checked={rule.enabled} onChange={() => toggleRule(rule.id)} />
                </div>
              </Card>
            ))}
          </div>
          <div className="mt-5 flex justify-end">
            <Button type="submit">Save reminder settings</Button>
          </div>
        </form>

        <div className="mt-10">
          <h2 className="mb-3.5 font-display text-base font-semibold text-ink">Reminder activity</h2>
          <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-card">
            {activity.length === 0 ? (
              <p className="px-5 py-8 text-center text-sm text-ink-faint">No reminders sent yet.</p>
            ) : (
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-border-soft bg-surface-sunken/50 text-xs font-medium uppercase tracking-wide text-ink-faint">
                    <th className="px-5 py-3">Candidate</th>
                    <th className="px-5 py-3">Reminder</th>
                    <th className="px-5 py-3">Channel</th>
                    <th className="px-5 py-3">Date</th>
                    <th className="px-5 py-3">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {activity.map((row) => (
                    <tr key={row.id} className="border-b border-border-soft last:border-0 hover:bg-surface-sunken/40">
                      <td className="px-5 py-3.5 text-[13.5px]">
                        <Link to={`/onboardings/${row.candidateId}`} className="font-medium text-ink hover:text-brand-dark">
                          {row.candidateName}
                        </Link>
                      </td>
                      <td className="px-5 py-3.5 text-[13.5px] text-ink-soft">{row.type}</td>
                      <td className="px-5 py-3.5 text-[13.5px] text-ink-soft">{row.channel}</td>
                      <td className="px-5 py-3.5 font-mono text-xs text-ink-soft">
                        {row.status === 'scheduled' ? 'Scheduled' : formatDateTime(row.date)}
                      </td>
                      <td className="px-5 py-3.5">
                        <Badge status={row.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
