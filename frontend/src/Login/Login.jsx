import './Login.css'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { apiBaseUrl } from '../config/api'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isForgotPasswordMode, setIsForgotPasswordMode] = useState(false)
  const [resetEmail, setResetEmail] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmNewPassword, setConfirmNewPassword] = useState('')
  const [isResetLoading, setIsResetLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    const trimmedEmail = email.trim()

    if (!trimmedEmail || !password) {
      alert('Please enter email and password.')
      return
    }

    setIsLoading(true)
    try {
      const response = await fetch(`${apiBaseUrl}/api/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: trimmedEmail,
          password,
        }),
      })

      const data = await response.json().catch(() => ({}))
      if (!response.ok) {
        throw new Error(data.message || 'Login failed')
      }

      const token = data.token || data.accessToken
      if (!token) {
        throw new Error('Token missing in login response')
      }

      localStorage.setItem('token', token)
      localStorage.setItem('userEmail', trimmedEmail)
      localStorage.removeItem('passwordResetEmail')
      localStorage.removeItem('authFlow')
      navigate('/dashboard')
    } catch (error) {
      console.error('Login error:', error)
      alert(error.message || 'Unable to login right now.')
    } finally {
      setIsLoading(false)
    }
  }

  const toggleForgotPasswordMode = () => {
    setIsForgotPasswordMode((currentValue) => {
      const nextValue = !currentValue

      if (nextValue) {
        setResetEmail(email.trim())
      } else {
        setNewPassword('')
        setConfirmNewPassword('')
        localStorage.removeItem('passwordResetEmail')
        localStorage.removeItem('authFlow')
      }

      return nextValue
    })
  }

  const handleForgotPasswordSubmit = async (e) => {
    e.preventDefault()

    const trimmedResetEmail = resetEmail.trim()

    if (!trimmedResetEmail || !newPassword) {
      alert('Please enter your email and new password.')
      return
    }

    if (newPassword !== confirmNewPassword) {
      alert('New password and confirm password must match.')
      return
    }

    setIsResetLoading(true)

    try {
      const response = await fetch(`${apiBaseUrl}/api/auth/forgot-password`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: trimmedResetEmail,
          password: newPassword,
        }),
      })

      const data = await response.json().catch(() => ({}))

      if (!response.ok) {
        throw new Error(data.message || 'Unable to reset password right now.')
      }

      localStorage.setItem('userEmail', trimmedResetEmail)
      localStorage.setItem('passwordResetEmail', trimmedResetEmail)
      localStorage.setItem('authFlow', 'password-reset')
      navigate('/otp')
    } catch (error) {
      console.error('Forgot password error:', error)
      alert(error.message || 'Unable to reset password right now.')
    } finally {
      setIsResetLoading(false)
    }
  }

  return (
    <div className="login-wrapper">
      <div className="background-gradient">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      <div className="login-container">
        <div className="form-wrapper">
          <div className="header-section">
            <div className="logo-circle">{isForgotPasswordMode ? '🔐' : 'LS'}</div>
            <h1>{isForgotPasswordMode ? 'Reset Password' : 'Welcome Back'}</h1>
            <p className="subtitle">
              {isForgotPasswordMode
                ? 'Enter your email and the new password you want to set'
                : 'Sign in to your Little Steps account'}
            </p>
          </div>

          {isForgotPasswordMode ? (
            <form className="login-form" onSubmit={handleForgotPasswordSubmit}>
              <div className="form-group">
                <label htmlFor="resetEmail">Email Address</label>
                <div className="input-wrapper">
                  <input
                    type="email"
                    id="resetEmail"
                    name="resetEmail"
                    value={resetEmail}
                    onChange={(e) => setResetEmail(e.target.value)}
                    placeholder="you@example.com"
                    required
                  />
                  <span className="input-icon">✉️</span>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="newPassword">New Password</label>
                <div className="input-wrapper">
                  <input
                    type="password"
                    id="newPassword"
                    name="newPassword"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Enter your new password"
                    required
                  />
                  <span className="input-icon">🔒</span>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="confirmNewPassword">Confirm New Password</label>
                <div className="input-wrapper">
                  <input
                    type="password"
                    id="confirmNewPassword"
                    name="confirmNewPassword"
                    value={confirmNewPassword}
                    onChange={(e) => setConfirmNewPassword(e.target.value)}
                    placeholder="Re-enter your new password"
                    required
                  />
                  <span className="input-icon">🔐</span>
                </div>
              </div>

              <button type="submit" className="login-button" disabled={isResetLoading}>
                <span>{isResetLoading ? 'Sending OTP...' : 'Send Reset OTP'}</span>
                <span className="button-icon">→</span>
              </button>

              <button
                type="button"
                className="forgot-link forgot-link-button"
                onClick={toggleForgotPasswordMode}
              >
                Back to sign in
              </button>
            </form>
          ) : (
            <form className="login-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <div className="input-wrapper">
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    required
                  />
                  <span className="input-icon">✉️</span>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="password">Password</label>
                <div className="input-wrapper">
                  <input
                    type="password"
                    id="password"
                    name="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    required
                  />
                  <span className="input-icon">🔒</span>
                </div>
              </div>

              <div className="form-options">
                <label className="remember-me">
                  <input type="checkbox" name="remember" />
                  <span>Remember me</span>
                </label>
                <button
                  type="button"
                  className="forgot-link forgot-link-button"
                  onClick={toggleForgotPasswordMode}
                >
                  Forgot password?
                </button>
              </div>

              <button type="submit" className="login-button" disabled={isLoading}>
                <span>{isLoading ? 'Signing In...' : 'Sign In'}</span>
                <span className="button-icon">→</span>
              </button>
            </form>
          )}

          <div className="signup-link">
            Don't have an account? <Link to="/signup">Sign up here</Link>
          </div>
        </div>

        <div className="decorative-side">
          <div className="floating-card card-1">
            <span className="card-emoji">👶</span>
            <p>24/7 Care</p>
          </div>
          <div className="floating-card card-2">
            <span className="card-emoji">✅</span>
            <p>Verified</p>
          </div>
          <div className="floating-card card-3">
            <span className="card-emoji">💙</span>
            <p>Trusted</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
