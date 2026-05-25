import React from 'react'
import './index.css'

const AdminDashboard = () => {
  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">
        Admin Dashboard
      </h1>

      <div className="dashboard-cards">
        <div className="dashboard-card">
          <h2>Total Users</h2>
          <p>250</p>
        </div>

        <div className="dashboard-card">
          <h2>Restaurants</h2>
          <p>40</p>
        </div>

        <div className="dashboard-card">
          <h2>Total Orders</h2>
          <p>520</p>
        </div>

        <div className="dashboard-card">
          <h2>Delivery Partners</h2>
          <p>35</p>
        </div>
      </div>

      <div className="dashboard-section">
        <h2>Recent Orders</h2>

        <table className="dashboard-table">
          <thead>
            <tr>
              <th>Customer</th>
              <th>Restaurant</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>Kumar</td>
              <td>Food Palace</td>
              <td>Out for Delivery</td>
            </tr>

            <tr>
              <td>Rahul</td>
              <td>Pizza Hub</td>
              <td>Delivered</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default AdminDashboard