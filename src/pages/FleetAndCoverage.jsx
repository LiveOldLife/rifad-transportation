import { Link } from 'react-router-dom'
import { ArrowRight, Truck, MapPin, Ship, Warehouse, HardHat, Navigation, CheckCircle2 } from 'lucide-react'
import Seo from '../components/Seo.jsx'
import CtaBanner from '../components/CtaBanner.jsx'
import { company, emirates, fleetCapability, industries } from '../data/company.js'
import { useScrollReveal } from '../hooks/useScrollReveal.js'
import './FleetAndCoverage.css'

export default function FleetAndCoverage() {
  useScrollReveal()

  return (
    <>
      <Seo
        title="Fleet & UAE Coverage"
        description="RIFAD Transportation LLC operates 8 container cargo trucks for 20ft & 40ft container transportation across all seven UAE emirates: Abu Dhabi, Dubai, Sharjah, Ajman, Umm Al Quwain, Ras Al Khaimah, Fujairah."
        path="/fleet-and-coverage"
      />

      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Fleet & service coverage</span>
          <h1>Eight container cargo trucks. Seven emirates.</h1>
          <p>
            Our fleet is the operational foundation of our container movement services, and
            our coverage extends to all seven emirates of the United Arab Emirates.
          </p>
        </div>
      </section>

      {/* Fleet capability */}
      <section className="section">
        <div className="container fleet-grid">
          <div className="fleet-image-col reveal">
            <div className="fleet-image-stack">
              <img
                src="/images/fleet.jpg"
                alt="RIFAD Transportation container cargo truck fleet at the dispatch yard"
                loading="lazy"
                className="fleet-image-main"
              />
              <img
                src="/images/truck-40ft.jpg"
                alt="40ft container cargo truck on the road"
                loading="lazy"
                className="fleet-image-sub"
              />
            </div>
          </div>

          <div className="fleet-text-col reveal delay-1">
            <span className="eyebrow">Fleet capability</span>
            <h2>An 8-truck fleet built for standard shipping containers</h2>
            <div className="divider-gold" />
            <p>
              Our fleet consists of eight container cargo trucks intended for the
              transportation of standard shipping containers. This fleet forms the
              operational foundation of the company's container movement services.
            </p>

            <div className="fleet-capability-list">
              {fleetCapability.map((item, i) => (
                <div key={i} className="fleet-capability-item">
                  <div className="fleet-capability-label">
                    <Truck size={18} />
                    <span>{item.label}</span>
                  </div>
                  <div className="fleet-capability-value">{item.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Fleet visual band */}
      <section className="section section-navy fleet-band">
        <div className="container">
          <div className="fleet-band-grid">
            <div className="fleet-band-stat reveal">
              <div className="fleet-band-num">8</div>
              <div className="fleet-band-label">Container cargo trucks</div>
            </div>
            <div className="fleet-band-stat reveal delay-1">
              <div className="fleet-band-num">20ft</div>
              <div className="fleet-band-label">Standard containers moved</div>
            </div>
            <div className="fleet-band-stat reveal delay-2">
              <div className="fleet-band-num">40ft</div>
              <div className="fleet-band-label">Standard containers moved</div>
            </div>
            <div className="fleet-band-stat reveal delay-3">
              <div className="fleet-band-num">7</div>
              <div className="fleet-band-label">UAE emirates served</div>
            </div>
          </div>

          <div className="fleet-uses reveal delay-4">
            <div className="fleet-use">
              <Ship size={24} />
              <span>Port transfers</span>
            </div>
            <div className="fleet-use">
              <Warehouse size={24} />
              <span>Yard movements</span>
            </div>
            <div className="fleet-use">
              <Truck size={24} />
              <span>Warehouse deliveries</span>
            </div>
            <div className="fleet-use">
              <HardHat size={24} />
              <span>Project locations</span>
            </div>
          </div>
        </div>
      </section>

      {/* Coverage */}
      <section className="section coverage-section">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">UAE-wide coverage</span>
            <h2>Transportation coordinated across all seven emirates</h2>
            <p>
              RIFAD Transportation LLC serves customers across the United Arab Emirates.
              Transportation requirements can be coordinated for locations in all seven
              emirates.
            </p>
          </div>

          <div className="emirates-grid-full reveal delay-1">
            {emirates.map((e, i) => (
              <div
                key={e.name}
                className="emirate-card"
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                <div className="emirate-card-short">{e.short}</div>
                <div className="emirate-card-name">{e.name}</div>
                <div className="emirate-card-desc">{e.description}</div>
              </div>
            ))}
          </div>

          <p className="coverage-note">
            <Navigation size={16} />
            <span>
              Routes, delivery timings and service availability are confirmed individually
              according to the requested journey, vehicle availability, road conditions,
              site access and any applicable restrictions or permits.
            </span>
          </p>
        </div>
      </section>

      {/* Industries */}
      <section className="section section-light">
        <div className="container-narrow">
          <div className="section-head reveal">
            <span className="eyebrow">Industries & customers</span>
            <h2>Who we support</h2>
            <p>Container transportation services for commercial and logistics businesses.</p>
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

      <CtaBanner
        title="Coordinate a UAE-wide container movement"
        description="Tell us your pickup and delivery emirates, container type and timing. We'll review vehicle availability and respond with a coordinated plan."
      />
    </>
  )
}
