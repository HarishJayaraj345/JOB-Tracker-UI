import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import LoginPage    from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import Dashboard    from './pages/Dashboard'
import KanbanPage   from './pages/KanbanPage'
import StatsPage    from './pages/StatsPage'
import JobFormPage  from './pages/JobFormPage'

function PrivateRoute({ children }) {
  const { user } = useAuth()
  return user ? children : <Navigate to="/login" replace />
}

function PublicRoute({ children }) {
  const { user } = useAuth()
  return !user ? children : <Navigate to="/dashboard" replace />
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/demo/dashboard" replace />} />
          <Route path="/demo" element={<Navigate to="/demo/dashboard" replace />} />
          <Route path="/demo/dashboard" element={<Dashboard demoMode />} />
          <Route path="/demo/kanban" element={<KanbanPage demoMode />} />
          <Route path="/demo/stats" element={<StatsPage demoMode />} />
          <Route path="/demo/jobs/new" element={<JobFormPage demoMode />} />
          <Route path="/demo/jobs/:id/edit" element={<JobFormPage demoMode />} />
          <Route path="/login"    element={<PublicRoute><LoginPage /></PublicRoute>} />
          <Route path="/register" element={<PublicRoute><RegisterPage /></PublicRoute>} />
          <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
          <Route path="/kanban"    element={<PrivateRoute><KanbanPage /></PrivateRoute>} />
          <Route path="/stats"     element={<PrivateRoute><StatsPage /></PrivateRoute>} />
          <Route path="/jobs/new"  element={<PrivateRoute><JobFormPage /></PrivateRoute>} />
          <Route path="/jobs/:id/edit" element={<PrivateRoute><JobFormPage /></PrivateRoute>} />
          <Route path="*" element={<Navigate to="/demo/dashboard" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
