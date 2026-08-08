import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { initialCandidates, REQUIRED_DOCUMENT_TYPES, computeProgress, computeStatus } from '../data/mockData'
import { useToast } from './ToastContext'

const OnboardingContext = createContext(null)

function cloneInitialCandidates() {
  return JSON.parse(JSON.stringify(initialCandidates))
}

let idCounter = 1000

export function OnboardingProvider({ children }) {
  const [candidates, setCandidates] = useState(cloneInitialCandidates)
  const { showToast } = useToast()

  const sendReminder = useCallback(
    (candidateId, { silent = false } = {}) => {
      setCandidates((prev) =>
        prev.map((c) => {
          if (c.id !== candidateId) return c
          const reminderNumber = c.reminders.filter((r) => r.type.startsWith('Reminder')).length + 1
          const newReminder = {
            id: `${candidateId}-r${Date.now()}`,
            type: `Reminder #${reminderNumber}`,
            channel: 'Email',
            date: new Date().toISOString(),
            status: 'sent',
          }
          return {
            ...c,
            lastActivity: 'Just now',
            reminders: [...c.reminders, newReminder],
          }
        })
      )
      if (!silent) showToast('Reminder sent successfully.')
    },
    [showToast]
  )

  const sendInvitation = useCallback(
    (candidateId) => {
      setCandidates((prev) =>
        prev.map((c) =>
          c.id === candidateId
            ? {
                ...c,
                invitationSent: true,
                reminders: c.reminders.some((r) => r.type === 'Invitation sent')
                  ? c.reminders
                  : [
                      {
                        id: `${candidateId}-r0-${Date.now()}`,
                        type: 'Invitation sent',
                        channel: 'Email',
                        date: new Date().toISOString(),
                        status: 'sent',
                      },
                      ...c.reminders,
                    ],
              }
            : c
        )
      )
      showToast('Invitation sent successfully.')
    },
    [showToast]
  )

  const uploadDocument = useCallback(
    (candidateId, docId, file) => {
      setCandidates((prev) =>
        prev.map((c) => {
          if (c.id !== candidateId) return c
          return {
            ...c,
            lastActivity: 'Just now',
            documents: c.documents.map((d) =>
              d.id === docId
                ? {
                    ...d,
                    status: 'completed',
                    fileName: file?.name || d.fileName || 'document.pdf',
                    fileType: (file?.name?.split('.').pop() || 'pdf').toUpperCase(),
                    uploadedAt: new Date().toISOString().slice(0, 10),
                  }
                : d
            ),
          }
        })
      )
      showToast('Document uploaded successfully.')
    },
    [showToast]
  )

  const createOnboarding = useCallback(
    (form) => {
      idCounter += 1
      const base =
        form.name.toLowerCase().trim().split(' ')[0].replace(/[^a-z0-9]/g, '') || `candidate`
      const alreadyExists = candidates.some((c) => c.id === base)
      const uniqueId = alreadyExists ? `${base}${idCounter}` : base

      const documents = REQUIRED_DOCUMENT_TYPES.filter((docType) =>
        form.requiredDocs.includes(docType.key)
      ).map((docType) => ({
        id: docType.key,
        name: docType.name,
        description: docType.description,
        status: 'missing',
        uploadedAt: null,
        fileName: null,
        fileType: null,
      }))

      const newCandidate = {
        id: uniqueId,
        name: form.name,
        email: form.email,
        position: form.position,
        startDate: form.startDate,
        portalLink: `https://demo.onboardchaser.com/candidate/${uniqueId}`,
        invitationSent: false,
        lastActivity: 'Just now',
        documents,
        reminders: [],
      }

      setCandidates((prev) => [newCandidate, ...prev])
      showToast('Onboarding created successfully.')
      return newCandidate
    },
    [candidates, showToast]
  )

  const resetDemo = useCallback(() => {
    setCandidates(cloneInitialCandidates())
    showToast('Demo data has been reset.')
  }, [showToast])

  const enrichedCandidates = useMemo(
    () =>
      candidates.map((c) => ({
        ...c,
        progress: computeProgress(c),
        status: computeStatus(c),
      })),
    [candidates]
  )

  const value = useMemo(
    () => ({
      candidates: enrichedCandidates,
      getCandidate: (id) => enrichedCandidates.find((c) => c.id === id),
      sendReminder,
      sendInvitation,
      uploadDocument,
      createOnboarding,
      resetDemo,
    }),
    [enrichedCandidates, sendReminder, sendInvitation, uploadDocument, createOnboarding, resetDemo]
  )

  return <OnboardingContext.Provider value={value}>{children}</OnboardingContext.Provider>
}

export function useOnboarding() {
  const ctx = useContext(OnboardingContext)
  if (!ctx) throw new Error('useOnboarding must be used within OnboardingProvider')
  return ctx
}
