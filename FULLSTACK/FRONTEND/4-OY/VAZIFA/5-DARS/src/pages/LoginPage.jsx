import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeftIcon, BrandLogo } from '../components/Icons'

export default function LoginPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    navigate('/admin')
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

            <form onSubmit={handleSubmit} className="login-form">
              <div className="field-group">
                <label htmlFor="login-email" className="field-label">
                  Email
                </label>
                <input
                  id="login-email"
                  type="email"
                  className="text-input"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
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

              <button type="submit" className="btn-primary login-submit">
                Login
              </button>
            </form>

            <p className="login-hint">
              Don&apos;t have an account? <Link to="/admin/create">Start writing</Link>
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
