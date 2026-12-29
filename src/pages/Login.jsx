import { useState } from 'react'
import { login } from '../api/auth.js'

export default function Login({ onLogin }) {
  const [error, setError] = useState('')

  async function submit(e) {
    e.preventDefault()
    const form = new FormData(e.target)
    try {
      onLogin(await login(form.get('email'), form.get('password')))
    } catch (err) {
      setError(err.message)
    }
  }

  return (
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
}
