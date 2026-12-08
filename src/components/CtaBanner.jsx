import { Link } from 'react-router-dom'
import { ArrowRight, Phone } from 'lucide-react'
import { contact } from '../data/company.js'
import './CtaBanner.css'

export default function CtaBanner({
  title = "Let's Move Your Containers",
  description = "Whether you require a container transfer between a port and warehouse, a yard movement or delivery to a nominated UAE location, RIFAD Transportation LLC welcomes the opportunity to discuss your transportation requirements.",
  showQuote = true,
}) {
  return (
    <section className="cta-banner">
      <div className="container">
        <div className="cta-banner-inner">
          <div className="cta-banner-text">
            <span className="eyebrow">Get in touch</span>
            <h2>{title}</h2>
            <p>{description}</p>
          </div>
          <div className="cta-banner-actions">
            {showQuote && (
              <Link to="/contact" className="btn btn-gold btn-lg">
                Request a Quote <ArrowRight size={18} />
              </Link>
            )}
            <a href={`tel:${contact.mobileHref}`} className="btn btn-outline-light btn-lg">
              <Phone size={18} /> {contact.mobile}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
