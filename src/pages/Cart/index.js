import React, {useState} from 'react'

import {useHistory} from 'react-router-dom'

import {useCart} from '../../context/CartContext'

import {api} from '../../services/api'

import CartItem from '../../components/CartItem'

import {
  FaShoppingCart,
  FaArrowLeft,
  FaCheckCircle,
  FaExclamationCircle,
} from 'react-icons/fa'

import './index.css'

const Cart = () => {
  const {
    cart,
    restaurantId,
    totalAmount,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart()

  const history = useHistory()

  const [loading, setLoading] =
    useState(false)

  const [error, setError] =
    useState('')

  const [success, setSuccess] =
    useState('')

  // PLACE ORDER
  const handleCheckout =
    async () => {
      setError('')

      setSuccess('')

      // EMPTY CART CHECK
      if (cart.length === 0) {
        setError(
          'Cart is empty',
        )

        return
      }

      // RESTAURANT CHECK
      if (!restaurantId) {
        setError(
          'Restaurant not found',
        )

        return
      }

      try {
        setLoading(true)

        // CREATE ORDER ITEMS
        const orderItems =
          cart.map(item => ({
            menu_item_id:
              item.id,

            quantity:
              item.quantity,
          }))

        console.log(
          'Sending Order:',
          {
            restaurantId,
            orderItems,
          },
        )

        // API CALL
        const response =
          await api.createOrder(
            restaurantId,
            orderItems,
          )

        console.log(
          'Order Response:',
          response,
        )

        // SUCCESS
        setSuccess(
          `Order #${response.orderId} placed successfully`,
        )

        // CLEAR CART
        clearCart()

        // REDIRECT
        setTimeout(() => {
          history.push(
            '/orders',
          )
        }, 1500)
      } catch (error) {
        console.log(error)

        setError(
          error.message ||
            'Failed to place order',
        )
      } finally {
        setLoading(false)
      }
    }

  // EMPTY CART UI
  if (
    cart.length === 0 &&
    !success
  ) {
    return (
      <div className="cart-empty-state">
        <div className="empty-state glass-panel">
          <FaShoppingCart
            size={48}
          />

          <h2 className="empty-state-title">
            Your Cart is Empty
          </h2>

          <p className="empty-state-desc">
            Add food items to place
            your order
          </p>

          <button
            className="btn btn-primary"
            onClick={() =>
              history.push(
                '/restaurants',
              )
            }
          >
            <FaArrowLeft
              size={12}
            />

            Browse Restaurants
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="cart-page">
      <h1 className="page-title">
        My Cart
      </h1>

      <p className="page-subtitle">
        Review your items and place
        your order
      </p>

      {/* ERROR */}
      {error && (
        <div className="error-alert">
          <FaExclamationCircle />

          <span>{error}</span>
        </div>
      )}

      {/* SUCCESS */}
      {success && (
        <div className="success-alert">
          <FaCheckCircle />

          <span>{success}</span>
        </div>
      )}

      <div className="cart-grid-container">
        {/* LEFT */}
        <div className="cart-items-section glass-panel">
          <div className="cart-items-list">
            {cart.map(item => (
              <CartItem
                key={item.id}
                item={item}
                onIncrement={() =>
                  updateQuantity(
                    item.id,
                    item.quantity +
                      1,
                  )
                }
                onDecrement={() =>
                  updateQuantity(
                    item.id,
                    item.quantity -
                      1,
                  )
                }
                onRemove={() =>
                  removeFromCart(
                    item.id,
                  )
                }
              />
            ))}
          </div>

          <div
            style={{
              marginTop: '20px',
            }}
          >
            <button
              className="btn btn-secondary"
              onClick={() =>
                history.push(
                  '/restaurants',
                )
              }
            >
              <FaArrowLeft
                size={12}
              />

              Add More Items
            </button>
          </div>
        </div>

        {/* RIGHT */}
        <div className="cart-summary-section glass-panel">
          <h3 className="cart-summary-title">
            Order Summary
          </h3>

          <div className="summary-row">
            <span>
              Items Subtotal
            </span>

            <span>
              $
              {totalAmount.toFixed(
                2,
              )}
            </span>
          </div>

          <div className="summary-row">
            <span>
              Delivery Fee
            </span>

            <span className="free-text">
              FREE
            </span>
          </div>

          <div className="summary-row">
            <span>
              Taxes
            </span>

            <span>$0.00</span>
          </div>

          <div className="summary-row total">
            <span>
              Total Amount
            </span>

            <span>
              $
              {totalAmount.toFixed(
                2,
              )}
            </span>
          </div>

          <button
            className="btn btn-primary checkout-btn"
            onClick={
              handleCheckout
            }
            disabled={loading}
          >
            {loading
              ? 'Placing Order...'
              : 'Place Order'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default Cart