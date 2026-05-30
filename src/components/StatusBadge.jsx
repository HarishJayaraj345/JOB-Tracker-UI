const colours = {
  APPLIED:   'bg-blue-100 text-blue-700',
  INTERVIEW: 'bg-yellow-100 text-yellow-700',
  OFFER:     'bg-green-100 text-green-700',
  REJECTED:  'bg-red-100 text-red-700',
  WITHDRAWN: 'bg-gray-100 text-gray-500',
}

export default function StatusBadge({ status }) {
  return (
    <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${colours[status] || 'bg-gray-100 text-gray-500'}`}>
      {status}
    </span>
  )
}
