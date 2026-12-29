import { useCallback, useEffect, useRef, useState } from 'react'
import { listEmployees } from '../api/employees.js'

export default function useEmployees() {
  const [filter, setFilter] = useState({ mode: 'status', text: '', status: '', page: 0 })
  const [rows, setRows] = useState([])
  const [pages, setPages] = useState(1)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const latest = useRef(0)

  const load = useCallback(async () => {
    const ticket = ++latest.current
    setLoading(true)
    setError('')
    try {
      const data = await listEmployees({
        id: filter.mode === 'id' ? filter.text.trim() : '',
        name: filter.mode === 'name' ? filter.text.trim() : '',
        department: filter.mode === 'department' ? filter.text.trim() : '',
        status: filter.status,
        page: filter.page
      })
      if (ticket !== latest.current) return
      const total = data.page?.totalPages ?? 1
      if (filter.page > 0 && filter.page >= total) {
        setFilter((f) => ({ ...f, page: f.page - 1 }))
        return
      }
      setRows(Array.isArray(data) ? data : data.content)
      setPages(total)
    } catch (err) {
      if (ticket !== latest.current) return
      setRows([])
      setError(err.message)
    }
    setLoading(false)
  }, [filter])

  useEffect(() => { load() }, [load])

  const update = (changes) => setFilter((f) => ({ ...f, page: 0, ...changes }))

  return { filter, update, rows, pages, error, setError, loading, load }
}
