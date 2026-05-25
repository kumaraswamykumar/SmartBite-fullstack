import React, {
  useEffect,
  useState,
} from 'react'

import {useParams} from 'react-router-dom'

import Loader from '../../components/Loader'

import {api} from '../../services/api'

import './index.css'

const OrderTracking = () => {
  const {id} = useParams()

  const [order, setOrder] =
    useState(null)

  const [loading, setLoading] =
    useState(true)

  const fetchOrder = React.useCallback(async () => {
    try {
      const orders = await api.getOrders()
      const foundOrder = orders.find(item => Number(item.id) === Number(id))
      setOrder(foundOrder)
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }, [id])

  useEffect(() => {
    fetchOrder()

    const interval = setInterval(() => {
      fetchOrder()
    }, 5000)

    return () => clearInterval(interval)
  }, [fetchOrder])

  if (loading) {
    return <Loader />
  }

  if (!order) {
    return (
      <div className="empty-state">
        Order not found
      </div>
    )
  }

  return (
    <div className="tracking-container glass-panel">
      <h1>
        Order Tracking
      </h1>

      <h2>
        Order #{order.id}
      </h2>

      <div className="tracking-status">
        <div
          className={`track-step ${
            order.status ===
              'Placed' ||
            order.status ===
              'Preparing' ||
            order.status ===
              'Out for Delivery' ||
            order.status ===
              'Delivered'
              ? 'active'
              : ''
          }`}
        >
          Placed
        </div>

        <div
          className={`track-step ${
            order.status ===
              'Preparing' ||
            order.status ===
              'Out for Delivery' ||
            order.status ===
              'Delivered'
              ? 'active'
              : ''
          }`}
        >
          Preparing
        </div>

        <div
          className={`track-step ${
            order.status ===
              'Out for Delivery' ||
            order.status ===
              'Delivered'
              ? 'active'
              : ''
          }`}
        >
          Out for Delivery
        </div>

        <div
          className={`track-step ${
            order.status ===
            'Delivered'
              ? 'active'
              : ''
          }`}
        >
          Delivered
        </div>
      </div>
    </div>
  )
}

export default OrderTracking