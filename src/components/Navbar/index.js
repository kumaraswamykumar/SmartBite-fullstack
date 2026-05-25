import React from 'react'
import { Link, useHistory, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useCart } from '../../context/CartContext'
import {
  FaUtensils,
  FaShoppingCart,
  FaHistory,
  FaSignOutAlt,
  FaUser,
  FaChartLine,
  FaShippingFast,
  FaShieldAlt,
  FaClipboardList,
} from 'react-icons/fa'
import './index.css'

const Navbar = () => {
  const { user, logout } = useAuth()
  const { totalItems } = useCart()
  const history = useHistory()
  const location = useLocation()

  if (!user) return null // Hide navbar if not authenticated

  const handleLogout = () => {
    logout()
    history.push('/login')
  }

  const isActive = (path) => {
    return location.pathname === path ? 'nav-item active' : 'nav-item'
  }

  return (
    <nav className="navbar">
      <div className="nav-brand" onClick={() => history.push('/')}>
        <FaUtensils size={24} />
        <div className="nav-brand-text">
          Smart<span>Bite</span>
        </div>
      </div>

      <ul className="nav-menu">
        {/* Customer Options */}
        {user.role === 'customer' && (
          <>
            <li className={isActive('/restaurants')}>
              <Link to="/restaurants">
                <FaUtensils />
                <span>Browse</span>
              </Link>
            </li>
            <li className={isActive('/cart')}>
              <Link to="/cart">
                <div className="cart-icon-container">
                  <FaShoppingCart />
                  {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
                </div>
                <span>Cart</span>
              </Link>
            </li>
            <li className={isActive('/orders')}>
              <Link to="/orders">
                <FaHistory />
                <span>My Orders</span>
              </Link>
            </li>
          </>
        )}

        {/* Restaurant Owner Options */}
        {user.role === 'owner' && (
          <>
            <li className={isActive('/dashboard')}>
              <Link to="/dashboard">
                <FaChartLine />
                <span>Owner Dashboard</span>
              </Link>
            </li>
            <li className={isActive('/restaurants')}>
              <Link to="/restaurants">
                <FaUtensils />
                <span>My Restaurant</span>
              </Link>
            </li>
            <li className={isActive('/orders')}>
              <Link to="/orders">
                <FaClipboardList />
                <span>Orders Queue</span>
              </Link>
            </li>
          </>
        )}

        {/* Delivery Partner Options */}
        {user.role === 'delivery' && (
          <>
            <li className={isActive('/dashboard')}>
              <Link to="/dashboard">
                <FaShippingFast />
                <span>Delivery Portal</span>
              </Link>
            </li>
            <li className={isActive('/orders')}>
              <Link to="/orders">
                <FaHistory />
                <span>Delivery History</span>
              </Link>
            </li>
          </>
        )}

        {/* Admin Options */}
        {user.role === 'admin' && (
          <>
            <li className={isActive('/admin')}>
              <Link to="/admin">
                <FaShieldAlt />
                <span>Admin Panel</span>
              </Link>
            </li>
            <li className={isActive('/restaurants')}>
              <Link to="/restaurants">
                <FaUtensils />
                <span>Restaurants</span>
              </Link>
            </li>
            <li className={isActive('/orders')}>
              <Link to="/orders">
                <FaClipboardList />
                <span>All Orders</span>
              </Link>
            </li>
          </>
        )}
      </ul>

      <div className="nav-actions">
        <div className="user-profile-badge">
          <FaUser />
          <span>
            {user.name} ({user.role})
          </span>
        </div>
        <button className="logout-btn" onClick={handleLogout}>
          <FaSignOutAlt />
          <span>Logout</span>
        </button>
      </div>
    </nav>
  )
}

export default Navbar
