import { useState } from 'react'
import { Search, Phone, Mail } from 'lucide-react'

const mockClients = [
  { id: 1, name: 'Mohamed Benali', phone: '0555 12 34 56', email: 'mbenali@email.com', offers: 3, total: '€ 82.500' },
  { id: 2, name: 'Amina Khelifi', phone: '0661 78 90 12', email: 'akhelifi@email.com', offers: 1, total: '€ 18.900' },
  { id: 3, name: 'Karim Boudiaf', phone: '0770 34 56 78', email: 'kboudiaf@email.com', offers: 2, total: '€ 56.000' },
  { id: 4, name: 'Sara Medjdoub', phone: '0555 90 12 34', email: 'smedjdoub@email.com', offers: 1, total: '€ 22.300' },
  { id: 5, name: 'Yacine Ferhat', phone: '0661 56 78 90', email: 'yferhat@email.com', offers: 2, total: '€ 63.400' },
  { id: 6, name: 'Nadia Bouzid', phone: '0770 12 34 56', email: 'nbouzid@email.com', offers: 1, total: '€ 24.800' },
  { id: 7, name: 'Rachid Amrani', phone: '0555 78 90 12', email: 'ramrani@email.com', offers: 4, total: '€ 95.200' },
  { id: 8, name: 'Fatima Cherif', phone: '0661 34 56 78', email: 'fcherif@email.com', offers: 2, total: '€ 59.800' },
]

export default function ClientsList() {
  const [search, setSearch] = useState('')

  const filtered = mockClients.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.phone.includes(search) ||
    c.email.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">Clientes</h2>
        <p className="text-gray-500 mt-1">Gestiona tu base de clientes</p>
      </div>

      <div className="relative max-w-md">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Buscar un cliente..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((client) => (
          <div key={client.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 hover:shadow-md transition-shadow">
            <h3 className="font-semibold text-gray-800">{client.name}</h3>
            <div className="mt-3 space-y-2 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <Phone size={14} />
                {client.phone}
              </div>
              <div className="flex items-center gap-2">
                <Mail size={14} />
                {client.email}
              </div>
            </div>
            <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100 text-sm">
              <span className="text-gray-500">{client.offers} oferta{client.offers > 1 ? 's' : ''}</span>
              <span className="font-semibold text-gray-800">{client.total}</span>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full text-center py-8 text-gray-400">No se encontraron clientes</div>
        )}
      </div>
    </div>
  )
}
