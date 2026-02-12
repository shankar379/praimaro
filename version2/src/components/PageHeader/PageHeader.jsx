import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import './PageHeader.css'

function PageHeader({ title, description, breadcrumb }) {
  return (
    <section className="page-header">
      <div className="page-header__bg" />
      <div className="container page-header__inner">
        <motion.nav
          className="page-header__breadcrumb"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Link to="/" className="page-header__crumb">Home</Link>
          <span className="page-header__separator">/</span>
          <span className="page-header__crumb page-header__crumb--current">
            {breadcrumb || title}
          </span>
        </motion.nav>

        <motion.h1
          className="page-header__title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {title}
        </motion.h1>

        <motion.p
          className="page-header__description"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {description}
        </motion.p>
      </div>
    </section>
  )
}

export default PageHeader
