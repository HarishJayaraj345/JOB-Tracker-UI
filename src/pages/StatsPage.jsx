import { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import StatCard from '../components/StatCard'
import api from '../api/axios'
import { demoRecent, demoStats } from '../demo/demoData'

const BAR_COLOURS = {
  APPLIED: 'bg-blue-400',
  INTERVIEW: 'bg-yellow-400',
  OFFER: 'bg-green-400',
  REJECTED: 'bg-red-400',
  WITHDRAWN: 'bg-gray-400',
}

export default function StatsPage({ demoMode = false }) {
  const [stats, setStats] = useState(() => (demoMode ? demoStats : null))
  const [recent, setRecent] = useState(() => (demoMode ? demoRecent : []))
  const [loading, setLoading] = useState(!demoMode)
  const [error, setError] = useState('')

  useEffect(() => {
    if (demoMode) return
    Promise.all([api.get('/jobs/stats'), api.get('/jobs/recent')])
      .then(([statsResponse, recentResponse]) => {
        setStats(statsResponse.data)
        setRecent(recentResponse.data)
      })
      .catch(() => setError('Failed to load stats. Please try again.'))
      .finally(() => setLoading(false))
  }, [demoMode])

  if (loading) return (
    <div className="min-h-screen bg-gray-50">
      <Navbar demoMode={demoMode} />
      <div className="text-center py-20 text-gray-400">Loading...</div>
    </div>
  )

  if (error) return (
    <div className="min-h-screen bg-gray-50">
      <Navbar demoMode={demoMode} />
      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="bg-red-50 text-red-700 border border-red-100 rounded-lg px-4 py-3 text-sm">
          {error}
        </div>
      </div>
    </div>
  )

  if (!stats) return null

  const breakdown = [
    { key: 'applied', label: 'Applied', value: stats.applied },
    { key: 'interview', label: 'Interview', value: stats.interview },
    { key: 'offer', label: 'Offer', value: stats.offer },
    { key: 'rejected', label: 'Rejected', value: stats.rejected },
    { key: 'withdrawn', label: 'Withdrawn', value: stats.withdrawn },
  ]

  const maxVal = Math.max(...breakdown.map((item) => item.value), 1)

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar demoMode={demoMode} />
      <div className="max-w-4xl mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Your Stats</h1>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          <StatCard label="Total" value={stats.total} colour="purple" />
          <StatCard label="Applied" value={stats.applied} colour="blue" />
          <StatCard label="Interview" value={stats.interview} colour="yellow" />
          <StatCard label="Offer" value={stats.offer} colour="green" />
          <StatCard label="Rejected" value={stats.rejected} colour="red" />
          <StatCard label="Withdrawn" value={stats.withdrawn} colour="gray" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <p className="text-sm text-gray-500 mb-1">Response Rate</p>
            <p className="text-4xl font-bold text-brand">{stats.responseRate}%</p>
            <p className="text-xs text-gray-400 mt-1">(Interview + Offer) / Total</p>
            <div className="mt-3 h-2 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-brand rounded-full transition-all"
                style={{ width: `${Math.min(stats.responseRate, 100)}%` }}
              />
            </div>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <p className="text-sm text-gray-500 mb-1">Offer Rate</p>
            <p className="text-4xl font-bold text-green-600">{stats.offerRate}%</p>
            <p className="text-xs text-gray-400 mt-1">Offers / Total Applications</p>
            <div className="mt-3 h-2 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-green-400 rounded-full transition-all"
                style={{ width: `${Math.min(stats.offerRate, 100)}%` }}
              />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-8">
          <h2 className="font-semibold text-gray-800 mb-5">Applications by Status</h2>
          <div className="space-y-3">
            {breakdown.map((item) => (
              <div key={item.key} className="flex items-center gap-3">
                <span className="text-sm text-gray-500 w-20 shrink-0">{item.label}</span>
                <div className="flex-1 h-7 bg-gray-100 rounded-lg overflow-hidden">
                  <div
                    className={`h-full rounded-lg flex items-center px-2 text-white text-xs font-semibold transition-all duration-500
                      ${BAR_COLOURS[item.key.toUpperCase()] || 'bg-gray-400'}`}
                    style={{ width: `${(item.value / maxVal) * 100}%`, minWidth: item.value > 0 ? '2rem' : '0' }}
                  >
                    {item.value > 0 ? item.value : ''}
                  </div>
                </div>
                <span className="text-sm font-semibold text-gray-600 w-6 text-right">{item.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="font-semibold text-gray-800 mb-4">Recent Activity</h2>
          {recent.length === 0 ? (
            <p className="text-sm text-gray-400">No recent activity.</p>
          ) : (
            <div className="space-y-2">
              {recent.map((job) => (
                <div key={job.id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                  <div>
                    <span className="font-medium text-sm text-gray-800">{job.company}</span>
                    <span className="text-gray-400 text-sm"> - {job.role}</span>
                  </div>
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full
                    ${job.status === 'APPLIED' ? 'bg-blue-100 text-blue-700' : ''}
                    ${job.status === 'INTERVIEW' ? 'bg-yellow-100 text-yellow-700' : ''}
                    ${job.status === 'OFFER' ? 'bg-green-100 text-green-700' : ''}
                    ${job.status === 'REJECTED' ? 'bg-red-100 text-red-700' : ''}
                    ${job.status === 'WITHDRAWN' ? 'bg-gray-100 text-gray-500' : ''}
                  `}>
                    {job.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
