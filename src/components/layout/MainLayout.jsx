import { Outlet } from 'react-router-dom'
import { Sidebar, MobileSidebar } from './Sidebar'
import { Navbar } from './Navbar'
import { StarBackground } from '../ui/StarBackground'
import { useTheme } from '../../hooks/useTheme'

export function MainLayout() {
  useTheme() // Apply theme class to <html>

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: 'var(--bg-primary)' }}>
      <StarBackground />
      <Sidebar />
      <MobileSidebar />

      <div className="flex flex-col flex-1 min-w-0 overflow-hidden relative z-10">
        <Navbar />
        <main className="flex-1 overflow-y-auto">
          <div className="p-4 md:p-6">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
