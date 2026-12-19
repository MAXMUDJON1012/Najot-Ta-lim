import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { loginAdmin } from '../api/blogifyApi'
import { ArrowLeftIcon, BrandLogo } from '../components/Icons'

export default function LoginPage() {
  const navigate = useNavigate()
  const [login, setLogin] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const data = await loginAdmin({ login: login.trim(), password })
      const token = data.token || data.accessToken
      if (!token) {
        setError('Server did not return an auth token.')
        return
      }
      localStorage.setItem('token', token)
      navigate('/admin')
    } catch (err) {
      setError(err.message || 'Login failed. Please check your credentials.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-split">
      <div className="login-left">
        <div className="login-box">
          <Link to="/" className="brand-link">
            <BrandLogo size={22} />
          </Link>

          <Link to="/" className="back-link login-back">
            <ArrowLeftIcon />
            <span>Back to Home</span>
          </Link>

          <div className="login-card">
            <h1>Welcome Back</h1>
            <p className="login-subtitle">
              Enter your credentials to access your account
            </p>

            {error && (
              <div className="form-alert-error" role="alert">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="login-form">
              <div className="field-group">
                <label htmlFor="login-username" className="field-label">
                  Login
                </label>
                <input
                  id="login-username"
                  type="text"
                  className="text-input"
                  placeholder="admin"
                  value={login}
                  onChange={(e) => setLogin(e.target.value)}
                  required
                />
              </div>

              <div className="field-group">
                <label htmlFor="login-password" className="field-label">
                  Password
                </label>
                <input
                  id="login-password"
                  type="password"
                  className="text-input"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <button
                type="submit"
                className="btn-primary login-submit"
                disabled={loading}
              >
                {loading ? 'Logging in...' : 'Login'}
              </button>
            </form>

            <p className="login-hint">
              Don&apos;t have an account? <Link to="/posts">Explore posts</Link>
            </p>
          </div>
        </div>
      </div>

      <div className="login-right">
        <div className="login-promo-card">
          <div className="promo-badge">🔒</div>
        </div>
        <h2>Start Your Journey</h2>
        <p>Join thousands of creators sharing their stories on Blogify</p>
      </div>
    </div>
  )
}
