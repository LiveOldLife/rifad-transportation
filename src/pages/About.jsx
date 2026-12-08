import { Link } from 'react-router-dom'
import { ArrowRight, Target, Eye, Building2, Truck, MapPin, Calendar } from 'lucide-react'
import Seo from '../components/Seo.jsx'
import CtaBanner from '../components/CtaBanner.jsx'
import { company, companyAtAGlance } from '../data/company.js'
import { useScrollReveal } from '../hooks/useScrollReveal.js'
import './About.css'

export default function About() {
  useScrollReveal()

  return (
    <>
      <Seo
        title="About Us"
        description="RIFAD Transportation LLC is a UAE-based container transportation company established in 2023. Learn about our company background, mission, vision and 8-truck container cargo fleet."
        path="/about"
      />

      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">About the company</span>
          <h1>A focused UAE container transportation company</h1>
          <p>
            Established in 2023, RIFAD Transportation LLC supports the movement of
            standard 20ft and 40ft shipping containers between ports, warehouses, container
            yards and project locations across the United Arab Emirates.
          </p>
        </div>
      </section>

      {/* Overview */}
      <section className="section">
        <div className="container overview-grid">
          <div className="overview-text reveal">
            <span className="eyebrow">Company overview</span>
            <h2>Helping businesses move containerized cargo across the UAE</h2>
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
          </div>

          <div className="overview-image reveal delay-1">
            <img
              src="/images/uae-aerial.jpg"
              alt="Aerial view of UAE highway infrastructure connecting the seven emirates"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section section-navy mv-section">
        <div className="container">
          <div className="mv-grid">
            <div className="mv-card reveal">
              <div className="mv-icon">
                <Target size={32} />
              </div>
              <span className="eyebrow">Our mission</span>
              <h3>Dependable container transportation</h3>
              <p>
                To provide dependable container transportation services that help
                businesses move cargo efficiently and keep their logistics operations
                progressing.
              </p>
            </div>

            <div className="mv-card reveal delay-1">
              <div className="mv-icon">
                <Eye size={32} />
              </div>
              <span className="eyebrow">Our vision</span>
              <h3>A trusted transportation partner</h3>
              <p>
                To build lasting customer relationships and become a trusted container
                transportation partner for businesses throughout the UAE.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Company at a glance */}
      <section className="section section-light">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Company at a glance</span>
            <h2>Key facts about RIFAD Transportation</h2>
          </div>

          <div className="glance-grid reveal delay-1">
            {companyAtAGlance.map((item) => (
              <div key={item.label} className="glance-row">
                <div className="glance-label">{item.label}</div>
                <div className="glance-value">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fleet snippet */}
      <section className="section">
        <div className="container fleet-snippet-grid">
          <div className="fleet-snippet-image reveal">
            <img
              src="/images/fleet.jpg"
              alt="RIFAD container cargo truck fleet lined up at dispatch yard"
              loading="lazy"
            />
            <div className="fleet-snippet-badge">
              <Truck size={20} />
              <span>8 container cargo trucks</span>
            </div>
          </div>

          <div className="fleet-snippet-text reveal delay-1">
            <span className="eyebrow">Fleet information</span>
            <h2>An 8-truck fleet built for container cargo</h2>
            <div className="divider-gold" />
            <p>
              Our fleet consists of eight container cargo trucks intended for the
              transportation of standard shipping containers. This fleet forms the
              operational foundation of the company's container movement services.
            </p>
            <ul className="list-check">
              <li>Fleet size: 8 container cargo trucks</li>
              <li>Container types: Standard 20ft and 40ft containers, subject to vehicle configuration and load requirements</li>
              <li>Transport use: Port transfers, yard movements, warehouse deliveries and nominated business or project locations</li>
              <li>Dispatch approach: Vehicle allocation and trip coordination based on availability, route and customer requirements</li>
            </ul>
            <Link to="/fleet-and-coverage" className="btn btn-primary mt-24">
              View fleet & coverage <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Let's Move Your Containers"
        description="Whether you require a container transfer between a port and warehouse, a yard movement or delivery to a nominated UAE location, RIFAD Transportation LLC welcomes the opportunity to discuss your transportation requirements."
      />
    </>
  )
}
