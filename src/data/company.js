// Company data — sourced directly from the RIFAD Transportation LLC
// official company profile PDF. Do NOT invent facts not in the PDF.

export const company = {
  name: 'RIFAD TRANSPORTATION LLC',
  legalName: 'RIFAD TRANSPORTATION LLC',
  tagline: 'Reliable Container Transportation Across the UAE',
  shortDescription:
    'Container transportation & logistics company supporting the movement of standard 20ft and 40ft shipping containers between ports, warehouses, container yards and project locations across the United Arab Emirates.',
  established: '2023',
  fleetSize: 8,
  fleetUnit: 'Container Cargo Trucks',
  coverage: 'All Seven UAE Emirates',
  location: 'United Arab Emirates',
  country: 'UAE',
  industry: 'Container Transportation & Logistics',
  coreCargo: ['20ft Shipping Containers', '40ft Shipping Containers'],
}

export const contact = {
  mobile: '+971 55 555 1097',
  mobileHref: '+971555551097',
  landline: '+971 4 834 7677',
  landlineHref: '+97148347677',
  email: 'info@rifadtransportation.com',
  website: 'www.rifadtransportation.com',
  websiteUrl: 'https://www.rifadtransportation.com',
  whatsapp: '971555551097', // international format, no +, no spaces
  whatsappDisplay: '+971 55 555 1097',
}

export const stats = [
  { value: '2023', label: 'Established', suffix: '' },
  { value: '08', label: 'Container Cargo Trucks', suffix: '' },
  { value: '7', label: 'UAE Emirates Covered', suffix: '' },
]

export const emirates = [
  { name: 'Abu Dhabi', short: 'AUH', description: 'Capital emirate — port, industrial and warehouse deliveries.' },
  { name: 'Dubai', short: 'DXB', description: 'Major port and logistics hub with high-volume container traffic.' },
  { name: 'Sharjah', short: 'SHJ', description: 'Industrial zones, container yards and distribution centres.' },
  { name: 'Ajman', short: 'AJM', description: 'Commercial and trading businesses requiring container movement.' },
  { name: 'Umm Al Quwain', short: 'UAQ', description: 'Coastal emirate with port and warehouse destinations.' },
  { name: 'Ras Al Khaimah', short: 'RAK', description: 'Northern emirate with industrial and project cargo demand.' },
  { name: 'Fujairah', short: 'FUJ', description: 'East-coast emirate with port and bulk logistics activity.' },
]

export const services = [
  {
    id: '20ft',
    icon: 'Container',
    title: '20ft Container Transportation',
    short: 'Movement of standard 20ft shipping containers between ports, yards, warehouses and project locations.',
    description:
      'Transportation of standard 20ft shipping containers between ports, container yards, warehouses, distribution facilities and project locations, subject to vehicle suitability and applicable requirements.',
    image: '/images/truck-20ft.jpg',
  },
  {
    id: '40ft',
    icon: 'Container',
    title: '40ft Container Transportation',
    short: 'Import, export, storage and business logistics movements with trip coordination based on cargo and route.',
    description:
      'Transportation of standard 40ft shipping containers for import, export, storage and business logistics movements, with trip coordination based on cargo and route details.',
    image: '/images/truck-40ft.jpg',
  },
  {
    id: 'port-yard-warehouse',
    icon: 'Warehouse',
    title: 'Port, Yard & Warehouse Transfers',
    short: 'Container movements between ports, depots, yards, warehouses and nominated UAE locations.',
    description:
      'Container movements between port facilities, container depots, yards, warehouses and other nominated locations across the UAE.',
    image: '/images/port.jpg',
  },
  {
    id: 'project-site',
    icon: 'HardHat',
    title: 'Project & Site Deliveries',
    short: 'Container delivery for commercial, industrial and construction sites, subject to access and approvals.',
    description:
      'Container delivery support for commercial, industrial and construction-related sites, subject to site access, unloading arrangements and any required approvals.',
    image: '/images/project-site.jpg',
  },
  {
    id: 'customer-specific',
    icon: 'Settings',
    title: 'Customer-Specific Transport Arrangements',
    short: 'Transport coordination based on container dimensions, route, timing and operational instructions.',
    description:
      'Transport coordination based on the customer\'s collection and delivery requirements, container dimensions, route, timing and operational instructions.',
    image: '/images/coordination.jpg',
  },
]

