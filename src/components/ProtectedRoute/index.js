import React from 'react'
import { Route, Redirect } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const ProtectedRoute = ({ component: Component, allowedRoles, ...rest }) => {
  const { user, loading } = useAuth()

  return (
    <Route
      {...rest}
      render={(props) => {
        if (loading) {
          return (
            <div className="loader-container">
              <div className="spinner"></div>
            </div>
          )
        }

        if (!user) {
          return <Redirect to="/login" />
        }

        if (allowedRoles && !allowedRoles.includes(user.role)) {
          // Redirect unauthorized users to their role's home page
          if (user.role === 'owner') return <Redirect to="/dashboard" />
          if (user.role === 'delivery') return <Redirect to="/dashboard" />
          if (user.role === 'admin') return <Redirect to="/admin" />
          return <Redirect to="/restaurants" />
        }

        return <Component {...props} />
      }}
    />
  )
}

export default ProtectedRoute
