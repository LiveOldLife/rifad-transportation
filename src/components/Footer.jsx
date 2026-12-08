import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, Globe, ArrowRight } from 'lucide-react'
import { company, contact, navLinks, services } from '../data/company.js'
import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="container">
        {/* CTA strip */}
        <div className="footer-cta">
          <div>
            <h3>Ready to move your containers?</h3>
            <p>
              Contact RIFAD Transportation LLC to discuss your container transportation
              requirements across the UAE.
            </p>
          </div>
          <div className="footer-cta-actions">
            <Link to="/contact" className="btn btn-gold btn-lg">
              Request a Quote <ArrowRight size={18} />
            </Link>
            <a href={`tel:${contact.mobileHref}`} className="btn btn-outline-light btn-lg">
              <Phone size={18} /> {contact.mobile}
            </a>
          </div>
        </div>

        {/* Main footer grid */}
        <div className="footer-grid">
          {/* Brand */}
          <div className="footer-col footer-brand">
            <Link to="/" className="footer-logo">
              <img
                src="/logo.png"
                srcSet="/logo.png 1x, /logo@3x.png 3x"
                alt="RIFAD Transportation LLC"
                width={56}
                height={43}
              />
              <span className="footer-brand-text">
                <span className="footer-brand-name">RIFAD</span>
                <span className="footer-brand-sub">TRANSPORTATION LLC</span>
              </span>
            </Link>
            <p className="footer-tagline">{company.tagline}</p>
            <p className="footer-desc">
              Container transportation & logistics services supporting the movement of
              standard 20ft and 40ft shipping containers between ports, warehouses,
              container yards and project locations across the UAE.
            </p>
          </div>

          {/* Quick links */}
          <div className="footer-col">
            <h4 className="footer-heading">Company</h4>
            <ul className="footer-links">
              {navLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="footer-col">
            <h4 className="footer-heading">Services</h4>
            <ul className="footer-links">
              {services.map((s) => (
                <li key={s.id}>
                  <Link to="/services">{s.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-col">
            <h4 className="footer-heading">Contact</h4>
            <ul className="footer-contact">
              <li>
                <Phone size={16} />
                <div>
                  <span className="fc-label">Mobile</span>
                  <a href={`tel:${contact.mobileHref}`}>{contact.mobile}</a>
                </div>
              </li>
              <li>
                <Phone size={16} />
                <div>
                  <span className="fc-label">Landline</span>
                  <a href={`tel:${contact.landlineHref}`}>{contact.landline}</a>
                </div>
              </li>
              <li>
                <Mail size={16} />
                <div>
                  <span className="fc-label">Email</span>
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                </div>
              </li>
              <li>
                <Globe size={16} />
                <div>
                  <span className="fc-label">Website</span>
                  <a href={contact.websiteUrl} target="_blank" rel="noopener noreferrer">
                    {contact.website}
                  </a>
                </div>
              </li>
              <li>
                <MapPin size={16} />
                <div>
                  <span className="fc-label">Location</span>
                  <span>{contact.location}</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="footer-bottom">
          <p>
            &copy; {year} {company.name}. All rights reserved.
          </p>
          <p className="footer-disclaimer">
            Established {company.established} &middot; {company.location} &middot;{' '}
            {company.fleetSize} {company.fleetUnit}
          </p>
        </div>
      </div>
    </footer>
  )
}