export const processSteps = [
  {
    step: '01',
    title: 'Requirement',
    description: 'Cargo and route details are confirmed with the customer before any trip is arranged.',
  },
  {
    step: '02',
    title: 'Coordination',
    description: 'Schedule and vehicle planning based on availability, route and customer timing.',
  },
  {
    step: '03',
    title: 'Collection',
    description: 'Container pickup from the agreed port, yard, warehouse or nominated location.',
  },
  {
    step: '04',
    title: 'Delivery',
    description: 'Delivery to destination with coordination of the customer\'s nominated contacts.',
  },
]

export const serviceStandards = [
  {
    icon: 'ClipboardList',
    title: 'Planning & Communication',
    description:
      'We confirm the container size, pickup and delivery locations, requested timing, access conditions and other relevant instructions before arranging a trip.',
  },
  {
    icon: 'ShieldCheck',
    title: 'Safety & Compliance',
    description:
      'Transportation must be carried out in accordance with applicable UAE road, vehicle, load and transport requirements. Route restrictions, permits, weight limits and site-specific rules are checked where relevant before dispatch.',
  },
  {
    icon: 'Truck',
    title: 'Delivery Coordination',
    description:
      'We aim to coordinate collection and delivery with the nominated customer contacts and destination representatives, helping reduce avoidable delays and communication gaps.',
  },
  {
    icon: 'Headset',
    title: 'Customer Service',
    description:
      'We value clear communication, responsive coordination and professional conduct. Customer requirements are reviewed individually so that transport arrangements are aligned with the requested movement.',
  },
]

export const commitments = [
  {
    icon: 'Clock',
    title: 'Reliability',
    description: 'Practical trip planning and coordination.',
  },
  {
    icon: 'ShieldCheck',
    title: 'Safety',
    description: 'Attention to applicable transport requirements.',
  },
  {
    icon: 'MessageSquare',
    title: 'Communication',
    description: 'Clear coordination with customers.',
  },
  {
    icon: 'Briefcase',
    title: 'Professionalism',
    description: 'A customer-focused service approach.',
  },
]

export const industries = [
  'Importers, exporters and freight forwarders',
  'Shipping, logistics and supply-chain businesses',
  'Warehouses, distribution centres and container yards',
  'Trading, industrial and commercial companies',
  'Construction and project-related businesses requiring container delivery',
]

export const fleetCapability = [
  { label: 'Fleet size', value: '8 container cargo trucks.' },
  {
    label: 'Container types',
    value: 'Standard 20ft and 40ft containers, subject to vehicle configuration and load requirements.',
  },
  {
    label: 'Transport use',
    value: 'Port transfers, yard movements, warehouse deliveries and nominated business or project locations.',
  },
  {
    label: 'Dispatch approach',
    value: 'Vehicle allocation and trip coordination based on availability, route and customer requirements.',
  },
]

export const companyAtAGlance = [
  { label: 'Company name', value: 'RIFAD TRANSPORTATION LLC' },
  { label: 'Established', value: '2023' },
  { label: 'Location', value: 'United Arab Emirates' },
  { label: 'Fleet', value: '8 container cargo trucks' },
  { label: 'Core cargo', value: 'Standard 20ft and 40ft shipping containers' },
  { label: 'Service coverage', value: 'All seven UAE emirates' },
]

export const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Services' },
  { to: '/fleet-and-coverage', label: 'Fleet & Coverage' },
  { to: '/why-choose-us', label: 'Why Choose Us' },
  { to: '/contact', label: 'Contact' },
]
