import { Link, Navigate, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { BrandLogo, DashboardIcon, LogoutIcon, PlusIcon, PostsIcon } from './Icons'

export default function AdminLayout() {
  const navigate = useNavigate()
  const token = localStorage.getItem('token')

  if (!token) {
    return <Navigate to="/login" replace />
  }

  function handleLogout() {
    localStorage.removeItem('token')
    navigate('/login')
  }

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-sidebar-header">
          <Link to="/" className="brand-link">
            <BrandLogo size={20} />
          </Link>
          <span className="admin-subtitle">Admin Panel</span>
        </div>

        <nav className="admin-nav" aria-label="Admin navigation">
          <ul className="admin-nav-list">
            <li>
              <NavLink
                to="/admin"
                end
                className={({ isActive }) =>
                  `admin-nav-link${isActive ? ' active' : ''}`
                }
              >
                <DashboardIcon />
                <span>Dashboard</span>
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/posts"
                className={({ isActive }) =>
                  `admin-nav-link${isActive ? ' active' : ''}`
                }
              >
                <PostsIcon />
                <span>Posts</span>
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/admin/create"
                className={({ isActive }) =>
                  `admin-nav-link${isActive ? ' active' : ''}`
                }
              >
                <PlusIcon />
                <span>Create Post</span>
              </NavLink>
            </li>
          </ul>
        </nav>

        <div className="admin-sidebar-footer">
          <button
            type="button"
            className="admin-logout-btn"
            onClick={handleLogout}
          >
            <LogoutIcon />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      <main className="admin-main">
        <Outlet />
      </main>
    </div>
  )
}
