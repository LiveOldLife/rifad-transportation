import { Link } from 'react-router-dom'
import { Home, ArrowLeft } from 'lucide-react'
import Seo from '../components/Seo.jsx'

export default function NotFound() {
  return (
    <>
      <Seo
        title="Page Not Found"
        description="The page you are looking for could not be found. Please return to the RIFAD Transportation LLC homepage."
        path="/404"
      />
      <section className="not-found">
        <div className="container not-found-inner">
          <div className="not-found-num">404</div>
          <h1>Page not found</h1>
          <p>
            The page you are looking for doesn't exist or has been moved. Please return to
            the homepage or use the navigation to find what you need.
          </p>
          <div className="not-found-actions">
            <Link to="/" className="btn btn-primary btn-lg">
              <Home size={18} /> Back to Home
            </Link>
            <Link to="/contact" className="btn btn-outline btn-lg">
              Contact Us <ArrowLeft size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
