import { useState } from 'react'

const empty = { name: '', email: '', mobileNumber: '', department: '', designation: '',
  salary: '', joiningDate: '', status: 'ACTIVE', password: '', role: 'USER' }

const fields = [
  ['name', 'Name', { maxLength: 100 }],
  ['email', 'Email', { type: 'email', maxLength: 150 }],
  ['mobileNumber', 'Mobile number', { pattern: '[6-9][0-9]{9}', title: '10 digits starting with 6-9' }],
  ['department', 'Department', { maxLength: 100 }],
  ['designation', 'Designation', { maxLength: 100 }],
  ['salary', 'Salary (₹)', { type: 'number', min: '0.01', step: '0.01' }],
  ['joiningDate', 'Joining date', { type: 'date' }]
]

export default function EmployeeForm({ employee, onSave, onCancel }) {
  const [values, setValues] = useState(employee ? { ...employee, password: '' } : empty)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const change = (e) => setValues({ ...values, [e.target.name]: e.target.value })

  async function submit(e) {
    e.preventDefault()
    setSaving(true)
    setError('')
    try {
      await onSave({ ...values, salary: Number(values.salary), password: values.password || undefined })
    } catch (err) {
      setError(err.message)
      setSaving(false)
    }
  }

  return (
    <form className="panel" onSubmit={submit}>
      <h2>{employee ? 'Edit employee' : 'Add employee'}</h2>
      {fields.map(([key, label, props]) => (
        <label key={key}>{label}
          <input name={key} value={values[key]} onChange={change} required {...props} />
        </label>
      ))}
      <label>Status
        <select name="status" value={values.status} onChange={change}>
          <option value="ACTIVE">Active</option>
          <option value="INACTIVE">Inactive</option>
        </select>
      </label>
      <label>Role
        <select name="role" value={values.role} onChange={change}>
          <option value="USER">User</option>
          <option value="ADMIN">Admin</option>
        </select>
      </label>
      <label>{employee ? 'New password (optional)' : 'Password'}
        <input name="password" type="password" value={values.password} onChange={change}
          minLength={8} maxLength={72} required={!employee} autoComplete="new-password" />
      </label>
      {error && <p className="error" role="alert">{error}</p>}
      <div className="actions">
        <button className="primary" disabled={saving}>{saving ? 'Saving…' : 'Save employee'}</button>
        <button type="button" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  )
}
