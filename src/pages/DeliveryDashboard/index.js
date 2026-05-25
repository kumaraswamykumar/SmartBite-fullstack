import React from 'react'
import './index.css'

const DeliveryDashboard = () => {
  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">
        Delivery Partner Dashboard
      </h1>

      <div className="dashboard-cards">
        <div className="dashboard-card">
          <h2>Total Deliveries</h2>
          <p>86</p>
        </div>

        <div className="dashboard-card">
          <h2>Pending Deliveries</h2>
          <p>6</p>
        </div>

        <div className="dashboard-card">
          <h2>Completed Today</h2>
          <p>12</p>
        </div>
      </div>

      <div className="dashboard-section">
        <h2>Assigned Orders</h2>

        <table className="dashboard-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>#101</td>
              <td>Kumar</td>
              <td>Out for Delivery</td>
            </tr>

            <tr>
              <td>#102</td>
              <td>Ravi</td>
              <td>Delivered</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default DeliveryDashboard