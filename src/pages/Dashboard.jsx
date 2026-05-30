import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import JobCard from '../components/JobCard'
import api from '../api/axios'

const STATUSES = ['', 'APPLIED', 'INTERVIEW', 'OFFER', 'REJECTED', 'WITHDRAWN']

export default function Dashboard() {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [keyword, setKeyword] = useState('')
  const [status, setStatus] = useState('')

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
    const delay = keyword.trim() ? 400 : 0
    const timer = setTimeout(() => fetchJobs(), delay)
    return () => clearTimeout(timer)
  }, [keyword, status])

  const handleDelete = (id) => setJobs((current) => current.filter((job) => job.id !== id))

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">All Applications</h1>
            <p className="text-sm text-gray-500 mt-0.5">
              {jobs.length} job{jobs.length !== 1 ? 's' : ''} found
            </p>
          </div>
          <Link
            to="/jobs/new"
            className="bg-brand text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-brand-dark transition-colors"
          >
            + Add Job
          </Link>
        </div>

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
        ) : jobs.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-sm font-medium uppercase tracking-[0.3em] text-gray-400 mb-3">Empty</div>
            <p className="text-gray-500">No applications yet.</p>
            <Link to="/jobs/new" className="text-brand hover:underline text-sm mt-2 inline-block">
              Add your first one -&gt;
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {jobs.map((job) => (
              <JobCard key={job.id} job={job} onDelete={handleDelete} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
