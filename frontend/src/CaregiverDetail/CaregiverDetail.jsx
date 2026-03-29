import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import './CaregiverDetail.css'
import { apiBaseUrl } from '../config/api'

function CaregiverDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [caregiver, setCaregiver] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [showBookingSummary, setShowBookingSummary] = useState(false)

  useEffect(() => {
    let isActive = true

    const fetchCaregiver = async () => {
      setIsLoading(true)
      setError('')

      const numericId = Number(id)
      const savedCaregiver = localStorage.getItem('littleStepsCaregiverProfile')
      if (savedCaregiver) {
        const parsed = JSON.parse(savedCaregiver)
        if (parsed.id === numericId || String(parsed.id) === id) {
          if (isActive) {
            setCaregiver(parsed)
            setIsLoading(false)
          }
          return
        }
      }

      try {
        const response = await fetch(`${apiBaseUrl}/api/caregivers/${id}`)
        const data = await response.json().catch(() => ({}))

        if (!response.ok) {
          throw new Error(data.message || 'Unable to load caregiver details.')
        }

        if (isActive) {
          setCaregiver(data)
        }
      } catch (fetchError) {
        console.error('Caregiver detail error:', fetchError)
        if (isActive) {
          setCaregiver(null)
          setError(fetchError.message || 'Unable to load caregiver details.')
        }
      } finally {
        if (isActive) {
          setIsLoading(false)
        }
      }
    }

    fetchCaregiver()

    return () => {
      isActive = false
    }
  }, [apiBaseUrl, id])

  const goBack = () => {
    navigate('/dashboard')
  }

  const handleBookNow = () => {
    setShowBookingSummary(true)
  }

  const handleConfirmBooking = () => {
    navigate('/booking-success', {
      state: {
        caregiverName: caregiver.name,
        plan: caregiver.plan,
        pricing: caregiver.pricing,
        paymentMethod: 'Cash on delivery',
      },
    })
  }

  if (isLoading) {
    return (
      <div className="caregiver-detail-shell caregiver-detail-not-found">
        <h1>Loading caregiver</h1>
        <p>Please wait while we fetch the caregiver profile.</p>
        <button type="button" className="button" onClick={goBack}>
          Back to dashboard
        </button>
      </div>
    )
  }

  if (!caregiver) {
    return (
      <div className="caregiver-detail-shell caregiver-detail-not-found">
        <h1>Caregiver not found</h1>
        <p>{error || 'We could not find the caregiver profile you requested.'}</p>
        <button type="button" className="button" onClick={goBack}>
          Back to dashboard
        </button>
      </div>
    )
  }

  const initials = caregiver.name
    .split(' ')
    .map((word) => word[0])
    .join('')
    .toUpperCase()

  return (
    <div className="caregiver-detail-shell">
      <button type="button" className="button button-back" onClick={goBack}>
        &larr; Back to caregivers
      </button>

      <section className="caregiver-profile">
        <div className="caregiver-avatar">{initials}</div>
        <div className="caregiver-headline">
          <h1>{caregiver.name}</h1>
          <p className="caregiver-specialty">{caregiver.specialty}</p>
          <p className="caregiver-meta">
            <span>{caregiver.location}</span>
            <span>•</span>
            <span>{caregiver.availability}</span>
          </p>
          <p className="caregiver-rating">⭐⭐⭐⭐☆ 4.8 (42 reviews)</p>
        </div>
      </section>

      <section className="caregiver-detail-grid">
        <article>
          <h3>Key details</h3>
          <p>
            <strong>Age group:</strong> {caregiver.ageGroup}
          </p>
          <p>
            <strong>Timings:</strong> {caregiver.timing}
          </p>
          <p>
            <strong>Pricing:</strong> {caregiver.pricing}
          </p>
          <p>
            <strong>Plan:</strong> {caregiver.plan}
          </p>
        </article>

        <article>
          <h3>About {caregiver.name.split(' ')[0]}</h3>
          <p>
            {caregiver.name} is an experienced caregiver specialising in {caregiver.specialty.toLowerCase()}. She supports
            families with nurturing, learning routines, and emergency care planning. Her profile is ideal for parents looking
            for reliable, compassionate care with flexible scheduling.
          </p>
        </article>
      </section>

      <button type="button" className="button button-primary button-book" onClick={handleBookNow}>
        Book Now
      </button>

      {showBookingSummary ? (
        <section className="caregiver-booking-summary" aria-live="polite">
          <h2>Booking summary</h2>
          <p>
            <strong>Caregiver plan:</strong> {caregiver.plan}
          </p>
          <p>
            <strong>Pricing:</strong> {caregiver.pricing}
          </p>
          <p>
            <strong>Payment method:</strong> Cash on delivery
          </p>
          <button type="button" className="button button-primary" onClick={handleConfirmBooking}>
            Confirm booking
          </button>
        </section>
      ) : null}
    </div>
  )
}

export default CaregiverDetail
