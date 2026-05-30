import { useNavigate } from 'react-router-dom'
import StatusBadge from './StatusBadge'
import api from '../api/axios'

export default function JobCard({ job, onDelete, draggable = false, demoMode = false }) {
  const navigate = useNavigate()
  const basePath = demoMode ? '/demo' : ''

  const handleDelete = async (e) => {
    e.stopPropagation()
    if (!confirm(`Delete application for ${job.role} at ${job.company}?`)) return
    if (!demoMode) {
      await api.delete(`/jobs/${job.id}`)
    }
    onDelete?.(job.id)
  }

  const handleDragStart = (e) => {
    e.dataTransfer.setData('jobId', job.id)
  }

  return (
    <div
      className="bg-white border border-gray-200 rounded-xl p-4 hover:border-brand hover:shadow-sm transition-all cursor-pointer group job-card"
      draggable={draggable}
      onDragStart={draggable ? handleDragStart : undefined}
      onClick={() => navigate(`${basePath}/jobs/${job.id}/edit`)}
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="min-w-0">
          <p className="font-semibold text-gray-900 truncate">{job.company}</p>
          <p className="text-sm text-gray-500 truncate">{job.role}</p>
        </div>
        <StatusBadge status={job.status} />
      </div>

      <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-gray-400 mt-2">
        {job.location && <span>Location: {job.location}</span>}
        {job.salary && <span>Salary: {job.salary}</span>}
        {job.appliedDate && <span>Applied: {job.appliedDate}</span>}
      </div>

      {job.followUpDate && !job.followUpSent && (
        <p className="mt-2 text-xs text-amber-600 bg-amber-50 rounded px-2 py-0.5 inline-block">
          Reminder: {job.followUpDate}
        </p>
      )}

      <div className="mt-3 flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={(e) => { e.stopPropagation(); navigate(`${basePath}/jobs/${job.id}/edit`) }}
          className="text-xs text-gray-400 hover:text-brand px-2 py-1 rounded hover:bg-brand-light transition-colors"
        >
          Edit
        </button>
        <button
          onClick={handleDelete}
          className="text-xs text-gray-400 hover:text-red-600 px-2 py-1 rounded hover:bg-red-50 transition-colors"
        >
          Delete
        </button>
      </div>
    </div>
  )
}
