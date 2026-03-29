import './Signup.css'
import { Link, useNavigate } from 'react-router-dom'
import { apiBaseUrl } from '../config/api'

function Signup() {
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()

    const formData = new FormData(e.currentTarget)
    const name = String(formData.get('name') || '').trim()
    const email = String(formData.get('email') || '').trim()
    const password = String(formData.get('password') || '')
    const confirmPassword = String(formData.get('confirmPassword') || '')
    
    localStorage.setItem('userEmail', email)
    localStorage.setItem('authFlow', 'signup')
    localStorage.removeItem('passwordResetEmail')

    if (!name || !email || !password) {
      alert('Please fill all required fields.')
      return
    }

    if (password !== confirmPassword) {
      alert('Password and confirm password must match.')
      return
    }

    const payload = { name, email, password }

  
    try {
      const response = await fetch(`${apiBaseUrl}/api/auth/signup`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.message || 'Signup request failed')
      }

      navigate('/otp')
    } catch (error) {
      console.error('Signup error:', error)
      alert(error.message || 'Unable to sign up right now.')
    }
  }

  return (
    <div className="signup-wrapper">
      <div className="background-gradient">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      <div className="signup-container">
        <div className="form-wrapper">
          <div className="header-section">
            <div className="logo-circle">LS</div>
            <h1>Join Little Steps</h1>
            <p className="subtitle">Create your account to get started</p>
          </div>

          <form className="signup-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <div className="input-wrapper">
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  placeholder="Your full name"
                  required 
                />
                <span className="input-icon">👤</span>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <div className="input-wrapper">
                <input 
                  type="email" 
                  id="email" 
                  name="email" 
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
                  placeholder="Create a strong password"
                  required 
                />
                <span className="input-icon">🔒</span>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <div className="input-wrapper">
                <input 
                  type="password" 
                  id="confirmPassword" 
                  name="confirmPassword" 
                  placeholder="Confirm your password"
                  required 
                />
                <span className="input-icon">✓</span>
              </div>
            </div>

            <div className="form-options">
              <label className="terms-check">
                <input type="checkbox" name="terms" required />
                <span>I agree to the Terms & Conditions</span>
              </label>
            </div>

            <button type="submit" className="signup-button">
              <span>Verify OTP </span>
              <span className="button-icon">→</span>
            </button>
          </form>

          <div className="login-link">
            Already have an account? <Link to="/login">Sign in here</Link>
          </div>
        </div>

        <div className="decorative-side">
          <div className="floating-card card-1">
            <span className="card-emoji">🔐</span>
            <p>Secure</p>
          </div>
          <div className="floating-card card-2">
            <span className="card-emoji">⚡</span>
            <p>Fast Setup</p>
          </div>
          <div className="floating-card card-3">
            <span className="card-emoji">🌟</span>
            <p>Easy to Use</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Signup
