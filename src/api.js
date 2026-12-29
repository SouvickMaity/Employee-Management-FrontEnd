const BASE = import.meta.env.VITE_API_URL || 'http://localhost:8080/api/employees'

export const getSession = () => JSON.parse(sessionStorage.getItem('session') || 'null')
export function logout() { sessionStorage.removeItem('session'); location.reload() }

export async function login(email, password) {
  const res = await fetch(new URL('../auth/login', BASE + '/'), { method: 'POST',
    headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }) })
  const data = await res.json().catch(() => null)
  if (res.status === 401) logout()
  if (!res.ok) throw new Error(data?.detail || 'Login failed')
  sessionStorage.setItem('session', JSON.stringify(data))
  return data
}

let listener = () => {}
export const onApiCall = (fn) => { listener = fn }

async function request(path = '', options) {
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
  if (!res.ok) throw new Error(data?.detail || `Request failed (${res.status})`)
  return data
}

export const listEmployees = ({ id, name, department, status, page }) => {
  if (id) return request(`/${encodeURIComponent(id)}`).then((employee) => [employee])
  if (name) return request(`/search?name=${encodeURIComponent(name)}`)
  if (department) return request(`/department/${encodeURIComponent(department)}`)
  const q = new URLSearchParams({ page, size: 10, sort: 'name,asc' })
  if (status) q.set('status', status)
  return request(`?${q}`)
}
export const saveEmployee = (id, body) =>
  request(id ? `/${id}` : '', { method: id ? 'PUT' : 'POST', body: JSON.stringify(body) })
export const deleteEmployee = (id) => request(`/${id}`, { method: 'DELETE' })
export const getMe = () => request('/me')
export const updateMe = (body) => request('/me', { method: 'PUT', body: JSON.stringify(body) })
export const getColleagues = (name) => request(`/colleagues?name=${encodeURIComponent(name)}`)
