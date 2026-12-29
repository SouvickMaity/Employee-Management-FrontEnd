import { useState } from 'react'
import { getSession, login, logout } from './api.js'
import App from './App.jsx'
import Profile from './Profile.jsx'

export default function Root() {
  const [session, setSession] = useState(getSession)
  const [error, setError] = useState('')

  async function submit(e) {
    e.preventDefault()
    const form = new FormData(e.target)
    try {
      setSession(await login(form.get('email'), form.get('password')))
    } catch (err) {
      setError(err.message)
    }
  }

  if (!session) return (
    <main className="login">
      <form className="panel" onSubmit={submit}>
        <h2>Sign in</h2>
        <label>Email<input name="email" type="email" required /></label>
        <label>Password<input name="password" type="password" required /></label>
        {error && <p className="error" role="alert">{error}</p>}
        <button className="primary">Sign in</button>
      </form>
    </main>
  )
  return (
    <>
      <nav><button onClick={logout}>Sign out</button></nav>
      {session.role === 'ADMIN' ? <App /> : <Profile />}
    </>
  )
}
