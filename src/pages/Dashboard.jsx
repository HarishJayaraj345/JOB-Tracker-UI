import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import JobCard from '../components/JobCard'
import api from '../api/axios'
import { demoJobs } from '../demo/demoData'

const STATUSES = ['', 'APPLIED', 'INTERVIEW', 'OFFER', 'REJECTED', 'WITHDRAWN']

export default function Dashboard({ demoMode = false }) {
  const [jobs, setJobs] = useState(() => (demoMode ? demoJobs : []))
  const [loading, setLoading] = useState(!demoMode)
  const [keyword, setKeyword] = useState('')
  const [status, setStatus] = useState('')
  const basePath = demoMode ? '/demo' : ''

  const fetchJobs = async () => {
    setLoading(true)
    try {
      const params = {}
      if (keyword.trim()) params.keyword = keyword.trim()
      if (status) params.status = status
      const res = await api.get('/jobs', { params })
      setJobs(res.data)
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (demoMode) return
    const delay = keyword.trim() ? 400 : 0
    const timer = setTimeout(() => fetchJobs(), delay)
    return () => clearTimeout(timer)
  }, [demoMode, keyword, status])

  const handleDelete = (id) => setJobs((current) => current.filter((job) => job.id !== id))
  const visibleJobs = demoMode
    ? jobs.filter((job) => {
        const matchesKeyword = keyword.trim()
          ? `${job.company} ${job.role}`.toLowerCase().includes(keyword.trim().toLowerCase())
          : true
        const matchesStatus = status ? job.status === status : true
        return matchesKeyword && matchesStatus
      })
    : jobs

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar demoMode={demoMode} />
      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">All Applications</h1>
            <p className="text-sm text-gray-500 mt-0.5">
              {visibleJobs.length} job{visibleJobs.length !== 1 ? 's' : ''} found
            </p>
          </div>
          <Link
            to={`${basePath}/jobs/new`}
            className="bg-brand text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-brand-dark transition-colors"
          >
            + Add Job
          </Link>
        </div>

        {demoMode && (
          <div className="mb-6 bg-amber-50 border border-amber-200 text-amber-800 rounded-xl px-4 py-3 text-sm">
            Public demo mode is enabled. Visitors can open every page without signing in, and sample data is used for showcase only.
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <input
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="Search company or role..."
            className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand"
          />
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-brand sm:w-44"
          >
            {STATUSES.map((value) => (
              <option key={value} value={value}>
                {value || 'All Statuses'}
              </option>
            ))}
          </select>
        </div>

        {loading ? (
          <div className="text-center py-16 text-gray-400">Loading...</div>
        ) : visibleJobs.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-sm font-medium uppercase tracking-[0.3em] text-gray-400 mb-3">Empty</div>
            <p className="text-gray-500">No applications yet.</p>
            <Link to={`${basePath}/jobs/new`} className="text-brand hover:underline text-sm mt-2 inline-block">
              Add your first one -&gt;
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {visibleJobs.map((job) => (
              <JobCard key={job.id} job={job} onDelete={handleDelete} demoMode={demoMode} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
