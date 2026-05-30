export default function StatCard({ label, value, sub, colour = 'blue' }) {
  const colours = {
    blue:   'bg-blue-50 text-blue-700 border-blue-100',
    yellow: 'bg-yellow-50 text-yellow-700 border-yellow-100',
    green:  'bg-green-50 text-green-700 border-green-100',
    red:    'bg-red-50 text-red-700 border-red-100',
    gray:   'bg-gray-50 text-gray-600 border-gray-100',
    purple: 'bg-purple-50 text-purple-700 border-purple-100',
  }

  return (
    <div className={`rounded-xl border p-5 ${colours[colour]}`}>
      <p className="text-3xl font-bold">{value}</p>
      <p className="font-semibold mt-1">{label}</p>
      {sub && <p className="text-xs opacity-70 mt-0.5">{sub}</p>}
    </div>
  )
}
