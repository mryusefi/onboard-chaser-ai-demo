import { useParams } from 'react-router-dom'
import { CheckCircle2, ShieldCheck, Lock, UserX } from 'lucide-react'
import ProgressBar from '../components/ui/ProgressBar'
import DocumentRow from '../components/DocumentRow'
import FileUpload from '../components/ui/FileUpload'
import { useOnboarding } from '../context/OnboardingContext'
import { formatDate } from '../utils/format'

const SECURITY_NOTES = [
  { Icon: ShieldCheck, text: 'Your documents are securely handled.' },
  { Icon: Lock, text: 'Your onboarding link is private.' },
  { Icon: UserX, text: "You don't need to create an account." },
]

export default function CandidatePortal() {
  const { candidateId } = useParams()
  const { getCandidate, uploadDocument } = useOnboarding()
  const candidate = getCandidate(candidateId)

  if (!candidate) {
    return (
      <div className="py-16 text-center">
        <p className="text-sm font-medium text-ink">This onboarding link isn't valid.</p>
        <p className="mt-1 text-sm text-ink-faint">Double-check the link your HR team sent you.</p>
      </div>
    )
  }

  const isComplete = candidate.progress.percent === 100
  const firstName = candidate.name.split(' ')[0]

  return (
    <div>
      {isComplete ? (
        <div className="mb-8 flex flex-col items-center rounded-2xl border border-success/20 bg-success-soft px-6 py-8 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-success text-white">
            <CheckCircle2 className="h-6 w-6" />
          </span>
          <h1 className="mt-4 font-display text-xl font-semibold text-ink">You're all set!</h1>
          <p className="mt-1.5 max-w-sm text-sm text-ink-soft">
            All required onboarding documents have been submitted.
          </p>
          <p className="mt-3 text-[13px] font-medium text-success">
            ✓ {candidate.progress.total} of {candidate.progress.total} documents completed
          </p>
        </div>
      ) : (
        <div className="mb-8">
          <h1 className="font-display text-xl font-semibold tracking-tight text-ink">Welcome, {firstName}</h1>
          <p className="mt-1.5 text-sm text-ink-soft">
            Complete your onboarding documents before your start date.
          </p>
          <p className="mt-3 text-[13px] text-ink-faint">
            Start date <span className="font-mono font-medium text-ink-soft">{formatDate(candidate.startDate)}</span>
          </p>

          <div className="mt-5 max-w-md">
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
      )}

      <div className="space-y-3">
        {candidate.documents.map((doc) => (
          <DocumentRow key={doc.id} doc={doc} variant="portal">
            <FileUpload onUploadComplete={(file) => uploadDocument(candidate.id, doc.id, file)} />
          </DocumentRow>
        ))}
      </div>

      <div className="mt-9 flex flex-col gap-2.5 border-t border-border-soft pt-6">
        {SECURITY_NOTES.map(({ Icon, text }) => (
          <div key={text} className="flex items-center gap-2 text-xs text-ink-faint">
            <Icon className="h-3.5 w-3.5 shrink-0" />
            {text}
          </div>
        ))}
      </div>
    </div>
  )
}
