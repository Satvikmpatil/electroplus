import { Link } from 'react-router-dom'

// light: white version for dark backgrounds such as the footer.
export default function Logo({ light = false }) {
  return (
    <Link to="/" className="shrink-0">
      <img
        src={light ? '/images/brand/logo-light.png' : '/images/brand/logo.png'}
        alt="SocketKart"
        className={light ? 'h-16 w-auto' : 'h-11 w-auto md:h-14'}
      />
    </Link>
  )
}
