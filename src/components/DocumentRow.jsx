import { CheckCircle2, Circle, FileText, BellRing } from 'lucide-react'
import Button from './ui/Button'
import { formatDateShort } from '../utils/format'

// variant "hr": used on the HR candidate detail page — read-only status + actions
// variant "portal": used on the candidate portal checklist — includes upload slot via children
export default function DocumentRow({ doc, variant = 'hr', onPreview, onSendReminder, children }) {
  const isComplete = doc.status === 'completed'

  if (variant === 'portal') {
    return (
      <div className={`rounded-xl border px-4 py-4 ${isComplete ? 'border-success/20 bg-success-soft/40' : 'border-border bg-surface'}`}>
        <div className="flex items-start gap-3">
          {isComplete ? (
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-success" />
          ) : (
            <Circle className="mt-0.5 h-5 w-5 shrink-0 text-ink-faint" />
          )}
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
              <p className="text-[14px] font-medium text-ink">{doc.name}</p>
              <span className={`text-xs font-medium ${isComplete ? 'text-success' : 'text-ink-faint'}`}>
                {isComplete ? 'Completed' : 'Required'}
              </span>
            </div>
            {isComplete ? (
              <p className="mt-0.5 flex items-center gap-1.5 text-xs text-ink-soft">
                <FileText className="h-3.5 w-3.5" />
                {doc.fileName} · Uploaded {formatDateShort(doc.uploadedAt)}
              </p>
            ) : (
              <p className="mt-0.5 text-[13px] text-ink-soft">{doc.description}</p>
            )}
            {!isComplete && children ? <div className="mt-3">{children}</div> : null}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex items-center gap-3.5 border-b border-border-soft px-1 py-4 last:border-0">
      {isComplete ? (
        <CheckCircle2 className="h-5 w-5 shrink-0 text-success" />
      ) : (
        <Circle className="h-5 w-5 shrink-0 text-ink-faint" />
      )}
      <div className="min-w-0 flex-1">
        <p className="text-[14px] font-medium text-ink">{doc.name}</p>
        {isComplete ? (
          <button
            onClick={() => onPreview?.(doc)}
            className="mt-0.5 flex items-center gap-1.5 text-xs text-ink-soft underline decoration-border underline-offset-2 hover:text-brand-dark"
          >
            <FileText className="h-3.5 w-3.5" />
            {doc.fileName} · Uploaded {formatDateShort(doc.uploadedAt)}
          </button>
        ) : (
          <p className="mt-0.5 text-xs text-ink-faint">Not submitted</p>
        )}
      </div>
      {isComplete ? (
        <span className="shrink-0 text-xs font-medium text-success">Completed</span>
      ) : (
        <Button variant="secondary" size="sm" icon={BellRing} onClick={() => onSendReminder?.(doc)}>
          Send reminder
        </Button>
      )}
    </div>
  )
}
