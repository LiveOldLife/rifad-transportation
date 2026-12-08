import { Helmet } from 'react-helmet-async'
import { company, contact } from '../data/company.js'

const BASE_URL = contact.websiteUrl

export default function Seo({
  title,
  description,
  path = '/',
  image = '/images/hero-truck.jpg',
  type = 'website',
}) {
  const fullTitle = title
    ? `${title} | ${company.name}`
    : `${company.name} | Container Transportation & Logistics UAE`

  const desc = description ||
    'RIFAD Transportation LLC provides reliable 20ft & 40ft container transportation across all seven UAE emirates. Port, yard, warehouse & project deliveries with an 8-truck fleet. Established 2023.'

  const canonical = `${BASE_URL}${path}`
  const imageUrl = image.startsWith('http') ? image : `${BASE_URL}${image}`

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <link rel="canonical" href={canonical} />

      {/* Open Graph */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={canonical} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:site_name" content={company.name} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={canonical} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={desc} />
      <meta name="twitter:image" content={imageUrl} />
    </Helmet>
  )
}
