import { useState } from 'react'
import { FileSpreadsheet, FileText, Download, Filter, Calendar } from 'lucide-react'
import * as XLSX from 'xlsx'
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'

const accountingData = [
  { id: 1, date: '2026-03-20', vehicle: 'Peugeot 3008 GT', client: 'Mohamed Benali', type: 'Venta', amount: 32500, status: 'Cobrado' },
  { id: 2, date: '2026-03-19', vehicle: 'Citroën C5 Aircross', client: 'Fatima Cherif', type: 'Venta', amount: 29900, status: 'Cobrado' },
  { id: 3, date: '2026-03-18', vehicle: 'Volkswagen Golf 8', client: 'Karim Boudiaf', type: 'Reserva', amount: 5000, status: 'Cobrado' },
  { id: 4, date: '2026-03-15', vehicle: 'Dacia Duster', client: 'Sara Medjdoub', type: 'Venta', amount: 22300, status: 'Cobrado' },
  { id: 5, date: '2026-03-22', vehicle: 'Renault Clio V', client: 'Amina Khelifi', type: 'Reserva', amount: 3000, status: 'Pendiente' },
  { id: 6, date: '2026-03-23', vehicle: 'Hyundai Tucson', client: 'Yacine Ferhat', type: 'Reserva', amount: 5000, status: 'Pendiente' },
  { id: 7, date: '2026-03-21', vehicle: 'Toyota Yaris Cross', client: 'Nadia Bouzid', type: 'Venta', amount: 24800, status: 'Pendiente' },
  { id: 8, date: '2026-03-10', vehicle: 'SEAT Ibiza FR', client: 'Rachid Amrani', type: 'Devolución', amount: -16500, status: 'Procesado' },
  { id: 9, date: '2026-03-12', vehicle: 'Mantenimiento local', client: '-', type: 'Gasto', amount: -1200, status: 'Pagado' },
  { id: 10, date: '2026-03-14', vehicle: 'Publicidad online', client: '-', type: 'Gasto', amount: -800, status: 'Pagado' },
]

const statusStyles = {
  'Cobrado': 'bg-green-100 text-green-700',
  'Pendiente': 'bg-yellow-100 text-yellow-700',
  'Procesado': 'bg-blue-100 text-blue-700',
  'Pagado': 'bg-gray-100 text-gray-600',
}

function formatCurrency(amount) {
  const sign = amount < 0 ? '-' : ''
  return `${sign}€ ${Math.abs(amount).toLocaleString('es-ES')}`
}

