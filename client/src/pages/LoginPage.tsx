import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

type Role = 'student' | 'company' | 'admin'

function LoginPage() {
  const [email, setEmail] = useState('student@example.com')
  const [password, setPassword] = useState('1234')
  const [role, setRole] = useState<Role>('student')
  const [message, setMessage] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    setMessage('')

    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, role })
      })

      const data = await response.json()

      if (!response.ok) {
        setMessage(data.message || 'Login failed')
        return
      }

      login(email, password, role)
      setMessage(`Signed in as ${data.user.name}`)
      if (role === 'student') navigate('/student')
      if (role === 'company') navigate('/company')
      if (role === 'admin') navigate('/admin')
    } catch (error) {
      setMessage('Unable to reach the API server')
    }
  }

  return (
    <section className="auth-section">
      <div className="auth-card">
        <p className="eyebrow">Authentication</p>
        <h2>Access your portal</h2>
        <p className="hero-copy">Use the demo accounts to experience role-based access for students, companies, and admins.</p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label>
            Role
            <select value={role} onChange={(event) => setRole(event.target.value as Role)}>
              <option value="student">Student</option>
              <option value="company">Company</option>
              <option value="admin">Admin</option>
            </select>
          </label>
          <label>
            Email
            <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="name@example.com" />
          </label>
          <label>
            Password
            <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Enter password" />
          </label>
          <button type="submit" className="primary-btn">Continue</button>
        </form>

        {message ? <p className="status-message">{message}</p> : null}
      </div>
    </section>
  )
}

export default LoginPage
