import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Phone, Menu, X, ChevronRight } from 'lucide-react'
import { navLinks, contact } from '../data/company.js'
import './Navbar.css'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="header-bar">
        <div className="container header-inner">
          <Link to="/" className="brand" aria-label="RIFAD Transportation LLC — home">
            <img
              src="/logo.png"
              srcSet="/logo.png 1x, /logo@3x.png 3x"
              alt="RIFAD Transportation LLC logo"
              className="brand-logo"
              width={50}
              height={39}
            />
            <span className="brand-text">
              <span className="brand-name">RIFAD</span>
              <span className="brand-sub">TRANSPORTATION LLC</span>
            </span>
          </Link>

          <nav className="main-nav" aria-label="Primary">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'is-active' : ''}`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="header-cta">
            <a
              href={`tel:${contact.mobileHref}`}
              className="header-phone"
              aria-label={`Call ${contact.mobile}`}
            >
              <Phone size={16} strokeWidth={2.5} />
              <span>{contact.mobile}</span>
            </a>
            <Link to="/contact" className="btn btn-gold header-quote">
              Request a Quote
            </Link>
          </div>

          <button
            type="button"
            className="menu-toggle"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        id="mobile-nav"
        className={`mobile-nav ${open ? 'is-open' : ''}`}
        aria-hidden={!open}
      >
        <div className="mobile-nav-inner">
          <nav className="mobile-links" aria-label="Mobile">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `mobile-link ${isActive ? 'is-active' : ''}`
                }
              >
                <span>{link.label}</span>
                <ChevronRight size={20} />
              </NavLink>
            ))}
          </nav>

          <div className="mobile-cta">
            <Link to="/contact" className="btn btn-gold btn-block btn-lg">
              Request a Quote
            </Link>
            <a href={`tel:${contact.mobileHref}`} className="btn btn-outline btn-block">
              <Phone size={18} /> Call {contact.mobile}
            </a>
            <a
              href={`https://wa.me/${contact.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline btn-block"
            >
              WhatsApp Us
            </a>
          </div>

          <div className="mobile-contact">
            <p>{contact.email}</p>
            <p>{contact.landline}</p>
            <p>{contact.location}</p>
          </div>
        </div>
      </div>
      {open && <div className="mobile-backdrop" onClick={() => setOpen(false)} />}
    </header>
  )
}
