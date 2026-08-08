import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, CheckCircle2, Link2, ExternalLink, Send, Mail } from 'lucide-react'
import Topbar from '../components/Topbar'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Modal from '../components/ui/Modal'
import { useOnboarding } from '../context/OnboardingContext'
import { useToast } from '../context/ToastContext'
import { REQUIRED_DOCUMENT_TYPES } from '../data/mockData'

const initialForm = {
  name: '',
  email: '',
  position: '',
  startDate: '',
  requiredDocs: REQUIRED_DOCUMENT_TYPES.map((d) => d.key),
}

export default function CreateOnboarding() {
  const { createOnboarding, sendInvitation } = useOnboarding()
  const { showToast } = useToast()

  const [form, setForm] = useState(initialForm)
  const [created, setCreated] = useState(null)
  const [inviteOpen, setInviteOpen] = useState(false)
  const [inviteSent, setInviteSent] = useState(false)

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }))
  }

  function toggleDoc(key) {
    setForm((f) => ({
      ...f,
      requiredDocs: f.requiredDocs.includes(key)
        ? f.requiredDocs.filter((k) => k !== key)
        : [...f.requiredDocs, key],
    }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.name || !form.email || !form.position || !form.startDate) return
    const candidate = createOnboarding(form)
    setCreated(candidate)
  }

  function handleCopyLink() {
    navigator.clipboard?.writeText(created.portalLink).catch(() => {})
    showToast('Link copied to clipboard.')
  }

  function handleSendInvitation() {
    sendInvitation(created.id)
    setInviteSent(true)
  }

  function handleStartAnother() {
    setForm(initialForm)
    setCreated(null)
    setInviteSent(false)
  }

  if (created) {
    return (
      <div className="pb-16">
        <Topbar eyebrow="Create onboarding" title="Onboarding created" />
        <div className="px-8 py-8">
          <Card className="mx-auto max-w-lg p-8 text-center">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-success-soft text-success">
              <CheckCircle2 className="h-6 w-6" />
            </span>
            <h2 className="mt-4 font-display text-xl font-semibold text-ink">Onboarding created</h2>
            <p className="mt-1.5 text-sm text-ink-soft">
              Candidate <span className="font-medium text-ink">{created.name}</span>
            </p>
            <p className="text-sm text-ink-soft">Secure portal created.</p>

            <div className="mt-5 flex items-center gap-2 rounded-lg border border-border bg-surface-sunken/50 px-3 py-2.5">
              <Link2 className="h-3.5 w-3.5 shrink-0 text-ink-faint" />
              <span className="truncate font-mono text-xs text-ink-soft">{created.portalLink}</span>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
              <Button variant="secondary" size="sm" icon={Link2} onClick={handleCopyLink}>
                Copy link
              </Button>
              <Button
                as={Link}
                to={`/candidate/${created.id}`}
                variant="secondary"
                size="sm"
                icon={ExternalLink}
              >
                Open portal
              </Button>
              <Button size="sm" icon={Send} onClick={() => setInviteOpen(true)}>
                Send invitation
              </Button>
            </div>

            {inviteSent && (
              <p className="mt-4 flex items-center justify-center gap-1.5 text-[13px] font-medium text-success">
                <CheckCircle2 className="h-4 w-4" />
                Invitation sent successfully
              </p>
            )}

            <div className="mt-6 border-t border-border-soft pt-5">
              <Link to="/onboardings" className="text-[13px] font-medium text-brand-dark hover:underline">
                Go to onboardings
              </Link>
              <span className="mx-2 text-ink-faint">·</span>
              <button onClick={handleStartAnother} className="text-[13px] font-medium text-ink-soft hover:text-ink">
                Create another
              </button>
            </div>
          </Card>
        </div>

        <Modal
          open={inviteOpen}
          onClose={() => setInviteOpen(false)}
          title="Send onboarding invitation"
          footer={
            <>
              <Button variant="secondary" onClick={() => setInviteOpen(false)}>
                Close
              </Button>
              <Button
                icon={Send}
                onClick={() => {
                  handleSendInvitation()
                }}
              >
                Send invitation
              </Button>
            </>
          }
        >
          <div className="space-y-3 text-[13.5px]">
            <div className="flex items-center gap-2 border-b border-border-soft pb-3">
              <Mail className="h-4 w-4 text-ink-faint" />
              <span className="text-ink-faint">To</span>
              <span className="font-medium text-ink">{created.email}</span>
            </div>
            <p className="text-ink-faint">
              Subject <span className="font-medium text-ink">Complete your onboarding documents</span>
            </p>
            <div className="rounded-lg border border-border-soft bg-surface-sunken/40 p-4 text-[13px] leading-relaxed text-ink-soft">
              <p>Hi {created.name.split(' ')[0]},</p>
              <p className="mt-2">Please complete your onboarding documents using the secure link below.</p>
              <p className="mt-2 font-medium text-brand-dark">Secure onboarding link</p>
              <p className="mt-2">Regards,<br />HR Team</p>
            </div>
          </div>
        </Modal>
      </div>
    )
  }

  return (
    <div className="pb-16">
      <Topbar eyebrow="Onboardings" title="Create onboarding" subtitle="Set up a secure portal for a new candidate." />

      <div className="px-8 py-7">
        <Card className="mx-auto max-w-xl p-7">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Candidate name">
                <input
                  required
                  value={form.name}
                  onChange={(e) => update('name', e.target.value)}
                  placeholder="Sara Ahmadi"
                  className="input"
                />
              </Field>
              <Field label="Candidate email">
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => update('email', e.target.value)}
                  placeholder="sara@example.com"
                  className="input"
                />
              </Field>
              <Field label="Position">
                <input
                  required
                  value={form.position}
                  onChange={(e) => update('position', e.target.value)}
                  placeholder="Product Manager"
                  className="input"
                />
              </Field>
              <Field label="Start date">
                <input
                  required
                  type="date"
                  value={form.startDate}
                  onChange={(e) => update('startDate', e.target.value)}
                  className="input"
                />
              </Field>
            </div>

            <div>
              <p className="mb-2.5 text-[13px] font-medium text-ink">Required documents</p>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {REQUIRED_DOCUMENT_TYPES.map((doc) => (
                  <label
                    key={doc.key}
                    className="flex cursor-pointer items-center gap-2.5 rounded-lg border border-border px-3.5 py-2.5 text-[13.5px] text-ink hover:bg-surface-sunken/50"
                  >
                    <input
                      type="checkbox"
                      checked={form.requiredDocs.includes(doc.key)}
                      onChange={() => toggleDoc(doc.key)}
                      className="h-4 w-4 rounded border-border accent-brand"
                    />
                    {doc.name}
                  </label>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-border-soft pt-5">
              <Link to="/onboardings" className="flex items-center gap-1.5 text-[13px] font-medium text-ink-soft hover:text-ink">
                <ArrowLeft className="h-3.5 w-3.5" />
                Cancel
              </Link>
              <Button type="submit">Create onboarding</Button>
            </div>
          </form>
        </Card>
      </div>

      <style>{`
        .input {
          height: 2.5rem;
          width: 100%;
          border-radius: 0.5rem;
          border: 1px solid var(--color-border);
          background: var(--color-surface);
          padding: 0 0.75rem;
          font-size: 13.5px;
          color: var(--color-ink);
        }
        .input:focus {
          border-color: var(--color-brand);
          outline: none;
        }
      `}</style>
    </div>
  )
}

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[13px] font-medium text-ink">{label}</span>
      {children}
    </label>
  )
}
