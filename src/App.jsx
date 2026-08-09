import { Routes, Route, Navigate, Link } from 'react-router-dom'
import HRLayout from './layouts/HRLayout'
import CandidateLayout from './layouts/CandidateLayout'
import Dashboard from './pages/Dashboard'
import Onboardings from './pages/Onboardings'
import CandidateDetail from './pages/CandidateDetail'
import CreateOnboarding from './pages/CreateOnboarding'
import Reminders from './pages/Reminders'
import CandidatePortal from './pages/CandidatePortal'

export default function App() {
  return (
    <Routes>
      <Route element={<HRLayout />}>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/onboardings" element={<Onboardings />} />
        <Route path="/onboardings/:id" element={<CandidateDetail />} />
        <Route path="/create-onboarding" element={<CreateOnboarding />} />
        <Route path="/reminders" element={<Reminders />} />
      </Route>

      <Route element={<CandidateLayout />}>
        <Route path="/candidate/:candidateId" element={<CandidatePortal />} />
      </Route>

      <Route
        path="*"
        element={
          <div className="flex min-h-screen flex-col items-center justify-center gap-2 bg-paper text-center">
            <p className="font-display text-lg font-semibold text-ink">Page not found</p>
            <Link to="/dashboard" className="text-sm font-medium text-brand-dark hover:underline">
              Back to dashboard
            </Link>
          </div>
        }
      />
    </Routes>
  )
}
