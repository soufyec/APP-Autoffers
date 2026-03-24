import { useState } from 'react'
import { Menu } from 'lucide-react'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import OffersList from './components/OffersList'
import OfferForm from './components/OfferForm'
import ClientsList from './components/ClientsList'
import AccountingPage from './components/AccountingPage'
import SettingsPage from './components/SettingsPage'
import './App.css'

function App() {
  const [currentView, setCurrentView] = useState('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />
      case 'offers':
        return <OffersList />
      case 'new-offer':
        return <OfferForm onNavigate={setCurrentView} />
      case 'clients':
        return <ClientsList />
      case 'accounting':
        return <AccountingPage />
      case 'settings':
        return <SettingsPage />
      default:
        return <Dashboard />
    }
  }

  const handleNavigate = (view) => {
    setCurrentView(view)
    setSidebarOpen(false)
  }

  return (
    <div className="flex min-h-screen">
      {/* Overlay móvil */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Barra lateral */}
      <div className={`fixed inset-y-0 left-0 z-50 lg:static lg:z-auto transition-transform duration-200 ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      }`}>
        <Sidebar currentView={currentView} onNavigate={handleNavigate} />
      </div>

      {/* Contenido principal */}
      <main className="flex-1 min-w-0">
        <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between lg:justify-end">
          <button
            className="lg:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg cursor-pointer"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu size={20} />
          </button>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-sm font-medium">
              A
            </div>
            <span className="text-sm font-medium text-gray-700">Admin</span>
          </div>
        </header>

        <div className="p-6">
          {renderView()}
        </div>
      </main>
    </div>
  )
}

export default App
