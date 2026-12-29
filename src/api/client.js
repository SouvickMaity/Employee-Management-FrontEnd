import { getSession, logout } from './auth.js'

const BASE = import.meta.env.VITE_API_URL || 'http://localhost:8080/api/employees'

let listener = () => {}
export const onApiCall = (fn) => { listener = fn }

export async function request(path = '', options) {
  let res
  const call = `${options?.method || 'GET'} ${BASE}${path}`
  try {
    res = await fetch(BASE + path, { headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${getSession()?.token}` }, ...options })
  } catch {
    listener({ call, status: 'No response', data: null })
    throw new Error('Cannot reach the server. Check that the backend is running on port 8080.')
  }
  const data = res.status === 204 ? null : await res.json().catch(() => null)
  listener({ call, status: res.status, data })
  if (res.status === 401) logout()
  if (!res.ok) throw new Error(data?.detail || `Request failed (${res.status})`)
  return data
}

