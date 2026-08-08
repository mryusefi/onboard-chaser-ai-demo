import { Link } from 'react-router-dom'
import { Users, AlertTriangle, CheckCircle2, Clock, Plus } from 'lucide-react'
import Topbar from '../components/Topbar'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import CandidateTable from '../components/CandidateTable'
import { useOnboarding } from '../context/OnboardingContext'
import { HR_ACCOUNT } from '../data/mockData'

function SummaryCard({ label, value, Icon, tone }) {
  const toneClasses = {
    brand: 'bg-brand-soft text-brand-dark',
    warning: 'bg-warning-soft text-warning',
    success: 'bg-success-soft text-success',
    danger: 'bg-danger-soft text-danger',
  }
  return (
    <Card className="p-5">
      <div className="flex items-center justify-between">
        <p className="text-[13px] font-medium text-ink-soft">{label}</p>
        <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${toneClasses[tone]}`}>
          <Icon className="h-4 w-4" />
        </span>
      </div>
      <p className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink">{value}</p>
    </Card>
  )
}

export default function Dashboard() {
  const { candidates } = useOnboarding()

  const active = candidates.length
  const attention = candidates.filter((c) => c.status === 'attention').length
  const completed = candidates.filter((c) => c.status === 'complete').length
  const overdue = candidates.filter((c) => c.status === 'overdue').length

  const recent = [...candidates].sort((a) => (a.status === 'complete' ? 1 : -1))

  return (
    <div>
      <Topbar
        eyebrow="Dashboard"
        title={`Good morning, ${HR_ACCOUNT.firstName}`}
        subtitle="Overview of your active onboardings."
        actions={
          <Button as={Link} to="/create-onboarding" icon={Plus}>
            New onboarding
          </Button>
        }
      />

      <div className="px-8 py-7">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <SummaryCard label="Active onboardings" value={active} Icon={Users} tone="brand" />
          <SummaryCard label="Needs attention" value={attention} Icon={AlertTriangle} tone="warning" />
          <SummaryCard label="Completed" value={completed} Icon={CheckCircle2} tone="success" />
          <SummaryCard label="Overdue" value={overdue} Icon={Clock} tone="danger" />
        </div>

        <div className="mt-8">
          <div className="mb-3.5 flex items-center justify-between">
            <h2 className="font-display text-base font-semibold text-ink">Recent onboardings</h2>
            <Link to="/onboardings" className="text-[13px] font-medium text-brand-dark hover:underline">
              View all
            </Link>
          </div>
          <CandidateTable candidates={recent} />
        </div>
      </div>
    </div>
  )
}
