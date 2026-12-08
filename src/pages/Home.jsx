import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  Truck,
  Ship,
  Warehouse,
  HardHat,
  ShieldCheck,
  MessageSquare,
  Clock,
  Briefcase,
  CheckCircle2,
  ChevronRight,
} from 'lucide-react'
import Seo from '../components/Seo.jsx'
import CtaBanner from '../components/CtaBanner.jsx'
import {
  company,
  contact,
  stats,
  services,
  commitments,
  emirates,
  industries,
} from '../data/company.js'
import { useScrollReveal } from '../hooks/useScrollReveal.js'
import './Home.css'

export default function Home() {
  useScrollReveal()

  return (
    <>
      <Seo
        title="Container Transportation & Logistics Across the UAE"
        description="RIFAD Transportation LLC provides reliable 20ft & 40ft container transportation across all seven UAE emirates. Port, yard, warehouse & project deliveries with an 8-truck fleet. Established 2023."
        path="/"
      />

      {/* ===== HERO ===== */}
      <section className="hero">
        <div className="hero-bg">
          <img
            src="/images/hero-truck.jpg"
            alt="Container cargo truck transporting a shipping container on a UAE highway"
            className="hero-img"
            fetchpriority="high"
          />
          <div className="hero-overlay" />
        </div>

        <div className="container hero-content">
          <div className="hero-text animate-fade-up">
            <span className="hero-eyebrow">
              <span className="hero-eyebrow-line" />
              {company.industry}
            </span>
            <h1>
              Reliable Container Transportation<br className="hero-br" /> Across the{' '}
              <span className="hero-accent">UAE</span>
            </h1>
            <p className="hero-sub">
              RIFAD Transportation LLC supports the movement of standard 20ft and 40ft
              shipping containers between ports, warehouses, container yards and project
              locations — with an 8-truck fleet covering all seven emirates.
            </p>
            <div className="hero-actions">
              <Link to="/contact" className="btn btn-gold btn-lg">
                Request a Quote <ArrowRight size={18} />
              </Link>
              <Link to="/contact" className="btn btn-outline-light btn-lg">
                Contact Us
              </Link>
            </div>
          </div>

          {/* Stats card */}
          <div className="hero-stats animate-fade-up delay-2">
            <div className="hero-stats-card">
              <div className="hero-stat">
                <div className="hero-stat-num">2023</div>
                <div className="hero-stat-label">Established</div>
              </div>
              <div className="hero-stat-divider" />
              <div className="hero-stat">
                <div className="hero-stat-num">08</div>
                <div className="hero-stat-label">Container<br />Cargo Trucks</div>
              </div>
              <div className="hero-stat-divider" />
              <div className="hero-stat">
                <div className="hero-stat-num">7</div>
                <div className="hero-stat-label">UAE Emirates<br />Coverage</div>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-scroll-cue" aria-hidden="true">
          <span></span>
        </div>
      </section>

      {/* ===== INTRO ===== */}
      <section className="section section-light">
        <div className="container intro-grid">
          <div className="intro-text reveal">
            <span className="eyebrow">Who we are</span>
            <h2>A UAE-based container transportation company built on reliability</h2>
            <div className="divider-gold" />
            <p>
              RIFAD TRANSPORTATION LLC is a United Arab Emirates-based transportation
              company established in 2023. The company focuses on container cargo
              transportation, supporting the movement of standard 20ft and 40ft shipping
              containers between ports, warehouses, container yards and project locations
              across the UAE.
            </p>
            <p>
              With an operating fleet of eight container cargo trucks, RIFAD is positioned
              to support commercial and logistics requirements through coordinated vehicle
              dispatch, practical transport planning and clear communication with customers.
            </p>
            <p>
              Our role is to help customers move containerized cargo between key points in
              their supply chain with a service approach built around reliability, safety
              and professional coordination.
            </p>
            <Link to="/about" className="btn btn-outline mt-24">
              Learn more about us <ArrowRight size={18} />
            </Link>
          </div>

          <div className="intro-image reveal delay-1">
            <div className="intro-image-frame">
              <img
                src="/images/about-truck.jpg"
                alt="Container cargo truck ready for dispatch at a logistics facility"
                loading="lazy"
              />
            </div>
            <div className="intro-image-badge">
              <Truck size={20} />
              <div>
                <div className="intro-badge-num">8 Trucks</div>
                <div className="intro-badge-label">Operating fleet</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== STATS BAND ===== */}
      <section className="section section-navy stats-band">
        <div className="container">
          <div className="stats-band-grid">
            {stats.map((s, i) => (
              <div key={i} className="stat reveal" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="stat-num">{s.value}{s.suffix}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FEATURED SERVICES ===== */}
      <section className="section">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Our services</span>
            <h2>Container transportation services built around your cargo</h2>
            <p>
              Service arrangements are planned according to container type, collection and
              delivery points, access conditions and the customer's required schedule.
            </p>
          </div>

          <div className="grid grid-3">
            {services.slice(0, 3).map((s, i) => (
              <Link
                to="/services"
                key={s.id}
                className="service-card reveal"
                style={{ transitionDelay: `${i * 0.08}s` }}
              >
                <div className="service-card-image">
                  <img src={s.image} alt={s.title} loading="lazy" />
                  <div className="service-card-overlay" />
                </div>
                <div className="service-card-body">
                  <h3>{s.title}</h3>
                  <p>{s.short}</p>
                  <span className="service-card-cta">
                    Learn more <ChevronRight size={16} />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-40">
            <Link to="/services" className="btn btn-primary btn-lg">
              View all services <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== WHY CHOOSE US ===== */}
      <section className="section section-light why-section">
        <div className="container">
          <div className="why-grid">
            <div className="why-text reveal">
              <span className="eyebrow">Our approach</span>
              <h2>Why choose RIFAD Transportation</h2>
              <div className="divider-gold" />
              <p>
                We aim to deliver a consistent and professional customer experience
                through practical planning and clear coordination at each stage of a
                transportation assignment.
              </p>

              <ul className="list-check list-check-navy why-list">
                <li>Practical trip planning and coordination before dispatch</li>
                <li>Attention to applicable UAE transport requirements</li>
                <li>Clear coordination with customers and destination contacts</li>
                <li>A customer-focused, professional service approach</li>
              </ul>

              <Link to="/why-choose-us" className="btn btn-primary mt-24">
                See our service standards <ArrowRight size={18} />
              </Link>
            </div>

            <div className="why-cards">
              {commitments.map((c, i) => {
                const icons = {
                  Clock: <Clock size={28} />,
                  ShieldCheck: <ShieldCheck size={28} />,
                  MessageSquare: <MessageSquare size={28} />,
                  Briefcase: <Briefcase size={28} />,
                }
                return (
                  <div
                    key={c.title}
                    className="why-card reveal"
                    style={{ transitionDelay: `${i * 0.08}s` }}
                  >
                    <div className="card-icon card-icon-gold">{icons[c.icon]}</div>
                    <div>
                      <h3>{c.title}</h3>
                      <p>{c.description}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ===== COVERAGE ===== */}
      <section className="section coverage-section">
        <div className="container coverage-grid">
          <div className="coverage-text reveal">
            <span className="eyebrow">Service coverage</span>
            <h2>Transportation across all seven UAE emirates</h2>
            <div className="divider-gold" />
            <p>
              RIFAD Transportation LLC serves customers across the United Arab Emirates.
              Transportation requirements can be coordinated for locations in all seven
              emirates.
            </p>
            <p className="text-muted" style={{ fontSize: 14 }}>
              Routes, delivery timings and service availability are confirmed individually
              according to the requested journey, vehicle availability, road conditions,
              site access and any applicable restrictions or permits.
            </p>
            <Link to="/fleet-and-coverage" className="btn btn-primary mt-24">
              Explore fleet & coverage <ArrowRight size={18} />
            </Link>
          </div>

          <div className="coverage-emirates reveal delay-1">
            <div className="emirates-grid">
              {emirates.map((e, i) => (
                <div className="emirate-chip" key={e.name} style={{ animationDelay: `${i * 0.05}s` }}>
                  <span className="emirate-short">{e.short}</span>
                  <span className="emirate-name">{e.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== INDUSTRIES ===== */}
      <section className="section section-light industries-section">
        <div className="container-narrow">
          <div className="section-head reveal">
            <span className="eyebrow">Industries we serve</span>
            <h2>Supporting commercial & logistics businesses across the UAE</h2>
          </div>
          <div className="industries-grid reveal delay-1">
            {industries.map((ind, i) => (
              <div className="industry-item" key={i}>
                <CheckCircle2 size={20} className="industry-check" />
                <span>{ind}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <CtaBanner />
    </>
  )
}
