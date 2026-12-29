import { request } from './client.js'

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
