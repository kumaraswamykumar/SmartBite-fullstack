import React, { useState, useEffect, useCallback } from 'react'
import { useHistory } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { api } from '../../services/api'
import RestaurantCard from '../../components/RestaurantCard'
import Loader from '../../components/Loader'
import { FaSearch, FaUtensils, FaPlus, FaTimes } from 'react-icons/fa'
import './index.css'

const CUISINES = ['All', 'Pizza & Italian', 'Burgers & Fast Food', 'Japanese & Sushi', 'Chinese', 'Desserts', 'Indian']

const Restaurants = () => {
  const { user } = useAuth()
  const history = useHistory()
  const [restaurants, setRestaurants] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [selectedCuisine, setSelectedCuisine] = useState('All')
  const [showAddModal, setShowAddModal] = useState(false)
  
  // Create restaurant form fields
  const [restName, setRestName] = useState('')
  const [restAddress, setRestAddress] = useState('')
  const [restCuisine, setRestCuisine] = useState('Pizza & Italian')
  const [restImg, setRestImg] = useState('')
  const [formError, setFormError] = useState('')
  const [formLoading, setFormLoading] = useState(false)

  const fetchRestaurants = useCallback(async () => {
    setLoading(true)
    try {
      const cuisineFilter = selectedCuisine === 'All' ? '' : selectedCuisine
      const data = await api.getRestaurants(search, cuisineFilter)
      setRestaurants(data)
    } catch (error) {
      console.error('Error fetching restaurants:', error)
    } finally {
      setLoading(false)
    }
  }, [search, selectedCuisine])

  useEffect(() => {
    // Debounce search slightly
    const timer = setTimeout(() => {
      fetchRestaurants()
    }, 300)
    return () => clearTimeout(timer)
  }, [fetchRestaurants])

  // Check if owner already owns a restaurant in the list
  const userOwnedRestaurant = user?.role === 'owner' 
    ? restaurants.find((r) => r.owner_id === user.id)
    : null

  const handleCreateRestaurant = async (e) => {
    e.preventDefault()
    setFormError('')

    if (!restName || !restAddress || !restCuisine) {
      setFormError('Please fill in all required fields')
      return
    }

    setFormLoading(true)
    try {
      const response = await api.createRestaurant({
        name: restName,
        address: restAddress,
        cuisine_type: restCuisine,
        image_url: restImg,
      })
      setShowAddModal(false)
      // Reset form
      setRestName('')
      setRestAddress('')
      setRestCuisine('Pizza & Italian')
      setRestImg('')

      // Redirect immediately to the newly created restaurant's details page
      if (response && response.restaurantId) {
        history.push(`/restaurants/${response.restaurantId}`)
      } else {
        // Fallback: Re-fetch restaurants list
        fetchRestaurants()
      }
    } catch (err) {
      setFormError(err.message || 'Failed to register restaurant')
    } finally {
      setFormLoading(false)
    }
  }

  return (
    <div>
      <div className="restaurants-header-section">
        <div>
          <h1 className="page-title">Discover Restaurants</h1>
          <p className="page-subtitle">Gourmet meals delivered straight to your doorstep</p>
        </div>

        {/* Owner registration prompt */}
        {user?.role === 'owner' && !userOwnedRestaurant && !loading && (
          <div className="glass-panel" style={{ padding: '24px', marginBottom: '20px', borderLeft: '4px solid var(--accent-orange)' }}>
            <h3 style={{ marginBottom: '8px', color: '#fff' }}>Welcome, Chef!</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '16px', fontSize: '0.95rem' }}>
              You don't have a restaurant registered under your account yet. Create your restaurant profile to start listing menu items and receiving orders.
            </p>
            <button className="btn btn-primary" onClick={() => setShowAddModal(true)}>
              <FaPlus size={12} /> Register Your Restaurant
            </button>
          </div>
        )}

        <div className="search-filter-row">
          <div className="search-box-container">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search by restaurant name or cuisine..."
              className="form-control"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="cuisine-filters">
            {CUISINES.map((cuisine) => (
              <button
                key={cuisine}
                className={`cuisine-badge ${selectedCuisine === cuisine ? 'active' : ''}`}
                onClick={() => setSelectedCuisine(cuisine)}
              >
                {cuisine}
              </button>
            ))}
          </div>
        </div>
      </div>

      {loading ? (
        <Loader />
      ) : restaurants.length === 0 ? (
        <div className="empty-state">
          <FaUtensils size={48} />
          <h3 className="empty-state-title">No Restaurants Found</h3>
          <p className="empty-state-desc">We couldn't find any restaurants matching your preferences. Try clearing search filters.</p>
          {(search || selectedCuisine !== 'All') && (
            <button
              className="btn btn-secondary"
              onClick={() => {
                setSearch('')
                setSelectedCuisine('All')
              }}
            >
              Clear Filters
            </button>
          )}
        </div>
      ) : (
        <div className="restaurants-grid">
          {restaurants.map((restaurant) => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
        </div>
      )}

      {/* Add Restaurant Modal */}
      {showAddModal && (
        <div className="modal-overlay">
          <div className="modal-content glass-panel">
            <div className="modal-header">
              <h2 style={{ color: '#fff', fontSize: '1.4rem', fontWeight: 800 }}>Register Restaurant</h2>
              <button className="modal-close-btn" onClick={() => setShowAddModal(false)}>
                <FaTimes />
              </button>
            </div>

            {formError && (
              <div className="error-alert" style={{ marginBottom: '16px' }}>
                <span>{formError}</span>
              </div>
            )}

            <form onSubmit={handleCreateRestaurant} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div className="form-group">
                <label>RESTAURANT NAME *</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g., Luigi's Pizza Spot"
                  value={restName}
                  onChange={(e) => setRestName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>CUISINE TYPE *</label>
                <select
                  className="form-control"
                  value={restCuisine}
                  onChange={(e) => setRestCuisine(e.target.value)}
                  style={{ background: 'var(--bg-primary)' }}
                >
                  {CUISINES.slice(1).map((cuisine) => (
                    <option key={cuisine} value={cuisine}>
                      {cuisine}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>ADDRESS *</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g., 789 Maple Ave, Brooklyn"
                  value={restAddress}
                  onChange={(e) => setRestAddress(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>IMAGE URL (OPTIONAL)</label>
                <input
                  type="url"
                  className="form-control"
                  placeholder="e.g., https://unsplash.com/... (image path)"
                  value={restImg}
                  onChange={(e) => setRestImg(e.target.value)}
                />
              </div>

              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setShowAddModal(false)} disabled={formLoading}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary" disabled={formLoading}>
                  {formLoading ? 'Registering...' : 'Register'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Restaurants
