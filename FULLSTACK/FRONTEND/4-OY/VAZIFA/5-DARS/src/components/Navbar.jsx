import { Link, NavLink } from 'react-router-dom'
import { BrandLogo } from './Icons'

export default function Navbar() {
  return (
    <header className="site-navbar">
      <div className="site-container site-navbar-inner">
        <Link to="/" className="brand-link">
          <BrandLogo />
        </Link>

        <nav className="navbar-actions" aria-label="Primary navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `nav-text-link${isActive ? ' active' : ''}`}
          >
            Home
          </NavLink>
          <NavLink
            to="/posts"
            className={({ isActive }) => `nav-text-link${isActive ? ' active' : ''}`}
          >
            Posts
          </NavLink>
          <NavLink
            to="/admin"
            className={({ isActive }) => `nav-text-link${isActive ? ' active' : ''}`}
          >
            Admin
          </NavLink>
          <Link to="/login" className="btn-primary btn-sm">
            Login
          </Link>
        </nav>
      </div>
    </header>
  )
}
