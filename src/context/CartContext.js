import React, { createContext, useContext, useState, useEffect } from 'react'

const CartContext = createContext()

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([])
  const [restaurantId, setRestaurantId] = useState(null)

  // Load cart from localStorage on mount
  useEffect(() => {
    const storedCart = localStorage.getItem('cart')
    const storedRestId = localStorage.getItem('cart_restaurant_id')
    if (storedCart) {
      setCart(JSON.parse(storedCart))
    }
    if (storedRestId) {
      setRestaurantId(parseInt(storedRestId))
    }
  }, [])

  // Helper to save to local storage
  const saveCart = (newCart, restId) => {
    setCart(newCart)
    setRestaurantId(restId)
    localStorage.setItem('cart', JSON.stringify(newCart))
    if (restId) {
      localStorage.setItem('cart_restaurant_id', restId.toString())
    } else {
      localStorage.removeItem('cart_restaurant_id')
    }
  }

  const addToCart = (item, restId) => {
    // If the cart is not empty and the restaurant ID is different, return false to indicate mismatch
    if (cart.length > 0 && restaurantId !== restId) {
      return { success: false, error: 'RESTAURANT_MISMATCH' }
    }

    const updatedCart = [...cart]
    const existingItemIdx = updatedCart.findIndex((i) => i.id === item.id)

    if (existingItemIdx > -1) {
      updatedCart[existingItemIdx].quantity += 1
    } else {
      updatedCart.push({ ...item, quantity: 1 })
    }

    saveCart(updatedCart, restId)
    return { success: true }
  }

  const removeFromCart = (itemId) => {
    const updatedCart = cart.filter((i) => i.id !== itemId)
    const nextRestId = updatedCart.length === 0 ? null : restaurantId
    saveCart(updatedCart, nextRestId)
  }

  const updateQuantity = (itemId, newQty) => {
    if (newQty <= 0) {
      removeFromCart(itemId)
      return
    }

    const updatedCart = cart.map((i) => {
      if (i.id === itemId) {
        return { ...i, quantity: newQty }
      }
      return i
    })
    saveCart(updatedCart, restaurantId)
  }

  const clearCart = () => {
    saveCart([], null)
  }

  const totalItems = cart.reduce((total, item) => total + item.quantity, 0)
  const totalAmount = cart.reduce((total, item) => total + item.price * item.quantity, 0)

  return (
    <CartContext.Provider
      value={{
        cart,
        restaurantId,
        totalItems,
        totalAmount,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
