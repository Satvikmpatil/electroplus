import { createContext, useContext, useState } from 'react'

// DEMO AUTH (frontend only). Accounts live in this browser's localStorage and passwords are
// only SHA-256 hashed. Replace with a real backend (hashing + sessions/JWT) before launch.
const AuthContext = createContext(null)

const read = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback } catch { return fallback }
}
const hash = async (text) => {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('')
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => read('ep_user', null))

  const login = (u) => {
    setUser(u)
    localStorage.setItem('ep_user', JSON.stringify(u))
  }

  const signUp = async ({ name, email, phone, password }) => {
    const users = read('ep_users', [])
    const key = email.trim().toLowerCase()
    if (users.some((u) => u.email === key)) throw new Error('An account with this email already exists. Please sign in.')
    const record = { name: name.trim(), email: key, phone: phone.trim(), role: 'customer', passwordHash: await hash(password) }
    localStorage.setItem('ep_users', JSON.stringify([...users, record]))
    login({ name: record.name, email: record.email, role: 'customer' })
  }

  const signIn = async ({ email, password }) => {
    const users = read('ep_users', [])
    const found = users.find((u) => u.email === email.trim().toLowerCase())
    if (!found || found.passwordHash !== (await hash(password))) throw new Error('Incorrect email or password.')
    login({ name: found.name, email: found.email, role: found.role })
  }

  const signOut = () => {
    setUser(null)
    localStorage.removeItem('ep_user')
  }

  return <AuthContext.Provider value={{ user, signUp, signIn, signOut }}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
