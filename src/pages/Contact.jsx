import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Phone,
  Mail,
  MapPin,
  Globe,
  Send,
  MessageCircle,
  CheckCircle2,
  AlertCircle,
  Clock,
} from 'lucide-react'
import Seo from '../components/Seo.jsx'
import { company, contact } from '../data/company.js'
import { useScrollReveal } from '../hooks/useScrollReveal.js'
import './Contact.css'

export default function Contact() {
  useScrollReveal()
  const [formState, setFormState] = useState({
    fullName: '',
    email: '',
    phone: '',
    containerType: '',
    pickupLocation: '',
    deliveryLocation: '',
    message: '',
  })
  const [status, setStatus] = useState({ type: 'idle', message: '' })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormState((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // The form is a static site — there is no backend configured.
    // The cleanest way to actually receive submissions on a free static
    // deployment is to open a pre-filled email in the user's mail client.
    // See README.md for instructions on integrating Formspree, Getform,
    // or Netlify Forms for real submissions.
    const subject = `Transportation enquiry — ${formState.fullName || 'Website form'}`
    const body = [
      `Full name: ${formState.fullName}`,
      `Email: ${formState.email}`,
      `Phone: ${formState.phone}`,
      `Container type: ${formState.containerType || '-'}`,
      `Pickup location: ${formState.pickupLocation || '-'}`,
      `Delivery location: ${formState.deliveryLocation || '-'}`,
      `Message: ${formState.message}`,
    ].join('\n')

    const mailto = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    window.location.href = mailto
    setStatus({
      type: 'info',
      message:
        'Your email client should now open with your enquiry pre-filled. If it does not, please email us directly at ' +
        contact.email +
        ' or call ' +
        contact.mobile +
        '.',
    })
  }

  return (
    <>
      <Seo
        title="Contact Us — Request a Container Transportation Quote"
        description="Contact RIFAD Transportation LLC for container transportation across the UAE. Call +971 55 555 1097, email info@rifadtransportation.com, or send a WhatsApp message. Request a 20ft/40ft container transport quote today."
        path="/contact"
      />

      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Let's move your containers</span>
          <h1>Contact RIFAD Transportation</h1>
          <p>
            Whether you require a container transfer between a port and warehouse, a yard
            movement or delivery to a nominated UAE location, RIFAD Transportation LLC
            welcomes the opportunity to discuss your transportation requirements.
          </p>
        </div>
      </section>

      {/* Quick contact actions */}
      <section className="section-tight quick-actions-section">
        <div className="container">
          <div className="quick-actions">
            <a href={`tel:${contact.mobileHref}`} className="quick-action">
              <div className="quick-action-icon">
                <Phone size={24} />
              </div>
              <div className="quick-action-body">
                <span className="quick-action-label">Call Now</span>
                <span className="quick-action-value">{contact.mobile}</span>
              </div>
            </a>

            <a href={`mailto:${contact.email}`} className="quick-action">
              <div className="quick-action-icon">
                <Mail size={24} />
              </div>
              <div className="quick-action-body">
                <span className="quick-action-label">Email Us</span>
                <span className="quick-action-value">{contact.email}</span>
              </div>
            </a>

            <a
              href={`https://wa.me/${contact.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="quick-action quick-action-whatsapp"
            >
              <div className="quick-action-icon">
                <MessageCircle size={24} />
              </div>
              <div className="quick-action-body">
                <span className="quick-action-label">WhatsApp Us</span>
                <span className="quick-action-value">{contact.whatsappDisplay}</span>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Contact details + form */}
      <section className="section contact-main">
        <div className="container contact-grid">
          {/* Left: details */}
          <div className="contact-details reveal">
            <span className="eyebrow">Contact details</span>
            <h2>Get in touch directly</h2>
            <div className="divider-gold" />
            <p>
              Reach the RIFAD Transportation LLC team using any of the channels below. We
              respond to enquiries during normal business hours.
            </p>

            <ul className="contact-detail-list">
              <li>
                <div className="cd-icon"><Phone size={18} /></div>
                <div>
                  <span className="cd-label">Mobile</span>
                  <a href={`tel:${contact.mobileHref}`}>{contact.mobile}</a>
                </div>
              </li>
              <li>
                <div className="cd-icon"><Phone size={18} /></div>
                <div>
                  <span className="cd-label">Landline</span>
                  <a href={`tel:${contact.landlineHref}`}>{contact.landline}</a>
                </div>
              </li>
              <li>
                <div className="cd-icon"><Mail size={18} /></div>
                <div>
                  <span className="cd-label">Email</span>
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                </div>
              </li>
              <li>
                <div className="cd-icon"><Globe size={18} /></div>
                <div>
                  <span className="cd-label">Website</span>
                  <a href={contact.websiteUrl} target="_blank" rel="noopener noreferrer">
                    {contact.website}
                  </a>
                </div>
              </li>
              <li>
                <div className="cd-icon"><MapPin size={18} /></div>
                <div>
                  <span className="cd-label">Location</span>
                  <span>{contact.location}</span>
                </div>
              </li>
              <li>
                <div className="cd-icon"><Clock size={18} /></div>
                <div>
                  <span className="cd-label">Hours</span>
                  <span>Coordination available — please call or email</span>
                </div>
              </li>
            </ul>

            <div className="contact-whatsapp-banner">
              <MessageCircle size={22} />
              <div>
                <strong>Prefer to chat?</strong> Send us a WhatsApp message at{' '}
                <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener noreferrer">
                  {contact.whatsappDisplay}
                </a>
              </div>
            </div>
          </div>

          {/* Right: form */}
          <div className="contact-form-wrap reveal delay-1">
            <div className="contact-form-head">
              <h2>Request a quote</h2>
              <p>
                Tell us about your container transportation requirement. Fields marked with{' '}
                <span className="req">*</span> are required.
              </p>
            </div>

            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-row-2">
                <div className="form-group">
                  <label htmlFor="fullName" className="form-label">
                    Full Name <span className="req">*</span>
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    className="form-control"
                    placeholder="Your full name"
                    required
                    value={formState.fullName}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email" className="form-label">
                    Email <span className="req">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="form-control"
                    placeholder="you@example.com"
                    required
                    value={formState.email}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-row-2">
                <div className="form-group">
                  <label htmlFor="phone" className="form-label">
                    Phone Number <span className="req">*</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="form-control"
                    placeholder="+971 5X XXX XXXX"
                    required
                    value={formState.phone}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="containerType" className="form-label">
                    Container Type
                  </label>
                  <select
                    id="containerType"
                    name="containerType"
                    className="form-control"
                    value={formState.containerType}
                    onChange={handleChange}
                  >
                    <option value="">Select container type</option>
                    <option value="20ft">20ft Container</option>
                    <option value="40ft">40ft Container</option>
                    <option value="both">Both / Multiple</option>
                    <option value="other">Other / Not sure</option>
                  </select>
                </div>
              </div>

              <div className="form-row-2">
                <div className="form-group">
                  <label htmlFor="pickupLocation" className="form-label">
                    Pickup Location
                  </label>
                  <input
                    type="text"
                    id="pickupLocation"
                    name="pickupLocation"
                    className="form-control"
                    placeholder="e.g. Jebel Ali Port"
                    value={formState.pickupLocation}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="deliveryLocation" className="form-label">
                    Delivery Location
                  </label>
                  <input
                    type="text"
                    id="deliveryLocation"
                    name="deliveryLocation"
                    className="form-control"
                    placeholder="e.g. Dubai Investment Park"
                    value={formState.deliveryLocation}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="message" className="form-label">
                  Message <span className="req">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  className="form-control"
                  rows={5}
                  placeholder="Describe your transportation requirement, timing and any operational details."
                  required
                  value={formState.message}
                  onChange={handleChange}
                />
              </div>

              {status.type !== 'idle' && (
                <div className={`form-status form-status-${status.type}`}>
                  {status.type === 'info' ? <AlertCircle size={18} /> : <CheckCircle2 size={18} />}
                  <span>{status.message}</span>
                </div>
              )}

              <button type="submit" className="btn btn-gold btn-lg btn-block">
                <Send size={18} /> Submit Enquiry
              </button>

              <p className="form-note">
                This form opens your email client with the enquiry pre-filled. To receive
                submissions directly without an email client, see the README for
                instructions on connecting a free form service such as Formspree, Getform
                or Netlify Forms.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Location section */}
      <section className="section section-light location-section">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Where we operate</span>
            <h2>Based in the United Arab Emirates</h2>
            <p>
              RIFAD Transportation LLC operates from the UAE and serves customers across
              all seven emirates. A specific verified business address has not been
              published — please contact us directly to arrange coordination or visits.
            </p>
          </div>

          <div className="location-card reveal delay-1">
            <div className="location-card-image">
              <img
                src="/images/uae-aerial.jpg"
                alt="Aerial view of the United Arab Emirates showing highway and port infrastructure"
                loading="lazy"
              />
              <div className="location-card-overlay">
                <MapPin size={28} />
                <div>
                  <strong>United Arab Emirates</strong>
                  <span>Serving all 7 emirates</span>
                </div>
              </div>
            </div>

            <div className="location-card-body">
              <h3>Verified company location</h3>
              <p>
                A Google Maps embed will be added here once a verified business location is
                confirmed. For now, please contact us directly using the details above to
                arrange coordination, dispatch or any in-person meeting.
              </p>
              <p className="text-muted" style={{ fontSize: 14, marginTop: 12 }}>
                Note: We do not display a map placeholder pointing to an unverified
                address. A Google Maps section will be added once the verified company
                location is provided.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
