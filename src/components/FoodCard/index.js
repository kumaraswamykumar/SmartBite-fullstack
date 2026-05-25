import React from 'react'
import { FaStar, FaPlus, FaMinus, FaEdit, FaTrash } from 'react-icons/fa'
import { useCart } from '../../context/CartContext'
import './index.css'

const FoodCard = ({ item, restaurantId, userRole, onEdit, onDelete }) => {
  const { cart, addToCart, updateQuantity } = useCart()
  const { id, name, description, price, category, rating, image_url, is_available } = item

  // Find item in cart to show current quantity
  const cartItem = cart.find((i) => i.id === id)
  const quantity = cartItem ? cartItem.quantity : 0

  const handleAdd = () => {
    const result = addToCart(item, restaurantId)
    if (result && !result.success && result.error === 'RESTAURANT_MISMATCH') {
      alert('You can only add items from one restaurant at a time. Please clear your cart first.')
    }
  }

  const handleIncrement = () => {
    updateQuantity(id, quantity + 1)
  }

  const handleDecrement = () => {
    updateQuantity(id, quantity - 1)
  }

  return (
    <div className="food-card glass-panel">
      {/* Unavailable overlay */}
      {!is_available && (
        <div className="unavailable-overlay">
          <div className="unavailable-badge">Unavailable</div>
        </div>
      )}

      <div className="food-card-img-container">
        <img src={image_url} alt={name} className="food-card-img" />
        <span className={`badge food-card-category-indicator badge-${category}`}>
          {category === 'veg' ? 'Veg' : 'Non-Veg'}
        </span>
      </div>

      <div className="food-card-content">
        <div className="food-card-header">
          <h4 className="food-card-name">{name}</h4>
          <div className="food-card-rating">
            <FaStar />
            <span>{rating ? rating.toFixed(1) : '4.0'}</span>
          </div>
        </div>
        <p className="food-card-description">{description}</p>
        
        <div className="food-card-footer">
          <span className="food-card-price">${price.toFixed(2)}</span>
          
          <div className="food-card-actions">
            {userRole === 'customer' && (
              <>
                {quantity === 0 ? (
                  <button className="btn btn-primary btn-sm" onClick={handleAdd}>
                    <FaPlus size={12} /> Add to Cart
                  </button>
                ) : (
                  <div className="qty-selector">
                    <button className="qty-btn" onClick={handleDecrement}>
                      <FaMinus size={10} />
                    </button>
                    <span className="qty-val">{quantity}</span>
                    <button className="qty-btn" onClick={handleIncrement}>
                      <FaPlus size={10} />
                    </button>
                  </div>
                )}
              </>
            )}

            {userRole === 'owner' && (
              <div className="owner-actions">
                <button className="btn-icon btn-icon-edit" onClick={() => onEdit(item)} title="Edit Item">
                  <FaEdit size={14} />
                </button>
                <button className="btn-icon btn-icon-delete" onClick={() => onDelete(id)} title="Delete Item">
                  <FaTrash size={14} />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default FoodCard
