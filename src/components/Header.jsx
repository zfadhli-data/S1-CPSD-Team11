import { NavLink, useNavigate } from 'react-router'
import { useCart } from '../hooks/useCart.js'
import { useAuth } from '../hooks/useAuth.js'
import { useInstallPrompt } from '../hooks/useInstallPrompt.js'

function Header() {
  const { count } = useCart()
  const { user, role, logout } = useAuth()
  const { canInstall, install } = useInstallPrompt()
  const navigate = useNavigate()

  async function handleLogout() {
    await logout()
    navigate('/')
  }

  return (
    <header className="header">
      <NavLink
        to="/"
        end
        className="logo-link"
      >
        <h1 className="logo">
          CampusEats
        </h1>
      </NavLink>

      <nav className="nav">

        <NavLink to="/" end>
          Vendors
        </NavLink>

        {/* Regular users */}
        {(!user || role === 'user') && (
          <>
            <NavLink to="/favourites">
              Favourites
            </NavLink>

            <NavLink to="/orders">
              My Orders
            </NavLink>

            <NavLink to="/cart" className="cart">
              Cart{' '}
              <span className="badge">
                {count}
              </span>
            </NavLink>
          </>
        )}

        {/* Vendor only */}
        {user && role === 'vendor' && (
          <NavLink to="/dashboard">
            Dashboard
          </NavLink>
        )}

        {/* Admin only */}
        {user && role === 'admin' && (
          <NavLink to="/admin">
            Admin Panel
          </NavLink>
        )}

        {canInstall && (
          <button
            type="button"
            className="link"
            onClick={install}
          >
            Install app
          </button>
        )}

        {user ? (
          <>
            <span className="user-name">
              Hi,{' '}
              {user.displayName || user.email}
              {role && ` (${role})`}
            </span>

            <button
              type="button"
              className="link"
              onClick={handleLogout}
            >
              Log out
            </button>
          </>
        ) : (
          <NavLink to="/login">
            Log in
          </NavLink>
        )}

      </nav>
    </header>
  )
}

export default Header