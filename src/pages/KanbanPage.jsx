import { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import JobCard from '../components/JobCard'
import api from '../api/axios'
import { demoJobs } from '../demo/demoData'

const COLUMNS = [
  { status: 'APPLIED',   label: 'Applied',   colour: 'border-blue-400',   bg: 'bg-blue-50' },
  { status: 'INTERVIEW', label: 'Interview',  colour: 'border-yellow-400', bg: 'bg-yellow-50' },
  { status: 'OFFER',     label: 'Offer',      colour: 'border-green-400',  bg: 'bg-green-50' },
  { status: 'REJECTED',  label: 'Rejected',   colour: 'border-red-400',    bg: 'bg-red-50' },
  { status: 'WITHDRAWN', label: 'Withdrawn',  colour: 'border-gray-400',   bg: 'bg-gray-50' },
]

export default function KanbanPage({ demoMode = false }) {
  const [jobs, setJobs] = useState(() => (demoMode ? demoJobs : []))
  const [loading, setLoading] = useState(!demoMode)
  const [draggingOver, setDraggingOver] = useState(null)

  useEffect(() => {
    if (demoMode) return
    api.get('/jobs').then(r => setJobs(r.data)).finally(() => setLoading(false))
  }, [demoMode])

  const jobsByStatus = (status) => jobs.filter(j => j.status === status)

  const handleDrop = async (e, targetStatus) => {
    e.preventDefault()
    setDraggingOver(null)
    const jobId = parseInt(e.dataTransfer.getData('jobId'))
    const job = jobs.find(j => j.id === jobId)
    if (!job || job.status === targetStatus) return

    // Optimistic update
    setJobs(prev => prev.map(j => j.id === jobId ? { ...j, status: targetStatus } : j))

    try {
      if (!demoMode) {
        await api.patch(`/jobs/${jobId}/status`, { status: targetStatus })
      }
    } catch {
      // Revert on failure
      setJobs(prev => prev.map(j => j.id === jobId ? { ...j, status: job.status } : j))
    }
  }

  const handleDelete = (id) => setJobs(j => j.filter(x => x.id !== id))

  if (loading) return (
    <div className="min-h-screen bg-gray-50">
      <Navbar demoMode={demoMode} />
      <div className="text-center py-20 text-gray-400">Loading...</div>
    </div>
  )

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar demoMode={demoMode} />
      <div className="max-w-[1400px] mx-auto px-4 py-6">

        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Kanban Board</h1>
          <p className="text-sm text-gray-500 mt-0.5">Drag cards to update status</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {COLUMNS.map(col => (
            <div
              key={col.status}
              className={`rounded-xl border-t-4 ${col.colour} ${col.bg} p-3 min-h-[400px] transition-all
                ${draggingOver === col.status ? 'ring-2 ring-brand ring-offset-2' : ''}`}
              onDragOver={e => { e.preventDefault(); setDraggingOver(col.status) }}
              onDragLeave={() => setDraggingOver(null)}
              onDrop={e => handleDrop(e, col.status)}
            >
              {/* Column header */}
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold text-gray-700">{col.label}</span>
                <span className="text-xs bg-white border border-gray-200 text-gray-500 rounded-full px-2 py-0.5">
                  {jobsByStatus(col.status).length}
                </span>
              </div>

              {/* Cards */}
              <div className="space-y-2">
                {jobsByStatus(col.status).map(job => (
                  <JobCard
                    key={job.id}
                    job={job}
                    onDelete={handleDelete}
                    draggable={true}
                    demoMode={demoMode}
                  />
                ))}
                {jobsByStatus(col.status).length === 0 && (
                  <div className="text-xs text-gray-400 text-center py-8 border-2 border-dashed border-gray-200 rounded-lg">
                    Drop here
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
