    import { Routes, Route, NavLink, useLocation } from 'react-router-dom'
    import { LayoutHeader } from './components/layout/Header.jsx'
    import { LayoutSidebar } from './components/layout/Sidebar.jsx'
    import Dashboard from './pages/Dashboard.jsx'
    import Marketplace from './pages/Marketplace.jsx'
    import Campaigns from './pages/Campaigns.jsx'
    import AiMatch from './pages/AiMatch.jsx'
    import Settings from './pages/Settings.jsx'
    import Onboarding from './pages/Onboarding.jsx'
    import { useEffect } from 'react'
    import { useAppStore } from './store/useAppStore.js'
    import { loadSeedDataIfEmpty } from './services/dataService.js'

    export default function App() {
      const location = useLocation()
      const init = useAppStore(s => s.init)

      useEffect(() => {
        init()
        loadSeedDataIfEmpty()
      }, [init])

      return (
        <div className="min-h-screen bg-gradient-to-b from-white to-surface">
          <LayoutHeader />
          <div className="container-12 grid md:grid-cols-[240px_1fr] gap-6 mt-6">
            <LayoutSidebar />
            <main className="space-y-6">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/marketplace" element={<Marketplace />} />
                <Route path="/campaigns" element={<Campaigns />} />
                <Route path="/ai-match" element={<AiMatch />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="/onboarding" element={<Onboarding />} />
                <Route path="*" element={<div className="card p-6">Page not found: {location.pathname}</div>} />
              </Routes>
            </main>
          </div>
        </div>
      )
    }