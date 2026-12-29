const BASE = import.meta.env.VITE_API_URL || 'http://localhost:8080/api/employees'

export const getSession = () => JSON.parse(sessionStorage.getItem('session') || 'null')
export function logout() { sessionStorage.removeItem('session'); location.reload() }

export async function login(email, password) {
  const res = await fetch(new URL('../auth/login', BASE + '/'), { method: 'POST',
    headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }) })
  const data = await res.json().catch(() => null)
  if (!res.ok) throw new Error(data?.detail || 'Login failed')
  sessionStorage.setItem('session', JSON.stringify(data))
  return data
}

