import { Link, NavLink } from 'react-router-dom'
import './header.css'

export function Header() {
  return (
    <header className="header">
      <div className="header__content">
        <Link to="/" className="header__logo">
          <img src="/c360-logo.svg" alt="logo" />
        </Link>

        <NavLink
          className={({ isActive }) =>
            isActive ? 'nav-link nav-link--active' : 'nav-link'
          }
          to="/"
        >
          Clientes
        </NavLink>
      </div>
    </header>
  )
}
