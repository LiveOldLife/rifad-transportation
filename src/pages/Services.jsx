import { Link } from 'react-router-dom'
import { ArrowRight, Container, Warehouse, HardHat, Settings, ChevronRight } from 'lucide-react'
import Seo from '../components/Seo.jsx'
import CtaBanner from '../components/CtaBanner.jsx'
import { services, processSteps } from '../data/company.js'
import { useScrollReveal } from '../hooks/useScrollReveal.js'
import './Services.css'

const iconMap = {
  Container: Container,
  Warehouse: Warehouse,
  HardHat: HardHat,
  Settings: Settings,
}

export default function Services() {
  useScrollReveal()

  return (
    <>
      <Seo
        title="Container Transportation Services"
        description="RIFAD Transportation LLC services: 20ft & 40ft container transport, port/yard/warehouse transfers, project & site deliveries, and customer-specific transport arrangements across the UAE."
        path="/services"
      />

      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Our transportation services</span>
          <h1>Container cargo transportation across the UAE</h1>
          <p>
            RIFAD Transportation LLC provides container cargo transportation for commercial
            and logistics movements. Service arrangements are planned according to
            container type, collection and delivery points, access conditions and the
            customer's required schedule.
          </p>
        </div>
      </section>

      {/* Services list */}
      <section className="section">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">What we move</span>
            <h2>Five core container transportation services</h2>
            <p>
              Each service is coordinated individually — confirmed at the time of quotation
              or booking based on vehicle availability, route and applicable requirements.
            </p>
          </div>

          <div className="services-list">
            {services.map((s, i) => {
              const Icon = iconMap[s.icon] || Container
              const isReversed = i % 2 === 1
              return (
                <div
                  key={s.id}
                  id={s.id}
                  className={`service-row ${isReversed ? 'is-reversed' : ''} reveal`}
                >
                  <div className="service-row-image">
                    <img src={s.image} alt={s.title} loading="lazy" />
                    <div className="service-row-num">{String(i + 1).padStart(2, '0')}</div>
                  </div>

                  <div className="service-row-body">
                    <div className="service-row-icon">
                      <Icon size={26} />
                    </div>
                    <h3>{s.title}</h3>
                    <p>{s.description}</p>
                    <Link to="/contact" className="service-row-cta">
                      Request this service <ChevronRight size={18} />
                    </Link>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Process flow */}
      <section className="section section-navy process-section">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Typical transportation flow</span>
            <h2>How a container movement comes together</h2>
            <p>
              From the first requirement through to final delivery, every trip follows a
              clear four-step coordination process.
            </p>
          </div>

          <div className="process-flow">
            {processSteps.map((step, i) => (
              <div
                key={step.step}
                className="process-step reveal"
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                <div className="process-step-num">{step.step}</div>
                <div className="process-step-line" />
                <div className="process-step-card">
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries served */}
      <section className="section section-light">
        <div className="container-narrow">
          <div className="section-head reveal">
            <span className="eyebrow">Who we serve</span>
            <h2>Industries & customers</h2>
            <p>
              RIFAD Transportation LLC supports a range of commercial and logistics
              businesses across the UAE.
            </p>
          </div>

          <div className="industries-cards reveal delay-1">
            <div className="industry-card">
              <h4>Trade & Freight</h4>
              <p>Importers, exporters and freight forwarders.</p>
            </div>
            <div className="industry-card">
              <h4>Shipping & Logistics</h4>
              <p>Shipping, logistics and supply-chain businesses.</p>
            </div>
            <div className="industry-card">
              <h4>Warehousing & Distribution</h4>
              <p>Warehouses, distribution centres and container yards.</p>
            </div>
            <div className="industry-card">
              <h4>Trading & Industrial</h4>
              <p>Trading, industrial and commercial companies.</p>
            </div>
            <div className="industry-card">
              <h4>Construction & Projects</h4>
              <p>Construction and project-related businesses requiring container delivery.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="section-tight">
        <div className="container-narrow">
          <div className="services-note reveal">
            <p>
              All services are subject to the company's applicable licensing, vehicle
              capacity and configuration, operational availability, customer instructions
              and required approvals. Specific service capabilities and timings are
              confirmed at the time of quotation or booking.
            </p>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Discuss your transportation requirement"
        description="Tell us about your container size, pickup and delivery locations and required timing. We'll review your requirement and respond with a coordinated plan."
      />
    </>
  )
}
