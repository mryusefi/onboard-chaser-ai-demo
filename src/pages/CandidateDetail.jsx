import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { ArrowLeft, ExternalLink, Link2, Download, FileText } from 'lucide-react'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'
import ProgressBar from '../components/ui/ProgressBar'
import Modal from '../components/ui/Modal'
import DocumentRow from '../components/DocumentRow'
import ChaseTrail from '../components/ChaseTrail'
import { useOnboarding } from '../context/OnboardingContext'
import { useToast } from '../context/ToastContext'
import { formatDate, formatDateTime, initials } from '../utils/format'

export default function CandidateDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { getCandidate, sendReminder } = useOnboarding()
  const { showToast } = useToast()
  const candidate = getCandidate(id)

  const [reminderDoc, setReminderDoc] = useState(null)
  const [previewDoc, setPreviewDoc] = useState(null)

  if (!candidate) {
    return (
      <div className="px-8 py-10">
        <p className="text-sm text-ink-soft">We couldn't find that candidate.</p>
        <Link to="/onboardings" className="mt-2 inline-block text-sm font-medium text-brand-dark hover:underline">
          Back to onboardings
        </Link>
      </div>
    )
  }

  const missingDocs = candidate.documents.filter((d) => d.status !== 'completed')
  const lastReminder = candidate.reminders[candidate.reminders.length - 1]

  function handleCopyLink() {
    navigator.clipboard?.writeText(candidate.portalLink).catch(() => {})
    showToast('Link copied to clipboard.')
  }

  function handleConfirmReminder() {
    sendReminder(candidate.id)
    setReminderDoc(null)
  }

  return (
    <div className="pb-16">
      <div className="border-b border-border-soft px-8 py-6">
        <button
          onClick={() => navigate('/onboardings')}
          className="mb-4 flex items-center gap-1.5 text-[13px] font-medium text-ink-soft hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to onboardings
        </button>

        <div className="flex flex-wrap items-start justify-between gap-6">
          <div className="flex items-start gap-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-navy text-base font-semibold text-white">
              {initials(candidate.name)}
            </span>
            <div>
              <div className="flex items-center gap-2.5">
                <h1 className="font-display text-2xl font-semibold tracking-tight text-ink">{candidate.name}</h1>
                <Badge status={candidate.status} />
              </div>
              <p className="mt-1 text-sm text-ink-soft">{candidate.position}</p>
              <p className="mt-0.5 text-sm text-ink-faint">
                Start date&nbsp;
                <span className="font-mono text-ink-soft">{formatDate(candidate.startDate)}</span>
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2.5">
            <Button variant="secondary" size="sm" icon={Link2} onClick={handleCopyLink}>
              Copy link
            </Button>
            <Button
              as={Link}
              to={`/candidate/${candidate.id}`}
              variant="secondary"
              size="sm"
              icon={ExternalLink}
            >
              Open portal
            </Button>
          </div>
        </div>

        <div className="mt-6 max-w-md">
          <div className="mb-1.5 flex items-center justify-between text-[13px]">
            <span className="font-medium text-ink">Progress</span>
            <span className="tabular font-mono text-ink-soft">{candidate.progress.percent}%</span>
          </div>
          <ProgressBar percent={candidate.progress.percent} size="lg" />
          <p className="mt-1.5 text-xs text-ink-faint">
            {candidate.progress.completed} of {candidate.progress.total} documents completed
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 px-8 py-7 lg:grid-cols-[1.6fr_1fr]">
        <Card className="p-6">
          <h2 className="font-display text-base font-semibold text-ink">Required documents</h2>
          <div className="mt-3">
            {candidate.documents.map((doc) => (
              <DocumentRow
                key={doc.id}
                doc={doc}
                variant="hr"
                onPreview={setPreviewDoc}
                onSendReminder={() => setReminderDoc(doc)}
              />
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="font-display text-base font-semibold text-ink">Reminder activity</h2>
          <p className="mt-1 text-xs text-ink-faint">
            {missingDocs.length > 0
              ? `Waiting on ${missingDocs.length} document${missingDocs.length === 1 ? '' : 's'}.`
              : 'All documents received — no further reminders needed.'}
          </p>
          <div className="mt-5">
            <ChaseTrail
              items={[...candidate.reminders].reverse().map((r) => ({
                id: r.id,
                label: r.type,
                sublabel: r.channel,
                date: r.status === 'scheduled' ? 'Scheduled' : formatDateTime(r.date),
                status: r.status,
              }))}
            />
          </div>
        </Card>
      </div>

      <Modal
        open={Boolean(reminderDoc)}
        onClose={() => setReminderDoc(null)}
        title={`Send reminder to ${candidate.name.split(' ')[0]}?`}
        footer={
          <>
            <Button variant="secondary" onClick={() => setReminderDoc(null)}>
              Cancel
            </Button>
            <Button onClick={handleConfirmReminder}>Send reminder</Button>
          </>
        }
      >
        <p className="text-sm text-ink-soft">
          {candidate.name.split(' ')[0]} has not submitted:
        </p>
        <p className="mt-1.5 text-sm font-medium text-ink">{reminderDoc?.name}</p>
        <p className="mt-4 text-xs text-ink-faint">
          Last reminder{' '}
          <span className="font-medium text-ink-soft">
            {lastReminder ? formatDateTime(lastReminder.date) : 'Never sent'}
          </span>
        </p>
      </Modal>

      <Modal
        open={Boolean(previewDoc)}
        onClose={() => setPreviewDoc(null)}
        title="Document preview"
        footer={
          <>
            <Button variant="secondary" onClick={() => setPreviewDoc(null)}>
              Close
            </Button>
            <Button icon={Download} onClick={() => showToast('Download started.')}>
              Download
            </Button>
          </>
        }
      >
        {previewDoc && (
          <div>
            <div className="flex h-40 items-center justify-center rounded-xl border border-dashed border-border bg-surface-sunken/50">
              <div className="flex flex-col items-center gap-2 text-ink-faint">
                <FileText className="h-9 w-9" />
                <span className="text-xs font-medium">{previewDoc.fileType} preview</span>
              </div>
            </div>
            <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-[13px]">
              <dt className="text-ink-faint">Document</dt>
              <dd className="text-right font-medium text-ink">{previewDoc.name}</dd>
              <dt className="text-ink-faint">File</dt>
              <dd className="text-right text-ink-soft">{previewDoc.fileName}</dd>
              <dt className="text-ink-faint">Uploaded</dt>
              <dd className="text-right text-ink-soft">{formatDate(previewDoc.uploadedAt)}</dd>
              <dt className="text-ink-faint">Status</dt>
              <dd className="text-right">
                <Badge status="complete" withIcon={false}>
                  Completed
                </Badge>
              </dd>
            </dl>
          </div>
        )}
      </Modal>
    </div>
  )
}
