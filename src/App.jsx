import { useState } from 'react'
import { getSession, logout } from './api/auth.js'
import AdminDashboard from './pages/AdminDashboard.jsx'
import Login from './pages/Login.jsx'
import Profile from './pages/Profile.jsx'

export default function App() {
  const [session, setSession] = useState(getSession)
  if (!session) return <Login onLogin={setSession} />

  return (
    <>
      <nav><button onClick={logout}>Sign out</button></nav>
      {session.role === 'ADMIN' ? <AdminDashboard /> : <Profile />}
    </>
  )
}
