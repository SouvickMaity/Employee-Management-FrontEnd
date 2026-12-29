import { useEffect, useState } from 'react'
import { saveEmployee, deleteEmployee } from '../api/employees.js'
import { onApiCall } from '../api/client.js'
import useEmployees from '../hooks/useEmployees.js'
import ApiLog from '../components/ApiLog.jsx'
import EmployeeForm from '../components/EmployeeForm.jsx'
import EmployeeTable from '../components/EmployeeTable.jsx'
import Filters from '../components/Filters.jsx'
import Pagination from '../components/Pagination.jsx'

export default function AdminDashboard() {
  const { filter, update, rows, pages, error, setError, loading, load } = useEmployees()
  const [editing, setEditing] = useState(undefined) // undefined: closed, null: new
  const [last, setLast] = useState(null)

  useEffect(() => { onApiCall(setLast) }, [])

  async function save(body) {
    await saveEmployee(editing?.id, body)
    setEditing(undefined)
    load()
  }

  async function remove(emp) {
    if (!window.confirm(`Delete ${emp.name}?`)) return
    try {
      await deleteEmployee(emp.id)
      load()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <main>
      <header>
        <h1>Staff register</h1>
        <button className="primary" onClick={() => setEditing(null)}>Add employee</button>
      </header>
      <Filters filter={filter} update={update} />
      {error && <p className="error" role="alert">{error}</p>}

      <div className={editing !== undefined ? 'layout open' : 'layout'}>
        <div className="scroll">
          <EmployeeTable rows={rows} onEdit={setEditing} onDelete={remove} />
          {loading && <p className="note">Loading…</p>}
          {!loading && !error && rows.length === 0 && <p className="note">No employees found.</p>}
          <Pagination page={filter.page} pages={pages} onChange={(page) => update({ page })} />
        </div>
        {editing !== undefined && (
          <EmployeeForm key={editing?.id ?? 'new'} employee={editing} onSave={save} onCancel={() => setEditing(undefined)} />
        )}
      </div>
      <ApiLog last={last} />
    </main>
  )
}
