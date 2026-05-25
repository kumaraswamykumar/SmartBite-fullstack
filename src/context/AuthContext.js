import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react'

import Cookies from 'js-cookie'

const AuthContext = createContext()

export const AuthProvider = ({children}) => {
  const [user, setUser] = useState(null)

  const [token, setToken] = useState(null)

  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const jwtToken = Cookies.get('jwt_token')

    const storedUser =
      localStorage.getItem('user_details')

    if (jwtToken && storedUser) {
      setToken(jwtToken)

      setUser(JSON.parse(storedUser))
    }

    setLoading(false)
  }, [])

  // LOGIN
  const login = async (email, password) => {
    try {
      const response = await fetch(
        'http://localhost:5000/api/auth/login',
        {
          method: 'POST',

          headers: {
            'Content-Type':
              'application/json',
          },

          body: JSON.stringify({
            email,
            password,
          }),
        },
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(
          data.error || 'Login failed',
        )
      }

      // GET ALL USER DETAILS
      const {
        jwtToken,
        id,
        role,
        name,
        email: userEmail,
      } = data

      // SAVE JWT TOKEN
      Cookies.set('jwt_token', jwtToken, {
        expires: 7,
      })

      // SAVE USER DETAILS
      const userDetails = {
        id,
        name,
        role,
        email: userEmail,
      }

      localStorage.setItem(
        'user_details',
        JSON.stringify(userDetails),
      )

      setToken(jwtToken)

      setUser(userDetails)

      return userDetails
    } catch (error) {
      throw error
    }
  }

  // REGISTER
  const register = async (
    name,
    email,
    password,
    role,
  ) => {
    try {
      const response = await fetch(
        'http://localhost:5000/api/auth/register',
        {
          method: 'POST',

          headers: {
            'Content-Type':
              'application/json',
          },

          body: JSON.stringify({
            name,
            email,
            password,
            role,
          }),
        },
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(
          data.error ||
            'Registration failed',
        )
      }

      return data
    } catch (error) {
      throw error
    }
  }

  // LOGOUT
  const logout = () => {
    Cookies.remove('jwt_token')

    localStorage.removeItem(
      'user_details',
    )

    setUser(null)

    setToken(null)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () =>
  useContext(AuthContext)