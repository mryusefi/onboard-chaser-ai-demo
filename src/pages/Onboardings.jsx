import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, Plus } from 'lucide-react'
import Topbar from '../components/Topbar'
import Button from '../components/ui/Button'
import CandidateTable from '../components/CandidateTable'
import { useOnboarding } from '../context/OnboardingContext'

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'attention', label: 'Needs attention' },
  { key: 'complete', label: 'Completed' },
  { key: 'overdue', label: 'Overdue' },
]

export default function Onboardings() {
  const { candidates } = useOnboarding()
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all')

  const filtered = useMemo(() => {
    return candidates.filter((c) => {
      const matchesQuery =
        query.trim() === '' ||
        c.name.toLowerCase().includes(query.toLowerCase()) ||
        c.position.toLowerCase().includes(query.toLowerCase())
      const matchesFilter = filter === 'all' || c.status === filter
      return matchesQuery && matchesFilter
    })
  }, [candidates, query, filter])

  return (
    <div>
      <Topbar
        eyebrow="Onboardings"
        title="All onboardings"
        subtitle={`${candidates.length} candidate${candidates.length === 1 ? '' : 's'} in the pipeline`}
        actions={
          <Button as={Link} to="/create-onboarding" icon={Plus}>
            New onboarding
          </Button>
        }
      />

      <div className="px-8 py-7">
        <div className="mb-5 flex flex-wrap items-center gap-3">
          <div className="relative w-full max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name or position"
              className="h-10 w-full rounded-lg border border-border bg-surface pl-9 pr-3 text-[13.5px] text-ink placeholder:text-ink-faint focus:border-brand"
            />
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {FILTERS.map((f) => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className={`rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                  filter === f.key
                    ? 'bg-ink text-white'
                    : 'bg-surface-sunken text-ink-soft hover:bg-border-soft'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <CandidateTable candidates={filtered} />
      </div>
    </div>
  )
}
