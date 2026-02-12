import { Link } from 'react-router-dom'
import Logo from '../Logo/Logo'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <Logo variant="light" size="md" />
            <p className="footer__tagline">
              Enterprise AI solutions that transform how organizations operate,
              compete, and grow.
            </p>
          </div>

          <div className="footer__column">
            <h4 className="footer__heading">Services</h4>
            <ul className="footer__list">
              <li><Link to="/erp" className="footer__link">Oracle ERP</Link></li>
              <li><Link to="/salesforce" className="footer__link">Salesforce</Link></li>
              <li><Link to="/servicenow" className="footer__link">ServiceNow</Link></li>
            </ul>
          </div>

          <div className="footer__column">
            <h4 className="footer__heading">Company</h4>
            <ul className="footer__list">
              <li><Link to="/" className="footer__link">Home</Link></li>
              <li><Link to="/#services" className="footer__link">Our Services</Link></li>
              <li><Link to="/#contact" className="footer__link">Contact</Link></li>
            </ul>
          </div>

          <div className="footer__column">
            <h4 className="footer__heading">Get in Touch</h4>
            <ul className="footer__list">
              <li className="footer__contact-item">info@praimero.com</li>
              <li className="footer__contact-item">+1 (555) 000-0000</li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copy">
            &copy; {new Date().getFullYear()} PRAIMERO. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
