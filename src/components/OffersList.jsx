import { useState } from 'react'
import { Search, Filter, Eye, Edit2, Trash2 } from 'lucide-react'

const mockOffers = [
  { id: 1, vehicle: 'Peugeot 3008 GT', year: 2023, km: '15.000', client: 'Mohamed Benali', phone: '0555 12 34 56', price: '€ 32.500', status: 'Cerrada', date: '2026-03-20' },
  { id: 2, vehicle: 'Renault Clio V', year: 2024, km: '5.200', client: 'Amina Khelifi', phone: '0661 78 90 12', price: '€ 18.900', status: 'Pendiente', date: '2026-03-22' },
  { id: 3, vehicle: 'Volkswagen Golf 8', year: 2022, km: '32.000', client: 'Karim Boudiaf', phone: '0770 34 56 78', price: '€ 28.000', status: 'En curso', date: '2026-03-18' },
  { id: 4, vehicle: 'Dacia Duster', year: 2024, km: '8.500', client: 'Sara Medjdoub', phone: '0555 90 12 34', price: '€ 22.300', status: 'Cerrada', date: '2026-03-15' },
  { id: 5, vehicle: 'Hyundai Tucson', year: 2023, km: '20.000', client: 'Yacine Ferhat', phone: '0661 56 78 90', price: '€ 35.200', status: 'Pendiente', date: '2026-03-23' },
  { id: 6, vehicle: 'Toyota Yaris Cross', year: 2024, km: '3.100', client: 'Nadia Bouzid', phone: '0770 12 34 56', price: '€ 24.800', status: 'En curso', date: '2026-03-21' },
  { id: 7, vehicle: 'SEAT Ibiza FR', year: 2022, km: '45.000', client: 'Rachid Amrani', phone: '0555 78 90 12', price: '€ 16.500', status: 'Rechazada', date: '2026-03-10' },
  { id: 8, vehicle: 'Citroën C5 Aircross', year: 2023, km: '18.000', client: 'Fatima Cherif', phone: '0661 34 56 78', price: '€ 29.900', status: 'Cerrada', date: '2026-03-19' },
]

const statusStyles = {
  'Cerrada': 'bg-green-100 text-green-700',
  'Pendiente': 'bg-yellow-100 text-yellow-700',
  'En curso': 'bg-blue-100 text-blue-700',
  'Rechazada': 'bg-red-100 text-red-700',
}

export default function OffersList() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('Todos')

  const filtered = mockOffers.filter((offer) => {
    const matchSearch = offer.vehicle.toLowerCase().includes(search.toLowerCase()) ||
      offer.client.toLowerCase().includes(search.toLowerCase())
    const matchStatus = statusFilter === 'Todos' || offer.status === statusFilter
    return matchSearch && matchStatus
  })

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">Ofertas</h2>
        <p className="text-gray-500 mt-1">Gestiona todas tus ofertas de vehículos</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar vehículo o cliente..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          />
        </div>
        <div className="relative">
          <Filter size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="pl-9 pr-8 py-2.5 border border-gray-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary appearance-none cursor-pointer"
          >
            <option>Todos</option>
            <option>Pendiente</option>
            <option>En curso</option>
            <option>Cerrada</option>
            <option>Rechazada</option>
          </select>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-gray-500 border-b border-gray-100">
              <th className="px-5 py-3 font-medium">Vehículo</th>
              <th className="px-5 py-3 font-medium">Año</th>
              <th className="px-5 py-3 font-medium">Km</th>
              <th className="px-5 py-3 font-medium">Cliente</th>
              <th className="px-5 py-3 font-medium">Teléfono</th>
              <th className="px-5 py-3 font-medium">Precio</th>
              <th className="px-5 py-3 font-medium">Estado</th>
              <th className="px-5 py-3 font-medium">Fecha</th>
              <th className="px-5 py-3 font-medium">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((offer) => (
              <tr key={offer.id} className="border-b border-gray-50 hover:bg-gray-50">
                <td className="px-5 py-3 font-medium text-gray-800">{offer.vehicle}</td>
                <td className="px-5 py-3 text-gray-600">{offer.year}</td>
                <td className="px-5 py-3 text-gray-600">{offer.km}</td>
                <td className="px-5 py-3 text-gray-600">{offer.client}</td>
                <td className="px-5 py-3 text-gray-600">{offer.phone}</td>
                <td className="px-5 py-3 font-medium text-gray-800">{offer.price}</td>
                <td className="px-5 py-3">
                  <span className={`status-badge ${statusStyles[offer.status]}`}>{offer.status}</span>
                </td>
                <td className="px-5 py-3 text-gray-600">{offer.date}</td>
                <td className="px-5 py-3">
                  <div className="flex items-center gap-2">
                    <button className="p-1 text-gray-400 hover:text-primary cursor-pointer"><Eye size={16} /></button>
                    <button className="p-1 text-gray-400 hover:text-accent cursor-pointer"><Edit2 size={16} /></button>
                    <button className="p-1 text-gray-400 hover:text-danger cursor-pointer"><Trash2 size={16} /></button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={9} className="px-5 py-8 text-center text-gray-400">No se encontraron ofertas</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
