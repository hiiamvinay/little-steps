import './LandingPage.css'
import { Link } from 'react-router-dom'

const careNeeds = [
  {
    title: 'Shift-Based Jobs',
    description:
      'Nurses, factory teams, hospitality staff, and emergency workers need childcare beyond regular hours.',
  },
  {
    title: 'Working Parents',
    description:
      'Dual-income homes often struggle with sudden overtime, travel, and schedule overlap.',
  },
  {
    title: 'Single-Parent Households',
    description:
      'Reliable backup care is critical when one parent manages work, commute, and parenting alone.',
  },
  {
    title: 'Nuclear Families',
    description:
      'Without nearby support systems, families need trusted professional care they can book quickly.',
  },
]

const trustPillars = [
  {
    title: 'Verified Centers And Caregivers',
    description:
      'Identity checks, profile verification, and visible trust markers so parents can book with confidence.',
  },
  {
    title: 'Real-Time Availability',
    description:
      'Parents see open slots, timings, and service type before reaching out. No blind calls, no guesswork.',
  },
  {
    title: 'Flexible Childcare Plans',
    description:
      'Book hourly babysitting, daily daycare, or recurring crèche plans that match each family routine.',
  },
]

const journeySteps = [
  {
    step: '01',
    title: 'Search Nearby Childcare',
    description:
      'Filter by location, age group, time window, and service type including daycare, crèche, or babysitting.',
  },
  {
    step: '02',
    title: 'Compare And Validate',
    description:
      'Review verification status, facilities, caregiver profiles, and transparent availability in one place.',
  },
  {
    step: '03',
    title: 'Book The Right Plan',
    description:
      'Choose the plan that fits your schedule and secure reliable care with clear pricing and support.',
  },
]

const planHighlights = [
  {
    name: 'Hourly',
    summary: 'Perfect for meetings, errands, and short-notice care needs.',
  },
  {
    name: 'Daily',
    summary: 'Reliable full-day coverage for regular work schedules and shifts.',
  },
  {
    name: 'Monthly',
    summary: 'Predictable recurring plans for long-term childcare confidence.',
  },
]

function LandingPage() {
  const year = new Date().getFullYear()

  return (
    <div className="landing-shell">
      <header className="hero-wrap" id="home">
        <nav className="landing-nav container">
          <a className="brand" href="#home" aria-label="Little Steps home">
            <span className="brand-mark" aria-hidden="true">
              LS
            </span>
            <span className="brand-copy">
              <strong>Little Steps</strong>
              <small>24x7 Childcare Platform</small>
            </span>
          </a>

          <div className="nav-links" aria-label="Primary">
            <a href="#why-now">Why now</a>
            <a href="#how-it-works">How it works</a>
            <a href="#plans">Plans</a>
          </div>

          <div className="nav-actions">
            <Link className="nav-link-auth" to="/login">Sign In</Link>
            <Link className="button button-ghost" to="/signup">Sign Up</Link>
          </div>
        </nav>

        <div className="hero container">
          <div className="hero-copy">
            <p className="eyebrow reveal">Built For Modern Family Schedules</p>
            <h1 className="reveal">Childcare that works around your life, day and night.</h1>
            <p className="hero-text reveal">
              With increasing numbers of working parents, shift-based jobs, single-parent households, and nuclear
              families, Little Steps connects families with verified childcare centers and caregivers offering 24x7
              daycare, crèche, and babysitting services.
            </p>

            <div className="hero-actions reveal">
              <a className="button button-primary" href="#join">
                Check Availability
              </a>
              <a className="button button-ghost" href="#how-it-works">
                Explore Platform
              </a>
            </div>

            <ul className="hero-points reveal">
              <li>Transparent real-time spot availability</li>
              <li>Verified providers with clear trust signals</li>
              <li>Flexible booking plans for every schedule</li>
            </ul>
          </div>

          <aside className="hero-card reveal" aria-label="Sample availability panel">
            <p className="card-label">Live Booking Snapshot</p>
            <h2>Tonight, 10:00 PM to 6:00 AM</h2>

            <div className="availability-list">
              <div className="availability-item">
                <div>
                  <h3>Little Sprouts Crèche</h3>
                  <p>Verified center • 1.4 km away</p>
                </div>
                <span className="status open">3 spots</span>
              </div>
              <div className="availability-item">
                <div>
                  <h3>Moonlight Daycare</h3>
                  <p>Extended hours • CCTV enabled</p>
                </div>
                <span className="status open">Open</span>
              </div>
              <div className="availability-item">
                <div>
                  <h3>Priya N.</h3>
                  <p>Verified babysitter • Infant care</p>
                </div>
                <span className="status busy">Booked</span>
              </div>
            </div>
          </aside>
        </div>
      </header>

      <main>
        <section className="section container" id="why-now">
          <div className="section-head reveal">
            <p className="section-kicker">The Need</p>
            <h2>Families need dependable childcare beyond 9 to 5.</h2>
          </div>

          <div className="need-grid">
            {careNeeds.map((need, index) => (
              <article key={need.title} className="info-card reveal" style={{ '--delay': `${index * 80}ms` }}>
                <h3>{need.title}</h3>
                <p>{need.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section section-alt" id="how-it-works">
          <div className="container">
            <div className="section-head reveal">
              <p className="section-kicker">The Solution</p>
              <h2>One centralized platform for trusted 24x7 childcare.</h2>
            </div>

            <div className="pillar-grid">
              {trustPillars.map((pillar, index) => (
                <article key={pillar.title} className="pillar-card reveal" style={{ '--delay': `${index * 90}ms` }}>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                </article>
              ))}
            </div>

            <div className="journey-grid">
              {journeySteps.map((step, index) => (
                <article key={step.step} className="journey-card reveal" style={{ '--delay': `${index * 100}ms` }}>
                  <span>{step.step}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section container" id="plans">
          <div className="section-head reveal">
            <p className="section-kicker">Flexible Plans</p>
            <h2>Choose care by the hour, day, or month.</h2>
          </div>

          <div className="plan-grid">
            {planHighlights.map((plan, index) => (
              <article key={plan.name} className="plan-card reveal" style={{ '--delay': `${index * 90}ms` }}>
                <h3>{plan.name}</h3>
                <p>{plan.summary}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section join-section" id="join">
          <div className="container join-inner reveal">
            <div>
              <p className="section-kicker">Little Steps Promise</p>
              <h2>Safe, reliable, and flexible childcare when families need it most.</h2>
            </div>
            <a className="button button-primary" href="#home">
              Start Finding Care
            </a>
          </div>
        </section>
      </main>

      <footer className="landing-footer">
        <div className="container footer-inner">
          <p>© {year} Little Steps</p>
          <div className="footer-links">
            <a href="#why-now">Why now</a>
            <a href="#how-it-works">How it works</a>
            <a href="#plans">Plans</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage
