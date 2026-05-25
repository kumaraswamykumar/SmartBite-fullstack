import React from 'react'
import { FaPlus, FaMinus, FaTrash } from 'react-icons/fa'
import './index.css'

const CartItem = ({ item, onIncrement, onDecrement, onRemove }) => {
  const { name, price, quantity, image_url, category } = item

  return (
    <div className="cart-item-row">
      <img src={image_url} alt={name} className="cart-item-img" />
      
      <div className="cart-item-details">
        <h4 className="cart-item-name">{name}</h4>
        <div className="cart-item-meta">
          <span className={`badge badge-${category}`}>{category}</span>
          <span className="cart-item-price">${price.toFixed(2)}</span>
        </div>
      </div>

      <div className="qty-selector">
        <button className="qty-btn" onClick={onDecrement}>
          <FaMinus size={10} />
        </button>
        <span className="qty-val">{quantity}</span>
        <button className="qty-btn" onClick={onIncrement}>
          <FaPlus size={10} />
        </button>
      </div>

      <div className="cart-item-subtotal">
        ${(price * quantity).toFixed(2)}
      </div>

      <button className="cart-item-remove-btn" onClick={onRemove} title="Remove Item">
        <FaTrash size={14} />
      </button>
    </div>
  )
}

export default CartItem
