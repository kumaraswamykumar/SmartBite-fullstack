import React from 'react'
import './index.css'

const OwnerDashboard = () => {
  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">
        Restaurant Owner Dashboard
      </h1>

      <div className="dashboard-cards">
        <div className="dashboard-card">
          <h2>Total Orders</h2>
          <p>128</p>
        </div>

        <div className="dashboard-card">
          <h2>Total Revenue</h2>
          <p>₹45,000</p>
        </div>

        <div className="dashboard-card">
          <h2>Menu Items</h2>
          <p>24</p>
        </div>

        <div className="dashboard-card">
          <h2>Pending Orders</h2>
          <p>12</p>
        </div>
      </div>

      <div className="dashboard-section">
        <h2>Recent Orders</h2>

        <table className="dashboard-table">
          <thead>
            <tr>
              <th>Customer</th>
              <th>Food</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>Kumar</td>
              <td>Veg Biryani</td>
              <td>Preparing</td>
            </tr>

            <tr>
              <td>Ravi</td>
              <td>Pizza</td>
              <td>Delivered</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default OwnerDashboard