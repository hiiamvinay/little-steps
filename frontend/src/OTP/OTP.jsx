import './OTP.css'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { apiBaseUrl } from '../config/api'

function OTP() {
  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const navigate = useNavigate()
  const authFlow = localStorage.getItem('authFlow') || 'signup'
  const isPasswordResetFlow = authFlow === 'password-reset'

  const handleChange = (index, value) => {
    if (value.length > 1) return
    
    const newOtp = [...otp]
    newOtp[index] = value
    setOtp(newOtp)

    // Auto focus to next input
    if (value && index < 5) {
      document.getElementById(`otp-${index + 1}`).focus()
    }
  }

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      document.getElementById(`otp-${index - 1}`).focus()
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const otpCode = otp.join('')

    if (otpCode.length !== 6) {
      return
    }

    const email = isPasswordResetFlow
      ? localStorage.getItem('passwordResetEmail') || localStorage.getItem('userEmail') || ''
      : localStorage.getItem('userEmail') || ''

    if (!email) {
      alert(isPasswordResetFlow ? 'Email not found. Please try resetting your password again.' : 'Email not found. Please sign up again.')
      navigate(isPasswordResetFlow ? '/login' : '/signup')
      return
    }

    try {
      if (isPasswordResetFlow) {
        const response = await fetch(`${apiBaseUrl}/api/auth/forgot-password/verify`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email,
            otp: otpCode,
          }),
        })

        const data = await response.json().catch(() => ({}))

        if (!response.ok) {
          throw new Error(data.message || 'OTP verification failed')
        }

        localStorage.removeItem('passwordResetEmail')
        localStorage.removeItem('authFlow')
        alert('Password updated successfully. Please sign in with your new password.')
        navigate('/login')
        return
      }

      const response = await fetch(`${apiBaseUrl}/api/auth/otp`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          otp: otpCode,
        }),
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.message || 'OTP verification failed')
      }

      localStorage.removeItem('authFlow')
      navigate('/login')
    } catch (error) {
      console.error('OTP error:', error)
      alert(error.message || 'Unable to verify OTP right now.')
    }
  }

  const handleResendOtp = async () => {
    const email = isPasswordResetFlow
      ? localStorage.getItem('passwordResetEmail') || localStorage.getItem('userEmail') || ''
      : localStorage.getItem('userEmail') || ''

    if (!email) {
      alert(isPasswordResetFlow ? 'Email not found. Please start the reset flow again.' : 'Email not found. Please sign up again.')
      navigate(isPasswordResetFlow ? '/login' : '/signup')
      return
    }

    try {
      if (isPasswordResetFlow) {
        navigate('/login')
        alert('Please request a new OTP from the forgot password form.')
        return
      }

      alert('Please sign up again to receive a new OTP.')
      navigate('/signup')
    } catch (error) {
      console.error('Resend OTP error:', error)
      alert('Unable to resend OTP right now.')
    }
  }

  return (
    <div className="otp-wrapper">
      <div className="background-gradient">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      <div className="otp-container">
        <div className="form-wrapper">
          <div className="header-section">
            <div className="logo-circle">✓</div>
            <h1>{isPasswordResetFlow ? 'Verify Reset Code' : 'Verify Your Email'}</h1>
            <p className="subtitle">
              {isPasswordResetFlow
                ? 'Enter the 6-digit code to confirm your new password'
                : 'Enter the 6-digit code sent to your email'}
            </p>
          </div>

          <form className="otp-form" onSubmit={handleSubmit}>
            <div className="otp-inputs">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  id={`otp-${index}`}
                  type="text"
                  maxLength="1"
                  value={digit}
                  onChange={(e) => handleChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  placeholder="0"
                  className="otp-input"
                  inputMode="numeric"
                />
              ))}
            </div>

            <button type="submit" className="verify-button" disabled={otp.join('').length !== 6}>
              <span>Verify & Continue</span>
              <span className="button-icon">→</span>
            </button>
          </form>

          <div className="resend-section">
            <p>
              Didn't receive the code?{' '}
              <button type="button" className="resend-button" onClick={handleResendOtp}>
                Resend OTP
              </button>
            </p>
          </div>

          <div className="back-link">
            <Link to={isPasswordResetFlow ? '/login' : '/signup'}>
              {isPasswordResetFlow ? '← Back to Login' : '← Back to Sign Up'}
            </Link>
          </div>
        </div>

        <div className="decorative-side">
          <div className="floating-card card-1">
            <span className="card-emoji">📧</span>
            <p>Email Verified</p>
          </div>
          <div className="floating-card card-2">
            <span className="card-emoji">🔐</span>
            <p>Secure Process</p>
          </div>
          <div className="floating-card card-3">
            <span className="card-emoji">⚡</span>
            <p>Instant Access</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default OTP
