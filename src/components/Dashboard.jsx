import { Car, DollarSign, Clock, CheckCircle } from 'lucide-react'

const stats = [
  { label: 'Total offres', value: '124', icon: Car, color: 'bg-blue-500' },
  { label: 'Chiffre d\'affaires', value: '€ 1.2M', icon: DollarSign, color: 'bg-green-500' },
  { label: 'En attente', value: '18', icon: Clock, color: 'bg-yellow-500' },
  { label: 'Conclues', value: '96', icon: CheckCircle, color: 'bg-emerald-500' },
]

const recentOffers = [
  { id: 1, vehicle: 'Peugeot 3008 GT', client: 'Mohamed Benali', price: '€ 32,500', status: 'Conclue', statusColor: 'bg-green-100 text-green-700' },
  { id: 2, vehicle: 'Renault Clio V', client: 'Amina Khelifi', price: '€ 18,900', status: 'En attente', statusColor: 'bg-yellow-100 text-yellow-700' },
  { id: 3, vehicle: 'Volkswagen Golf 8', client: 'Karim Boudiaf', price: '€ 28,000', status: 'En cours', statusColor: 'bg-blue-100 text-blue-700' },
  { id: 4, vehicle: 'Dacia Duster', client: 'Sara Medjdoub', price: '€ 22,300', status: 'Conclue', statusColor: 'bg-green-100 text-green-700' },
  { id: 5, vehicle: 'Hyundai Tucson', client: 'Yacine Ferhat', price: '€ 35,200', status: 'En attente', statusColor: 'bg-yellow-100 text-yellow-700' },
]

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">Tableau de bord</h2>
        <p className="text-gray-500 mt-1">Vue d'ensemble de votre activité</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="stat-card bg-white rounded-xl p-5 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">{label}</p>
                <p className="text-2xl font-bold text-gray-800 mt-1">{value}</p>
              </div>
              <div className={`${color} p-3 rounded-lg`}>
                <Icon size={20} className="text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-5 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-800">Offres récentes</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 border-b border-gray-100">
                <th className="px-5 py-3 font-medium">Véhicule</th>
                <th className="px-5 py-3 font-medium">Client</th>
                <th className="px-5 py-3 font-medium">Prix</th>
                <th className="px-5 py-3 font-medium">Statut</th>
              </tr>
            </thead>
            <tbody>
              {recentOffers.map((offer) => (
                <tr key={offer.id} className="border-b border-gray-50 hover:bg-gray-50">
                  <td className="px-5 py-3 font-medium text-gray-800">{offer.vehicle}</td>
                  <td className="px-5 py-3 text-gray-600">{offer.client}</td>
                  <td className="px-5 py-3 font-medium text-gray-800">{offer.price}</td>
                  <td className="px-5 py-3">
                    <span className={`status-badge ${offer.statusColor}`}>{offer.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
