import { Link, useLocation, useNavigate } from 'react-router-dom'
import './BookingSuccess.css'

function BookingSuccess() {
  const navigate = useNavigate()
  const { state } = useLocation()

  const caregiverName = state?.caregiverName || 'your caregiver'
  const plan = state?.plan || 'Selected plan'
  const pricing = state?.pricing || 'Pricing shared on booking'
  const paymentMethod = state?.paymentMethod || 'Cash on delivery'

  return (
    <main className="booking-success-shell">
      <section className="booking-success-card">
        <p className="booking-success-kicker">Booking successful</p>
        <h1>{caregiverName} has been booked successfully</h1>
        <p className="booking-success-copy">
          Your caregiver request has been recorded. You can review the booking details below.
        </p>

        <div className="booking-success-summary">
          <p>
            <strong>Plan:</strong> {plan}
          </p>
          <p>
            <strong>Pricing:</strong> {pricing}
          </p>
          <p>
            <strong>Payment method:</strong> {paymentMethod}
          </p>
        </div>

        <div className="booking-success-actions">
          <button type="button" className="booking-success-button booking-success-primary" onClick={() => navigate('/dashboard')}>
            Back to dashboard
          </button>
          <Link className="booking-success-button booking-success-secondary" to="/">
            Go to home
          </Link>
        </div>
      </section>
    </main>
  )
}

export default BookingSuccess
