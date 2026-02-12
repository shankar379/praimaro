import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import './ServiceCard.css'

function ServiceCard({ title, description, features, route, index = 0 }) {
  const icons = {
    '/erp': (
      <svg viewBox="0 0 48 48" fill="none" className="service-card__icon-svg">
        <rect x="4" y="8" width="40" height="32" rx="4" stroke="currentColor" strokeWidth="2"/>
        <path d="M4 16h40M16 16v24M32 16v24" stroke="currentColor" strokeWidth="2"/>
        <circle cx="10" cy="12" r="1.5" fill="currentColor"/>
        <circle cx="15" cy="12" r="1.5" fill="currentColor"/>
        <circle cx="20" cy="12" r="1.5" fill="currentColor"/>
      </svg>
    ),
    '/salesforce': (
      <svg viewBox="0 0 48 48" fill="none" className="service-card__icon-svg">
        <path d="M24 4C12.95 4 4 12.95 4 24s8.95 20 20 20 20-8.95 20-20S35.05 4 24 4z" stroke="currentColor" strokeWidth="2"/>
        <path d="M18 20c0-3.31 2.69-6 6-6s6 2.69 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M14 28c0-5.52 4.48-10 10-10s10 4.48 10 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="24" cy="32" r="3" fill="currentColor"/>
      </svg>
    ),
    '/servicenow': (
      <svg viewBox="0 0 48 48" fill="none" className="service-card__icon-svg">
        <path d="M8 14l16-8 16 8v20l-16 8-16-8V14z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
        <path d="M8 14l16 8 16-8M24 22v20" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
        <circle cx="24" cy="18" r="3" stroke="currentColor" strokeWidth="2"/>
      </svg>
    ),
  }

  return (
    <motion.div
      className="service-card"
      whileHover={{ y: -8 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      <div className="service-card__icon">
        {icons[route] || icons['/erp']}
      </div>

      <h3 className="service-card__title">{title}</h3>

      <p className="service-card__description">{description}</p>

      <ul className="service-card__features">
        {features.map((feature) => (
          <li key={feature} className="service-card__feature">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 7l3.5 3.5L12 4" stroke="var(--orange-500)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            {feature}
          </li>
        ))}
      </ul>

      <Link to={route} className="service-card__link">
        Learn more
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </Link>
    </motion.div>
  )
}

export default ServiceCard
