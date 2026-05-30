import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Navbar from '../components/Navbar'
import api from '../api/axios'
import { getDemoJobById } from '../demo/demoData'

const STATUSES = ['APPLIED', 'INTERVIEW', 'OFFER', 'REJECTED', 'WITHDRAWN']
const LOCATIONS = ['Remote', 'Hybrid', 'On-site', 'Other']

const empty = {
  company: '',
  role: '',
  jobUrl: '',
  appliedDate: '',
  status: 'APPLIED',
  notes: '',
  salary: '',
  location: '',
  followUpDate: '',
}

export default function JobFormPage({ demoMode = false }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEdit = !!id
  const basePath = demoMode ? '/demo' : ''

  const [form, setForm] = useState(empty)
  const [loading, setLoading] = useState(false)
  const [fetching, setFetching] = useState(isEdit)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!isEdit) return
    if (demoMode) {
      const job = getDemoJobById(id)
      if (!job) {
        navigate(`${basePath}/dashboard`, { replace: true })
        return
      }
      setForm({
        company: job.company || '',
        role: job.role || '',
        jobUrl: job.jobUrl || '',
        appliedDate: job.appliedDate || '',
        status: job.status || 'APPLIED',
        notes: job.notes || '',
        salary: job.salary || '',
        location: job.location || '',
        followUpDate: job.followUpDate || '',
      })
      setFetching(false)
      return
    }

    api.get(`/jobs/${id}`)
      .then((response) => {
        const job = response.data
        setForm({
          company: job.company || '',
          role: job.role || '',
          jobUrl: job.jobUrl || '',
          appliedDate: job.appliedDate || '',
          status: job.status || 'APPLIED',
          notes: job.notes || '',
          salary: job.salary || '',
          location: job.location || '',
          followUpDate: job.followUpDate || '',
        })
      })
      .catch(() => navigate('/dashboard'))
      .finally(() => setFetching(false))
  }, [basePath, demoMode, id, isEdit, navigate])

  const set = (key) => (e) => setForm((current) => ({ ...current, [key]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    const body = Object.fromEntries(
      Object.entries(form).map(([key, value]) => [key, value === '' ? null : value])
    )

    try {
      if (demoMode) {
        navigate(`${basePath}/dashboard`)
        return
      }
      if (isEdit) {
        await api.put(`/jobs/${id}`, body)
      } else {
        await api.post('/jobs', body)
      }
      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to save. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (fetching) return (
    <div className="min-h-screen bg-gray-50">
      <Navbar demoMode={demoMode} />
      <div className="text-center py-20 text-gray-400">Loading...</div>
    </div>
  )

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar demoMode={demoMode} />
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">
            {isEdit ? 'Edit Application' : 'Add New Application'}
          </h1>
          <p className="text-sm text-gray-500 mt-0.5">
            {isEdit ? 'Update the details below' : 'Track a new job you applied to'}
          </p>
        </div>

        {demoMode && (
          <div className="bg-amber-50 text-amber-800 border border-amber-200 rounded-lg px-4 py-3 text-sm mb-5">
            Demo mode is using sample data. You can explore this page, but changes are not saved.
          </div>
        )}

        {error && (
          <div className="bg-red-50 text-red-700 border border-red-100 rounded-lg px-4 py-3 text-sm mb-5">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Company *</label>
              <input
                type="text"
                value={form.company}
                onChange={set('company')}
                required
                placeholder="e.g. Google"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Role *</label>
              <input
                type="text"
                value={form.role}
                onChange={set('role')}
                required
                placeholder="e.g. Software Engineer"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Job Posting URL</label>
            <input
              type="url"
              value={form.jobUrl}
              onChange={set('jobUrl')}
              placeholder="https://..."
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Applied Date</label>
              <input
                type="date"
                value={form.appliedDate}
                onChange={set('appliedDate')}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <select
                value={form.status}
                onChange={set('status')}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand"
              >
                {STATUSES.map((value) => <option key={value} value={value}>{value}</option>)}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Salary / Package</label>
              <input
                type="text"
                value={form.salary}
                onChange={set('salary')}
                placeholder="e.g. INR 8 LPA or $80k"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
              <select
                value={form.location}
                onChange={set('location')}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand"
              >
                <option value="">Select...</option>
                {LOCATIONS.map((value) => <option key={value} value={value}>{value}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Follow-up Reminder Date
              <span className="text-gray-400 font-normal ml-1">(you'll get an email on this day)</span>
            </label>
            <input
              type="date"
              value={form.followUpDate}
              onChange={set('followUpDate')}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
            <textarea
              value={form.notes}
              onChange={set('notes')}
              rows={4}
              placeholder="Recruiter name, interview rounds, key requirements..."
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand resize-none"
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => navigate(`${basePath}/dashboard`)}
              className="px-5 py-2 text-sm text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2 text-sm font-medium text-white bg-brand rounded-lg hover:bg-brand-dark transition-colors disabled:opacity-60"
            >
              {loading ? 'Saving...' : isEdit ? 'Update Application' : 'Add Application'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
