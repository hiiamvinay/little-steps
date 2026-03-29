import './Dashboard.css'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { apiBaseUrl } from '../config/api'

const ageGroupOptions = ['All age groups', 'Infant', 'Toddler', 'Preschool']
const timingOptions = ['All timings', 'Day', 'Night', 'Emergency']
const availabilityOptions = ['All availability', '24×7 available', 'Available today', 'Available on request', 'Night support available']
const planOptions = ['All plans', 'Hourly', 'Daily', 'Monthly', 'Weekend', 'Overnight']

function Dashboard() {
  const navigate = useNavigate()
  const userEmail = localStorage.getItem('userEmail') || 'your account'
  const [caregiverEnabled, setCaregiverEnabled] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [ageGroupFilter, setAgeGroupFilter] = useState(ageGroupOptions[0])
  const [timingFilter, setTimingFilter] = useState(timingOptions[0])
  const [availabilityFilter, setAvailabilityFilter] = useState(availabilityOptions[0])
  const [planFilter, setPlanFilter] = useState(planOptions[0])
  const [customCaregiver, setCustomCaregiver] = useState(null)
  const [apiCaregivers, setApiCaregivers] = useState([])
  const [isLoadingCaregivers, setIsLoadingCaregivers] = useState(true)
  const [caregiverError, setCaregiverError] = useState('')

  useEffect(() => {
    setCaregiverEnabled(localStorage.getItem('littleStepsCaregiverMode') === 'enabled')
    const savedCaregiver = localStorage.getItem('littleStepsCaregiverProfile')
    setCustomCaregiver(savedCaregiver ? JSON.parse(savedCaregiver) : null)
  }, [])

  useEffect(() => {
    let isActive = true

    const fetchCaregivers = async () => {
      setIsLoadingCaregivers(true)
      setCaregiverError('')

      try {
        const response = await fetch(`${apiBaseUrl}/api/caregivers/list`)
        const data = await response.json().catch(() => [])

        if (!response.ok) {
          throw new Error(data.message || 'Unable to load caregivers right now.')
        }

        if (isActive) {
          setApiCaregivers(Array.isArray(data) ? data : [])
        }
      } catch (error) {
        console.error('Caregiver list error:', error)
        if (isActive) {
          setCaregiverError(error.message || 'Unable to load caregivers right now.')
          setApiCaregivers([])
        }
      } finally {
        if (isActive) {
          setIsLoadingCaregivers(false)
        }
      }
    }

    fetchCaregivers()

    return () => {
      isActive = false
    }
  }, [apiBaseUrl])

  const handleBecomeCaregiver = () => {
    navigate('/caregiver-profile')
  }

  const resetFilters = () => {
    setSearchTerm('')
    setAgeGroupFilter(ageGroupOptions[0])
    setTimingFilter(timingOptions[0])
    setAvailabilityFilter(availabilityOptions[0])
    setPlanFilter(planOptions[0])
  }

  const normalizedCustomCaregiver = customCaregiver
    ? {
        id: customCaregiver.id || 0,
        ...customCaregiver,
      }
    : null

  const caregiverRecords = normalizedCustomCaregiver
    ? [normalizedCustomCaregiver, ...apiCaregivers]
    : apiCaregivers

  const filteredCaregivers = caregiverRecords.filter((caregiver) => {
    const query = searchTerm.trim().toLowerCase()
    const matchesSearch =
      !query ||
      [caregiver.name, caregiver.specialty, caregiver.location, caregiver.ageGroup, caregiver.timing, caregiver.plan].some(
        (value) => value.toLowerCase().includes(query),
      )
    const matchesAgeGroup =
      ageGroupFilter === ageGroupOptions[0] || caregiver.ageGroup.toLowerCase().includes(ageGroupFilter.toLowerCase())
    const matchesTiming =
      timingFilter === timingOptions[0] || caregiver.timing.toLowerCase().includes(timingFilter.toLowerCase())
    const matchesAvailability =
      availabilityFilter === availabilityOptions[0] || caregiver.availability === availabilityFilter
    const matchesPlan =
      planFilter === planOptions[0] || caregiver.plan.toLowerCase().includes(planFilter.toLowerCase())

    return matchesSearch && matchesAgeGroup && matchesTiming && matchesAvailability && matchesPlan
  })

  return (
    <div className="dashboard-shell">
      <div className="dashboard-backdrop dashboard-backdrop-one" aria-hidden="true"></div>
      <div className="dashboard-backdrop dashboard-backdrop-two" aria-hidden="true"></div>

      <main className="dashboard-container">
        <section className="dashboard-hero">
          <p className="dashboard-kicker">Dashboard</p>
          <h1>Welcome to Little Steps</h1>
          <p className="dashboard-subtitle">
            Signed in as <strong>{userEmail}</strong>. You can turn your account into a caregiver profile or search
            for a caregiver for your family from one place.
          </p>
        </section>

        <section className="dashboard-feature-top" aria-label="Primary dashboard feature">
          <article className="dashboard-card dashboard-card-secondary dashboard-card-top">
            <p className="dashboard-card-audience">Feature 1</p>
            <h2>Become caregiver</h2>
            <p>
              You are already registered as a user, so there is no need to register again. Activate caregiver mode on
              this account and start receiving family requests.
            </p>

            <button
              type="button"
              className="dashboard-button dashboard-button-secondary"
              onClick={handleBecomeCaregiver}
            >
              {caregiverEnabled ? 'Edit caregiver profile' : 'Create caregiver profile'}
            </button>

            <div className={`dashboard-status ${caregiverEnabled ? 'is-active' : ''}`}>
              {caregiverEnabled
                ? 'Your caregiver profile is active on this account.'
                : 'Caregiver mode is currently inactive. Fill your caregiver details to activate it.'}
            </div>
          </article>
        </section>

        <section className="dashboard-grid" aria-label="Dashboard features">
          <article className="dashboard-card dashboard-card-primary">
            <p className="dashboard-card-audience">Feature 2</p>
            <h2>Find caregiver</h2>
            <p>Search nearby caregivers by name, specialty, or location and quickly see who is available.</p>

            <label className="dashboard-search" htmlFor="caregiver-search">
              <span>Search caregivers</span>
              <input
                id="caregiver-search"
                type="text"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search by name, care type, or area"
              />
            </label>

            <div className="dashboard-filters" aria-label="Caregiver filters">
              <label className="dashboard-filter">
                <span>Age group</span>
                <select value={ageGroupFilter} onChange={(event) => setAgeGroupFilter(event.target.value)}>
                  {ageGroupOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>

              <label className="dashboard-filter">
                <span>Timings</span>
                <select value={timingFilter} onChange={(event) => setTimingFilter(event.target.value)}>
                  {timingOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>

              <label className="dashboard-filter">
                <span>Availability</span>
                <select value={availabilityFilter} onChange={(event) => setAvailabilityFilter(event.target.value)}>
                  {availabilityOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>

              <label className="dashboard-filter">
                <span>Plans</span>
                <select value={planFilter} onChange={(event) => setPlanFilter(event.target.value)}>
                  {planOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <button type="button" className="dashboard-reset" onClick={resetFilters}>
              Clear filters
            </button>

            <div className="dashboard-results" aria-live="polite">
              {isLoadingCaregivers ? (
                <p className="dashboard-empty">Loading caregivers...</p>
              ) : caregiverError ? (
                <p className="dashboard-empty">{caregiverError}</p>
              ) : filteredCaregivers.length > 0 ? (
                filteredCaregivers.map((caregiver) => (
                  <article key={caregiver.id || caregiver.name} className="dashboard-result-card">
                    <div className="dashboard-result-main">
                      <h3>{caregiver.name}</h3>
                      <p>
                        {caregiver.specialty} • {caregiver.location}
                      </p>
                      <div className="dashboard-meta-grid">
                        <span>Availability: {caregiver.availability}</span>
                        <span>Age group: {caregiver.ageGroup}</span>
                        <span>Timings: {caregiver.timing}</span>
                        <span>Pricing & plans: {caregiver.pricing} • {caregiver.plan}</span>
                      </div>
                    </div>
                    <div className="dashboard-result-actions">
                      <button
                        type="button"
                        className="dashboard-button dashboard-button-primary"
                        onClick={() => navigate(`/caregiver/${caregiver.id}`)}
                      >
                        View details
                      </button>
                    </div>
                  </article>
                ))
              ) : (
                <p className="dashboard-empty">No caregivers matched your search.</p>
              )}
            </div>
          </article>
        </section>
      </main>
    </div>
  )
}

export default Dashboard
