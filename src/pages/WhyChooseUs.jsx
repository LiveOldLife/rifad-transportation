import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Clock,
  ShieldCheck,
  MessageSquare,
  Briefcase,
  ClipboardList,
  Truck,
  Headset,
  CheckCircle2,
} from 'lucide-react'
import Seo from '../components/Seo.jsx'
import CtaBanner from '../components/CtaBanner.jsx'
import { serviceStandards, commitments } from '../data/company.js'
import { useScrollReveal } from '../hooks/useScrollReveal.js'
import './WhyChooseUs.css'

const standardIcons = {
  ClipboardList: ClipboardList,
  ShieldCheck: ShieldCheck,
  Truck: Truck,
  Headset: Headset,
}

const commitmentIcons = {
  Clock: Clock,
  ShieldCheck: ShieldCheck,
  MessageSquare: MessageSquare,
  Briefcase: Briefcase,
}

export default function WhyChooseUs() {
  useScrollReveal()

  return (
    <>
      <Seo
        title="Why Choose Us — Our Service Approach"
        description="RIFAD Transportation LLC's service standards: planning & communication, safety & compliance, delivery coordination, customer service. Reliability, safety, communication and professionalism."
        path="/why-choose-us"
      />

      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Service standards & approach</span>
          <h1>A consistent, professional customer experience</h1>
          <p>
            RIFAD Transportation LLC aims to deliver a consistent and professional customer
            experience through practical planning and clear coordination at each stage of a
            transportation assignment.
          </p>
        </div>
      </section>

      {/* Service standards */}
      <section className="section">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Operating approach</span>
            <h2>Four service standards we apply to every trip</h2>
            <p>
              Each transportation assignment is handled with practical planning and clear
              coordination from the first conversation to final delivery.
            </p>
          </div>

          <div className="grid grid-2 standards-grid">
            {serviceStandards.map((s, i) => {
              const Icon = standardIcons[s.icon] || ClipboardList
              return (
                <div
                  key={s.title}
                  className="standard-card reveal"
                  style={{ transitionDelay: `${i * 0.08}s` }}
                >
                  <div className="standard-card-head">
                    <div className="standard-card-icon">
                      <Icon size={26} />
                    </div>
                    <span className="standard-card-num">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Commitments */}
      <section className="section section-navy commitments-section">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Our service commitment</span>
            <h2>What you can expect from working with us</h2>
            <p>
              Four commitments that shape how we coordinate and deliver container
              transportation services.
            </p>
          </div>

          <div className="commitments-grid">
            {commitments.map((c, i) => {
              const Icon = commitmentIcons[c.icon] || Clock
              return (
                <div
                  key={c.title}
                  className="commitment-card reveal"
                  style={{ transitionDelay: `${i * 0.08}s` }}
                >
                  <div className="commitment-icon">
                    <Icon size={32} />
                  </div>
                  <h3>{c.title}</h3>
                  <p>{c.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Working with us */}
      <section className="section section-light">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Working with RIFAD</span>
            <h2>How we coordinate your container movement</h2>
          </div>

          <div className="working-grid reveal delay-1">
            <div className="working-step">
              <div className="working-step-num">1</div>
              <h4>Share your requirement</h4>
              <p>
                Tell us the container size, pickup and delivery locations, requested timing,
                access conditions and any operational instructions.
              </p>
            </div>
            <div className="working-arrow" aria-hidden="true">→</div>
            <div className="working-step">
              <div className="working-step-num">2</div>
              <h4>We review & plan</h4>
              <p>
                Vehicle allocation, route, applicable transport requirements and site access
                are checked before a trip is confirmed.
              </p>
            </div>
            <div className="working-arrow" aria-hidden="true">→</div>
            <div className="working-step">
              <div className="working-step-num">3</div>
              <h4>Collection & delivery</h4>
              <p>
                Container pickup and delivery are coordinated with the nominated customer
                contacts and destination representatives.
              </p>
            </div>
          </div>

          <div className="working-note reveal delay-2">
            <CheckCircle2 size={20} />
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
        title="Experience a professional transportation approach"
        description="Share your container transportation requirement with RIFAD Transportation LLC. We'll review it and respond with a coordinated plan."
      />
    </>
  )
}
