import Cookies from 'js-cookie'

// ✅ CHANGE ONLY THIS LINE
const API_BASE_URL = 'http://localhost:5000'

const request = async (endpoint, options = {}) => {
  const token = Cookies.get('jwt_token')

  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  }

  if (token) {
    headers['Authorization'] = `Bearer ${token}`
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.error || 'Something went wrong')
  }

  return data
}

export const api = {
  // AUTH
  register: (name, email, password, role) =>
    request('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password, role }),
    }),

  login: (email, password) =>
    request('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  getUsers: (role) => {
    const query = role ? `?role=${role}` : ''
    return request(`/api/auth/users${query}`)
  },

  // RESTAURANTS
  getRestaurants: (search = '', cuisine = '') => {
    const params = new URLSearchParams()

    if (search) params.append('search', search)
    if (cuisine) params.append('cuisine', cuisine)

    const query = params.toString() ? `?${params.toString()}` : ''

    return request(`/api/restaurants${query}`)
  },

  getRestaurantById: (id) =>
    request(`/api/restaurants/${id}`),

  createRestaurant: (restaurantData) =>
    request('/api/restaurants', {
      method: 'POST',
      body: JSON.stringify(restaurantData),
    }),

  // MENU
  createMenuItem: (itemData) =>
    request('/api/menu', {
      method: 'POST',
      body: JSON.stringify(itemData),
    }),

  updateMenuItem: (id, itemData) =>
    request(`/api/menu/${id}`, {
      method: 'PUT',
      body: JSON.stringify(itemData),
    }),

  deleteMenuItem: (id) =>
    request(`/api/menu/${id}`, {
      method: 'DELETE',
    }),

  // ORDERS
  createOrder: (restaurantId, items) =>
    request('/api/orders', {
      method: 'POST',
      body: JSON.stringify({
        restaurant_id: Number(restaurantId),
        items,
      }),
    }),

  getOrders: () =>
    request('/api/orders'),

  getOrderById: (id) =>
    request(`/api/orders/${id}`),

  updateOrderStatus: (id, status) =>
    request(`/api/orders/${id}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    }),

  // DELIVERY
  assignDelivery: (orderId, deliveryPartnerId) =>
    request('/api/delivery/assign', {
      method: 'POST',
      body: JSON.stringify({
        order_id: orderId,
        delivery_partner_id: deliveryPartnerId,
      }),
    }),

  getMyDeliveries: () =>
    request('/api/delivery/my'),
}