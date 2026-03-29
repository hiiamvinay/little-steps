import './CaregiverProfile.css'
import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { apiBaseUrl } from '../config/api'

const availabilityOptions = ['24×7 available', 'Available today', 'Available on request', 'Night support available']
const ageGroupOptions = ['Infant', 'Toddler', 'Preschool', 'Toddler / Preschool', 'Infant / Toddler']
const timingOptions = ['Day', 'Night', 'Emergency', 'Day / Emergency', 'Day / Night', 'Day / Night / Emergency']
const planOptions = ['Hourly and overnight plans', 'Daily and weekend plans', 'Monthly recurring plan', 'Daily and short-term weekly plans']

function CaregiverProfile() {
  const navigate = useNavigate()
  const defaultName = useMemo(() => {
    const email = localStorage.getItem('userEmail') || ''
    return email ? email.split('@')[0].replace(/[._-]+/g, ' ') : ''
  }, [])
  const [isSubmitting, setIsSubmitting] = useState(false)

  const [formData, setFormData] = useState({
    name: defaultName,
    specialty: '',
    location: '',
    availability: availabilityOptions[0],
    ageGroup: ageGroupOptions[0],
    timing: timingOptions[0],
    pricing: '',
    plan: planOptions[0],
  })

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((current) => ({
      ...current,
      [name]: value,
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const userEmail = (localStorage.getItem('userEmail') || '').trim()

    const payload = {
      name: formData.name.trim(),
      email: userEmail,
      specialty: formData.specialty.trim(),
      location: formData.location.trim(),
      availability: formData.availability,
      ageGroup: formData.ageGroup,
      timing: formData.timing,
      pricing: formData.pricing.trim(),
      plan: formData.plan,
    }

    if (Object.values(payload).some((value) => !value)) {
      alert('Please complete all caregiver details.')
      return
    }

    setIsSubmitting(true)

    try {
      let response = await fetch(`${apiBaseUrl}/api/caregivers/add`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })

      if (!response.ok && response.status === 404) {
        response = await fetch(`${apiBaseUrl}/api/caregivers/add`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(payload),
        })
      }

      const data = await response.json().catch(() => ({}))
      if (!response.ok) {
        throw new Error(data.message || data.error || 'Unable to save caregiver profile.')
      }

      localStorage.setItem('littleStepsCaregiverMode', 'enabled')
      localStorage.setItem('littleStepsCaregiverProfile', JSON.stringify(data))
      navigate('/dashboard')
    } catch (error) {
      console.error('Caregiver profile save error:', error)
      alert(error.message || 'Unable to save caregiver profile.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="caregiver-page">
      <div className="caregiver-glow caregiver-glow-one" aria-hidden="true"></div>
      <div className="caregiver-glow caregiver-glow-two" aria-hidden="true"></div>

      <main className="caregiver-container">
        <section className="caregiver-intro">
          <p className="caregiver-kicker">Caregiver Profile</p>
          <h1>Fill your caregiver details</h1>
          <p>
            Add the profile information families need to find and trust your childcare support. These fields match the
            caregiver cards shown in the dashboard.
          </p>
        </section>

        <form className="caregiver-form-card" onSubmit={handleSubmit}>
          <div className="caregiver-form-grid">
            <label className="caregiver-field">
              <span>Name</span>
              <input name="name" value={formData.name} onChange={handleChange} placeholder="Sneha Varma" />
            </label>

            <label className="caregiver-field">
              <span>Specialty</span>
              <input
                name="specialty"
                value={formData.specialty}
                onChange={handleChange}
                placeholder="School-readiness and supervised play"
              />
            </label>

            <label className="caregiver-field">
              <span>Location</span>
              <input name="location" value={formData.location} onChange={handleChange} placeholder="Jubilee Hills" />
            </label>

            <label className="caregiver-field">
              <span>Availability</span>
              <select name="availability" value={formData.availability} onChange={handleChange}>
                {availabilityOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>

            <label className="caregiver-field">
              <span>Age group</span>
              <select name="ageGroup" value={formData.ageGroup} onChange={handleChange}>
                {ageGroupOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>

            <label className="caregiver-field">
              <span>Timings</span>
              <select name="timing" value={formData.timing} onChange={handleChange}>
                {timingOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>

            <label className="caregiver-field">
              <span>Pricing</span>
              <input name="pricing" value={formData.pricing} onChange={handleChange} placeholder="Rs. 1,500/day" />
            </label>

            <label className="caregiver-field">
              <span>Plan</span>
              <select name="plan" value={formData.plan} onChange={handleChange}>
                {planOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="caregiver-actions">
            <Link className="caregiver-link" to="/dashboard">
              Back to dashboard
            </Link>
            <button type="submit" className="caregiver-submit">
              {isSubmitting ? 'Saving...' : 'Save caregiver profile'}
            </button>
          </div>
        </form>
      </main>
    </div>
  )
}

export default CaregiverProfile
