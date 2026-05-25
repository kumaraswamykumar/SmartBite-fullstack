import React, { useState } from 'react'
import { Link, useHistory } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { FaUtensils, FaUser, FaStore, FaMotorcycle, FaUserShield, FaExclamationCircle } from 'react-icons/fa'
import '../Login/auth.css'

const Register = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('customer')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)
  const { register } = useAuth()
  const history = useHistory()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    // Basic Validations
    if (!name || !email || !password || !role) {
      setError('Please fill in all fields')
      return
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }

    setLoading(true)
    try {
      await register(name, email, password, role)
      setSuccess('Registration successful! Redirecting to login...')
      setTimeout(() => {
        history.push('/login')
      }, 2000)
    } catch (err) {
      setError(err.message || 'Registration failed. Email might already be taken.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card glass-panel">
        <div className="auth-header">
          <div className="auth-logo">
            <FaUtensils />
            <div>
              Smart<span>Bite</span>
            </div>
          </div>
          <p className="auth-subtitle">Create an account on SmartBite</p>
        </div>

        {error && (
          <div className="error-alert">
            <FaExclamationCircle />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="error-alert" style={{ backgroundColor: 'rgba(34, 197, 94, 0.15)', borderColor: 'rgba(34, 197, 94, 0.25)', color: '#4ade80' }}>
            <span>{success}</span>
          </div>
        )}

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">FULL NAME</label>
            <input
              type="text"
              id="name"
              className="form-control"
              placeholder="e.g., Jane Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">EMAIL ADDRESS</label>
            <input
              type="email"
              id="email"
              className="form-control"
              placeholder="e.g., jane@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">PASSWORD (MIN 6 CHARACTERS)</label>
            <input
              type="password"
              id="password"
              className="form-control"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>YOUR ROLE</label>
            <div className="role-selector-grid">
              <div
                className={`role-option ${role === 'customer' ? 'selected' : ''}`}
                onClick={() => setRole('customer')}
              >
                <FaUser />
                Customer
              </div>
              <div
                className={`role-option ${role === 'owner' ? 'selected' : ''}`}
                onClick={() => setRole('owner')}
              >
                <FaStore />
                Restaurant Owner
              </div>
              <div
                className={`role-option ${role === 'delivery' ? 'selected' : ''}`}
                onClick={() => setRole('delivery')}
              >
                <FaMotorcycle />
                Delivery Partner
              </div>
              <div
                className={`role-option ${role === 'admin' ? 'selected' : ''}`}
                onClick={() => setRole('admin')}
              >
                <FaUserShield />
                Platform Admin
              </div>
            </div>
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '12px' }} disabled={loading}>
            {loading ? 'Registering...' : 'Register'}
          </button>
        </form>

        <div className="auth-footer">
          Already have an account? <Link to="/login">Login here</Link>
        </div>
      </div>
    </div>
  )
}

export default Register
