import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import './App.css'
import LandingPage from './pages/LandingPage'
import LoginPage from './pages/LoginPage'
import StudentDashboard from './pages/StudentDashboard'
import CompanyDashboard from './pages/CompanyDashboard'
import AdminDashboard from './pages/AdminDashboard'
import JobsPage from './pages/JobsPage'
import ProtectedRoute from './components/ProtectedRoute'
import { useAuth } from './context/AuthContext'

function App() {
  const { user, logout } = useAuth()

  return (
    <BrowserRouter>
      <div className="app-shell">
        <header className="topbar">
          <div className="brand-block">
            <div className="brand-mark">CC</div>
            <div>
              <h1>CareerConnect Pro</h1>
              <p>Modern hiring platform for students and companies</p>
            </div>
          </div>
          <nav className="topnav" aria-label="Primary navigation">
            <NavLink to="/">Home</NavLink>
            {!user ? <NavLink to="/login">Login</NavLink> : null}
            <NavLink to="/jobs">Jobs</NavLink>
            <NavLink to="/student">Student</NavLink>
            <NavLink to="/company">Company</NavLink>
            <NavLink to="/admin">Admin</NavLink>
            {user ? <button className="text-btn" onClick={logout}>Logout</button> : null}
          </nav>
        </header>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/jobs" element={<JobsPage />} />
            <Route
              path="/student"
              element={
                <ProtectedRoute allowedRoles={['student']}>
                  <StudentDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/company"
              element={
                <ProtectedRoute allowedRoles={['company']}>
                  <CompanyDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App
