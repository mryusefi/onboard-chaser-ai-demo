import { CheckCircle2, AlertTriangle, Clock, CircleDot } from 'lucide-react'

const STATUS_CONFIG = {
  complete: {
    label: 'Complete',
    bg: 'bg-success-soft',
    text: 'text-success',
    Icon: CheckCircle2,
  },
  attention: {
    label: 'Needs attention',
    bg: 'bg-warning-soft',
    text: 'text-warning',
    Icon: AlertTriangle,
  },
  overdue: {
    label: 'Overdue',
    bg: 'bg-danger-soft',
    text: 'text-danger',
    Icon: Clock,
  },
  pending: {
    label: 'Pending',
    bg: 'bg-neutral-soft',
    text: 'text-neutral',
    Icon: CircleDot,
  },
  sent: {
    label: 'Sent',
    bg: 'bg-success-soft',
    text: 'text-success',
    Icon: CheckCircle2,
  },
  scheduled: {
    label: 'Scheduled',
    bg: 'bg-neutral-soft',
    text: 'text-neutral',
    Icon: Clock,
  },
}

export default function Badge({ status, children, withIcon = true, className = '' }) {
  const config = STATUS_CONFIG[status] || STATUS_CONFIG.pending
  const Icon = config.Icon
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${config.bg} ${config.text} ${className}`}
    >
      {withIcon ? <Icon className="h-3.5 w-3.5" /> : null}
      {children || config.label}
    </span>
  )
}
