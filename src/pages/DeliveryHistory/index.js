import React, {
  useEffect,
  useState,
} from 'react'

import {api} from '../../services/api'

import Loader from '../../components/Loader'

import {
  FaMotorcycle,
  FaCheckCircle,
  FaClock,
} from 'react-icons/fa'

import './index.css'

const DeliveryHistory = () => {
  const [deliveries, setDeliveries] =
    useState([])

  const [loading, setLoading] =
    useState(true)

  const [error, setError] =
    useState('')

  const fetchDeliveries =
    async () => {
      try {
        setLoading(true)

        const data =
          await api.getMyDeliveries()

        console.log(
          'Deliveries:',
          data,
        )

        setDeliveries(data)
      } catch (err) {
        setError(
          err.message,
        )
      } finally {
        setLoading(false)
      }
    }

  useEffect(() => {
    fetchDeliveries()
  }, [])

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

  if (deliveries.length === 0) {
    return (
      <div className="empty-state">
        <FaMotorcycle size={50} />

        <h2>
          No Deliveries Found
        </h2>

        <p>
          Delivery history
          will appear here
        </p>
      </div>
    )
  }

  return (
    <div className="delivery-history-page">
      <h1 className="page-title">
        Delivery History
      </h1>

      <div className="delivery-grid">
        {deliveries.map(
          delivery => (
            <div
              className="delivery-card glass-panel"
              key={
                delivery.delivery_id
              }
            >
              <div className="delivery-header">
                <div>
                  <h2>
                    Order #
                    {
                      delivery.order_id
                    }
                  </h2>

                  <p className="delivery-date">
                    {new Date(
                      delivery.order_created_at,
                    ).toLocaleString()}
                  </p>
                </div>

                <span
                  className={`delivery-badge ${
                    delivery.order_status ===
                    'Delivered'
                      ? 'delivered'
                      : 'pending'
                  }`}
                >
                  {
                    delivery.order_status
                  }
                </span>
              </div>

              <div className="delivery-body">
                <p>
                  <strong>
                    Restaurant:
                  </strong>{' '}
                  {
                    delivery.restaurant_name
                  }
                </p>

                <p>
                  <strong>
                    Customer:
                  </strong>{' '}
                  {
                    delivery.customer_name
                  }
                </p>

                <p>
                  <strong>
                    Address:
                  </strong>{' '}
                  {
                    delivery.restaurant_address
                  }
                </p>

                <p>
                  <strong>
                    Total:
                  </strong>{' '}
                  $
                  {
                    delivery.total_amount
                  }
                </p>

                <div className="delivery-items">
                  <h4>
                    Items
                  </h4>

                  {delivery.items.map(
                    item => (
                      <div
                        key={
                          item.id
                        }
                        className="delivery-item"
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

              <div className="delivery-footer">
                {delivery.order_status ===
                'Delivered' ? (
                  <div className="status-completed">
                    <FaCheckCircle />

                    Completed
                  </div>
                ) : (
                  <div className="status-pending">
                    <FaClock />

                    In Progress
                  </div>
                )}
              </div>
            </div>
          ),
        )}
      </div>
    </div>
  )
}

export default DeliveryHistory