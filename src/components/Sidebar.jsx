import { LayoutDashboard, Car, PlusCircle, Users, Settings, LogOut } from 'lucide-react'

const navItems = [
  { id: 'dashboard', label: 'Tableau de bord', icon: LayoutDashboard },
  { id: 'offers', label: 'Offres', icon: Car },
  { id: 'new-offer', label: 'Nouvelle offre', icon: PlusCircle },
  { id: 'clients', label: 'Clients', icon: Users },
  { id: 'settings', label: 'Paramètres', icon: Settings },
]

export default function Sidebar({ currentView, onNavigate }) {
  return (
    <aside className="w-64 bg-primary text-white min-h-screen flex flex-col">
      <div className="p-6 border-b border-primary-light">
        <h1 className="text-xl font-bold tracking-tight">Autoffers</h1>
        <p className="text-sm text-gray-300 mt-1">ESSMO CRM</p>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {navItems.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => onNavigate(id)}
            className={`sidebar-link w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium cursor-pointer ${
              currentView === id
                ? 'bg-primary-light text-white'
                : 'text-gray-300 hover:bg-primary-light/50 hover:text-white'
            }`}
          >
            <Icon size={18} />
            {label}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-primary-light">
        <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm text-gray-300 hover:bg-primary-light/50 hover:text-white cursor-pointer">
          <LogOut size={18} />
          Déconnexion
        </button>
      </div>
    </aside>
  )
}
