import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const session = localStorage.getItem('taskflow_session')
    if (session) {
      try {
        setUser(JSON.parse(session))
      } catch {}
    }
    setLoading(false)
  }, [])

  const login = (email, password, remember) => {
    const users = JSON.parse(localStorage.getItem('taskflow_users') || '[]')
    const found = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password)
    if (!found) return { success: false, error: 'Invalid email or password' }

    const userData = { id: found.id, name: found.name, email: found.email, createdAt: found.createdAt }
    setUser(userData)
    if (remember) {
      localStorage.setItem('taskflow_session', JSON.stringify(userData))
    } else {
      sessionStorage.setItem('taskflow_session', JSON.stringify(userData))
      localStorage.setItem('taskflow_session', JSON.stringify(userData))
    }
    return { success: true }
  }

  const signup = (name, email, password) => {
    const users = JSON.parse(localStorage.getItem('taskflow_users') || '[]')
    if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
      return { success: false, error: 'An account with this email already exists' }
    }
    const newUser = {
      id: Date.now().toString(),
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password,
      createdAt: new Date().toISOString()
    }
    users.push(newUser)
    localStorage.setItem('taskflow_users', JSON.stringify(users))
    return { success: true }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('taskflow_session')
    sessionStorage.removeItem('taskflow_session')
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