export default function AccountingPage() {
  const [typeFilter, setTypeFilter] = useState('Todos')
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')

  const filtered = accountingData.filter((row) => {
    const matchType = typeFilter === 'Todos' || row.type === typeFilter
    const matchFrom = !dateFrom || row.date >= dateFrom
    const matchTo = !dateTo || row.date <= dateTo
    return matchType && matchFrom && matchTo
  })

  const totalIncome = filtered.filter(r => r.amount > 0).reduce((s, r) => s + r.amount, 0)
  const totalExpense = filtered.filter(r => r.amount < 0).reduce((s, r) => s + r.amount, 0)
  const netTotal = totalIncome + totalExpense

  const getExportRows = () =>
    filtered.map(({ date, vehicle, client, type, amount, status }) => ({
      Fecha: date,
      'Vehículo / Concepto': vehicle,
      Cliente: client,
      Tipo: type,
      'Importe (€)': amount,
      Estado: status,
    }))

  const downloadExcel = () => {
    const rows = getExportRows()
    rows.push(
      {},
      { Fecha: '', 'Vehículo / Concepto': '', Cliente: '', Tipo: 'Ingresos', 'Importe (€)': totalIncome, Estado: '' },
      { Fecha: '', 'Vehículo / Concepto': '', Cliente: '', Tipo: 'Gastos', 'Importe (€)': totalExpense, Estado: '' },
      { Fecha: '', 'Vehículo / Concepto': '', Cliente: '', Tipo: 'NETO', 'Importe (€)': netTotal, Estado: '' },
    )
    const ws = XLSX.utils.json_to_sheet(rows)
    ws['!cols'] = [{ wch: 12 }, { wch: 24 }, { wch: 20 }, { wch: 14 }, { wch: 14 }, { wch: 12 }]
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, 'Contabilidad')
    XLSX.writeFile(wb, `Autoffers_Contabilidad_${new Date().toISOString().slice(0, 10)}.xlsx`)
  }

  const downloadPDF = () => {
    const doc = new jsPDF()

    doc.setFontSize(18)
    doc.setTextColor(30, 58, 95)
    doc.text('Autoffers ESSMO', 14, 20)
    doc.setFontSize(12)
    doc.setTextColor(100)
    doc.text('Informe de Contabilidad', 14, 28)
    doc.setFontSize(9)
    doc.text(`Generado: ${new Date().toLocaleDateString('es-ES')}`, 14, 34)

    const tableData = filtered.map((r) => [
      r.date,
      r.vehicle,
      r.client,
      r.type,
      formatCurrency(r.amount),
      r.status,
    ])

    autoTable(doc, {
      startY: 40,
      head: [['Fecha', 'Vehículo / Concepto', 'Cliente', 'Tipo', 'Importe', 'Estado']],
      body: tableData,
      styles: { fontSize: 8, cellPadding: 3 },
      headStyles: { fillColor: [30, 58, 95], textColor: 255 },
      alternateRowStyles: { fillColor: [248, 250, 252] },
      columnStyles: {
        4: { halign: 'right' },
      },
    })

    const finalY = doc.lastAutoTable.finalY + 10
    doc.setFontSize(10)
    doc.setTextColor(30, 58, 95)
    doc.text(`Ingresos: ${formatCurrency(totalIncome)}`, 14, finalY)
    doc.text(`Gastos: ${formatCurrency(totalExpense)}`, 14, finalY + 6)
    doc.setFontSize(11)
    doc.setFont(undefined, 'bold')
    doc.text(`Neto: ${formatCurrency(netTotal)}`, 14, finalY + 14)

    doc.save(`Autoffers_Contabilidad_${new Date().toISOString().slice(0, 10)}.pdf`)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Contabilidad</h2>
          <p className="text-gray-500 mt-1">Resumen financiero y descargas</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={downloadExcel}
            className="flex items-center gap-2 px-4 py-2.5 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 cursor-pointer"
          >
            <FileSpreadsheet size={16} />
            Descargar Excel
          </button>
          <button
            onClick={downloadPDF}
            className="flex items-center gap-2 px-4 py-2.5 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 cursor-pointer"
          >
            <FileText size={16} />
            Descargar PDF
          </button>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-200">
          <p className="text-sm text-gray-500">Ingresos</p>
          <p className="text-2xl font-bold text-green-600 mt-1">{formatCurrency(totalIncome)}</p>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-200">
          <p className="text-sm text-gray-500">Gastos</p>
          <p className="text-2xl font-bold text-red-600 mt-1">{formatCurrency(totalExpense)}</p>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-200">
          <p className="text-sm text-gray-500">Balance neto</p>
          <p className={`text-2xl font-bold mt-1 ${netTotal >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            {formatCurrency(netTotal)}
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative">
          <Filter size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="pl-9 pr-8 py-2.5 border border-gray-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary appearance-none cursor-pointer"
          >
            <option>Todos</option>
            <option>Venta</option>
            <option>Reserva</option>
            <option>Devolución</option>
            <option>Gasto</option>
          </select>
        </div>
        <div className="flex items-center gap-2">
          <Calendar size={16} className="text-gray-400" />
          <input
            type="date"
            value={dateFrom}
            onChange={(e) => setDateFrom(e.target.value)}
            className="px-3 py-2.5 border border-gray-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          />
          <span className="text-gray-400 text-sm">a</span>
          <input
            type="date"
            value={dateTo}
            onChange={(e) => setDateTo(e.target.value)}
            className="px-3 py-2.5 border border-gray-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-gray-500 border-b border-gray-100">
              <th className="px-5 py-3 font-medium">Fecha</th>
              <th className="px-5 py-3 font-medium">Vehículo / Concepto</th>
              <th className="px-5 py-3 font-medium">Cliente</th>
              <th className="px-5 py-3 font-medium">Tipo</th>
              <th className="px-5 py-3 font-medium text-right">Importe</th>
              <th className="px-5 py-3 font-medium">Estado</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((row) => (
              <tr key={row.id} className="border-b border-gray-50 hover:bg-gray-50">
                <td className="px-5 py-3 text-gray-600">{row.date}</td>
                <td className="px-5 py-3 font-medium text-gray-800">{row.vehicle}</td>
                <td className="px-5 py-3 text-gray-600">{row.client}</td>
                <td className="px-5 py-3 text-gray-600">{row.type}</td>
                <td className={`px-5 py-3 font-medium text-right ${row.amount >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {formatCurrency(row.amount)}
                </td>
                <td className="px-5 py-3">
                  <span className={`status-badge ${statusStyles[row.status] || ''}`}>{row.status}</span>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={6} className="px-5 py-8 text-center text-gray-400">No se encontraron registros</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
