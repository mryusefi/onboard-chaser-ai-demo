// Centralized mock data for the Onboard Chaser AI prototype.
// Nothing here talks to a real backend — this is the single source of
// truth that both the HR app and the candidate portal read from.

export const REQUIRED_DOCUMENT_TYPES = [
  {
    key: 'national-id',
    name: 'National ID',
    description: 'A clear photo or scan of your government-issued ID.',
  },
  {
    key: 'birth-certificate',
    name: 'Birth Certificate',
    description: 'Official copy of your birth certificate.',
  },
  {
    key: 'bank-account',
    name: 'Bank Account Details',
    description: 'Bank confirmation letter or a voided cheque for payroll.',
  },
  {
    key: 'employment-contract',
    name: 'Employment Contract',
    description: 'Your signed employment contract.',
  },
]

function makeDoc(key, status, uploadedAt, fileName, fileType) {
  const meta = REQUIRED_DOCUMENT_TYPES.find((d) => d.key === key)
  return {
    id: key,
    name: meta.name,
    description: meta.description,
    status, // 'completed' | 'missing'
    uploadedAt: uploadedAt || null,
    fileName: fileName || null,
    fileType: fileType || null,
  }
}

export const initialCandidates = [
  {
    id: 'sara',
    name: 'Sara Ahmadi',
    email: 'sara.ahmadi@example.com',
    position: 'Product Manager',
    startDate: '2026-08-18',
    portalLink: 'https://demo.onboardchaser.com/candidate/sara',
    invitationSent: true,
    lastActivity: 'Yesterday',
    documents: [
      makeDoc('national-id', 'completed', '2026-08-06', 'sara_national_id.jpg', 'JPG'),
      makeDoc('birth-certificate', 'completed', '2026-08-06', 'sara_birth_certificate.pdf', 'PDF'),
      makeDoc('bank-account', 'completed', '2026-08-07', 'sara_bank_details.pdf', 'PDF'),
      makeDoc('employment-contract', 'missing'),
    ],
    reminders: [
      { id: 'sara-r0', type: 'Invitation sent', channel: 'Email', date: '2026-08-06T09:20:00', status: 'sent' },
      { id: 'sara-r1', type: 'Reminder #1', channel: 'Email', date: '2026-08-07T10:30:00', status: 'sent' },
      { id: 'sara-r2', type: 'Reminder #2', channel: 'Email', date: '2026-08-08', status: 'scheduled' },
    ],
  },
  {
    id: 'ali',
    name: 'Ali Rezaei',
    email: 'ali.rezaei@example.com',
    position: 'Backend Developer',
    startDate: '2026-08-15',
    portalLink: 'https://demo.onboardchaser.com/candidate/ali',
    invitationSent: true,
    lastActivity: 'Today',
    documents: [
      makeDoc('national-id', 'completed', '2026-08-02', 'ali_national_id.jpg', 'JPG'),
      makeDoc('birth-certificate', 'completed', '2026-08-02', 'ali_birth_certificate.pdf', 'PDF'),
      makeDoc('bank-account', 'completed', '2026-08-03', 'ali_bank_details.pdf', 'PDF'),
      makeDoc('employment-contract', 'completed', '2026-08-03', 'ali_employment_contract.pdf', 'PDF'),
    ],
    reminders: [
      { id: 'ali-r0', type: 'Invitation sent', channel: 'Email', date: '2026-08-01T09:05:00', status: 'sent' },
    ],
  },
  {
    id: 'reza',
    name: 'Reza Karimi',
    email: 'reza.karimi@example.com',
    position: 'Product Designer',
    startDate: '2026-08-20',
    portalLink: 'https://demo.onboardchaser.com/candidate/reza',
    invitationSent: true,
    lastActivity: '3 days ago',
    documents: [
      makeDoc('national-id', 'completed', '2026-08-04', 'reza_national_id.jpg', 'JPG'),
      makeDoc('birth-certificate', 'missing'),
      makeDoc('bank-account', 'missing'),
      makeDoc('employment-contract', 'missing'),
    ],
    reminders: [
      { id: 'reza-r0', type: 'Invitation sent', channel: 'Email', date: '2026-08-04T09:00:00', status: 'sent' },
      { id: 'reza-r1', type: 'Reminder #1', channel: 'Email', date: '2026-08-06T09:00:00', status: 'sent' },
      { id: 'reza-r2', type: 'Reminder #2', channel: 'Email', date: '2026-08-08', status: 'scheduled' },
    ],
  },
  {
    id: 'nika',
    name: 'Nika Mohammadi',
    email: 'nika.mohammadi@example.com',
    position: 'Marketing Specialist',
    startDate: '2026-08-25',
    portalLink: 'https://demo.onboardchaser.com/candidate/nika',
    invitationSent: true,
    lastActivity: '2 days ago',
    documents: [
      makeDoc('national-id', 'completed', '2026-08-05', 'nika_national_id.jpg', 'JPG'),
      makeDoc('birth-certificate', 'completed', '2026-08-05', 'nika_birth_certificate.pdf', 'PDF'),
      makeDoc('bank-account', 'missing'),
      makeDoc('employment-contract', 'missing'),
    ],
    reminders: [
      { id: 'nika-r0', type: 'Invitation sent', channel: 'Email', date: '2026-08-05T09:15:00', status: 'sent' },
      { id: 'nika-r1', type: 'Reminder #1', channel: 'Email', date: '2026-08-06T14:00:00', status: 'sent' },
    ],
  },
]

export function computeProgress(candidate) {
  const total = candidate.documents.length
  const completed = candidate.documents.filter((d) => d.status === 'completed').length
  return { completed, total, percent: Math.round((completed / total) * 100) }
}

// Derived candidate-level status, based purely on document completion.
// 'complete'   -> all documents submitted
// 'overdue'    -> well behind (under half of documents submitted)
// 'attention'  -> some documents missing, needs a nudge
export function computeStatus(candidate) {
  const { percent } = computeProgress(candidate)
  if (percent === 100) return 'complete'
  if (percent < 50) return 'overdue'
  return 'attention'
}

export const STATUS_LABEL = {
  complete: 'Complete',
  attention: 'Needs attention',
  overdue: 'Overdue',
}

export const HR_ACCOUNT = {
  name: 'Mohammad Karimi',
  firstName: 'Mohammad',
  role: 'HR Coordinator',
  initials: 'MK',
}
