import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { MainLayout } from './components/layout/MainLayout'
import { ErrorBoundary } from './components/ui/ErrorBoundary'
import Dashboard    from './pages/Dashboard'
import ISSTracker   from './pages/ISSTracker'
import NewsDashboard from './pages/NewsDashboard'
import AIChatbot    from './pages/AIChatbot'
import Analytics    from './pages/Analytics'
import './styles/index.css'

export default function App() {
  return (
    <BrowserRouter>
      <ErrorBoundary>
        <Routes>
          <Route element={<MainLayout />}>
            <Route index      element={<Dashboard />} />
            <Route path="iss"       element={<ISSTracker />} />
            <Route path="news"      element={<NewsDashboard />} />
            <Route path="chat"      element={<AIChatbot />} />
            <Route path="analytics" element={<Analytics />} />
          </Route>
        </Routes>
      </ErrorBoundary>

      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: 'rgba(10,15,30,0.95)',
            color: '#f1f5f9',
            border: '1px solid rgba(6,182,212,0.2)',
            backdropFilter: 'blur(10px)',
            borderRadius: 12,
            fontSize: 13,
          },
          success: { iconTheme: { primary: '#10b981', secondary: '#f1f5f9' } },
          error:   { iconTheme: { primary: '#ef4444', secondary: '#f1f5f9' } },
        }}
      />
    </BrowserRouter>
  )
}
