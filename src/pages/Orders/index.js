import React, {
  useEffect,
  useState,
} from 'react'

import {api} from '../../services/api'

import Loader from '../../components/Loader'

import './index.css'

const Orders = () => {
  const [orders, setOrders] =
    useState([])

  const [loading, setLoading] =
    useState(true)

  const [error, setError] =
    useState('')

  const fetchOrders =
    async () => {
      try {
        setLoading(true)

        const data =
          await api.getOrders()

        setOrders(data)
      } catch (error) {
        setError(
          error.message,
        )
      } finally {
        setLoading(false)
      }
    }

  useEffect(() => {
    fetchOrders()
  }, [])

  const updateStatus =
    async (id, status) => {
      try {
        await api.updateOrderStatus(
          id,
          status,
        )

        fetchOrders()
      } catch (error) {
        alert(error.message)
      }
    }

  if (loading) {
    return <Loader />
  }

  if (error) {
    return (
      <div className="error-alert">
        {error}
      </div>
    )
  }

  if (orders.length === 0) {
    return (
      <div className="empty-state">
        No orders found
      </div>
    )
  }

  return (
    <div className="orders-list">
      {orders.map(order => (
        <div
          className="order-item-card glass-panel"
          key={order.id}
        >
          <div className="order-card-header">
            <div>
              <h3>
                Order #
                {order.id}
              </h3>

              <p className="order-date">
                {new Date(
                  order.created_at,
                ).toLocaleString()}
              </p>
            </div>

            <span
              className={`order-status-badge order-status-${order.status.replace(
                /\s/g,
                '-',
              )}`}
            >
              {order.status}
            </span>
          </div>

          <div className="order-card-body">
            <div className="order-items-summary">
              <p>
                <strong>
                  Restaurant:
                </strong>{' '}
                {
                  order.restaurant_name
                }
              </p>

              <p>
                <strong>
                  Total:
                </strong>{' '}
                $
                {
                  order.total_amount
                }
              </p>

              <div className="order-items-box">
                <h4>
                  Ordered Items
                </h4>

                {order.items.map(
                  item => (
                    <div
                      className="order-item-detail"
                      key={item.id}
                    >
                      <span>
                        {
                          item.item_name
                        }
                      </span>

                      <span>
                        x
                        {
                          item.quantity
                        }
                      </span>
                    </div>
                  ),
                )}
              </div>
            </div>

            <div className="order-actions-summary">
              {order.status ===
                'Placed' && (
                <button
                  className="btn btn-primary"
                  onClick={() =>
                    updateStatus(
                      order.id,
                      'Preparing',
                    )
                  }
                >
                  Preparing
                </button>
              )}

              {order.status ===
                'Preparing' && (
                <button
                  className="btn btn-primary"
                  onClick={() =>
                    updateStatus(
                      order.id,
                      'Out for Delivery',
                    )
                  }
                >
                  Out for Delivery
                </button>
              )}

              {order.status ===
                'Out for Delivery' && (
                <button
                  className="btn btn-primary"
                  onClick={() =>
                    updateStatus(
                      order.id,
                      'Delivered',
                    )
                  }
                >
                  Delivered
                </button>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default Orders