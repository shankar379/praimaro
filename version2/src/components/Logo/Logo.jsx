import { Link } from 'react-router-dom'
import './Logo.css'

function Logo({ variant = 'dark', size = 'md', animated = false }) {
  return (
    <Link
      to="/"
      className={`logo logo--${variant} logo--${size} ${animated ? 'logo--animated' : ''}`}
    >
      <span className="logo__text">
        <span className="logo__pr">PR</span>
        <span className="logo__ai">
          AI
          <span className="logo__ai-glow" />
        </span>
        <span className="logo__mero">MERO</span>
      </span>
      {animated && <span className="logo__shimmer" />}
    </Link>
  )
}

export default Logo
