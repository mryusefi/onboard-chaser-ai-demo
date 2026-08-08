import { Outlet } from 'react-router-dom'
import Sidebar from '../components/Sidebar'

export default function HRLayout() {
  return (
    <div className="flex min-h-screen bg-paper">
      <Sidebar />
      <main className="min-w-0 flex-1">
        <Outlet />
      </main>
    </div>
  )
}
