import { createContext, useContext, useState } from 'react'
import api from '../api/axios'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('user')) || null }
    catch { return null }
  })

  const login = async (username, password) => {
    const res = await api.post('/auth/login', { username, password })
    const { token, username: uname, email } = res.data
    localStorage.setItem('jwt', token)
    localStorage.setItem('user', JSON.stringify({ username: uname, email }))
    setUser({ username: uname, email })
  }

  const register = async (username, email, password) => {
    const res = await api.post('/auth/register', { username, email, password })
    const { token, username: uname, email: em } = res.data
    localStorage.setItem('jwt', token)
    localStorage.setItem('user', JSON.stringify({ username: uname, email: em }))
    setUser({ username: uname, email: em })
  }

  const logout = () => {
    localStorage.removeItem('jwt')
    localStorage.removeItem('user')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
