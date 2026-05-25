import React from 'react'
import { BrowserRouter as Router, Route, Switch, Redirect } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import { CartProvider } from './context/CartContext'
import ProtectedRoute from './components/ProtectedRoute'
import Navbar from './components/Navbar'


// Import Pages
import Login from './pages/Login'
import Register from './pages/Register'
import Restaurants from './pages/Restaurants'
import RestaurantDetails from './pages/RestaurantDetails'
import Cart from './pages/Cart'
import Orders from './pages/Orders'
import OrderTracking from './pages/OrderTracking'
import AdminDashboard from './pages/AdminDashboard'
import OwnerDashboard from './pages/OwnerDashboard'
import DeliveryDashboard from './pages/DeliveryDashboard'
import DeliveryHistory from './pages/DeliveryHistory'
import NotFound from './pages/NotFound'

// A wrapper component that redirects owners, delivery partners, and admins to their dashboard
const DashboardDispatcher = () => {
  const { user } = useAuth()
  if (!user) return <Redirect to="/login" />
  
  if (user.role === 'owner') {
    return <OwnerDashboard />
  }
  if (user.role === 'delivery') {
    return <DeliveryDashboard />
  }
  if (user.role === 'admin') {
    return <Redirect to="/admin" />
  }
  return <Redirect to="/restaurants" />
}

const AppRoutes = () => {
  return (
    <div className="app-container">
      <Navbar />
      <main className="main-content">
        <Switch>
          {/* Public / Landing Redirect */}
          <Route exact path="/">
            <Redirect to="/restaurants" />
          </Route>

          {/* Authentication */}
          <Route exact path="/login" component={Login} />
          <Route exact path="/register" component={Register} />

          {/* Restaurants Listing & Detail */}
          <ProtectedRoute exact path="/restaurants" component={Restaurants} allowedRoles={['customer', 'owner', 'delivery', 'admin']} />
          <ProtectedRoute exact path="/restaurants/:id" component={RestaurantDetails} allowedRoles={['customer', 'owner', 'delivery', 'admin']} />

          {/* Customer Specific */}
          <ProtectedRoute exact path="/cart" component={Cart} allowedRoles={['customer']} />
          
          {/* Orders - Unified Order History list for client, active orders list for delivery/owner */}
          <ProtectedRoute exact path="/orders" component={Orders} allowedRoles={['customer', 'owner', 'delivery', 'admin']} />
          <ProtectedRoute exact path="/order/:id" component={OrderTracking} allowedRoles={['customer', 'owner', 'delivery', 'admin']} />

          {/* Unified Dashboard route dispatching to Owner or Delivery partner */}
          <ProtectedRoute exact path="/dashboard" component={DashboardDispatcher} allowedRoles={['owner', 'delivery']} />

          {/* Admin Specific */}
          <ProtectedRoute exact path="/admin" component={AdminDashboard} allowedRoles={['admin']} />
          <ProtectedRoute exact path="/delivery-history" component={DeliveryHistory} allowedRoles={['delivery']}/>
          {/* Fallback 404 */}
          <Route path="*" component={NotFound} />
        </Switch>
      </main>
    </div>
  )
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <CartProvider>
          <AppRoutes />
        </CartProvider>
      </AuthProvider>
    </Router>
  )
}

export default App
