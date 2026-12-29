import { useEffect, useState } from 'react'
import { getMe, updateMe, getColleagues } from '../api/employees.js'

export default function Profile() {
  const [me, setMe] = useState(null)
  const [password, setPassword] = useState('')
  const [search, setSearch] = useState('')
  const [people, setPeople] = useState([])
  const [message, setMessage] = useState('')

  useEffect(() => { getMe().then(setMe).catch((e) => setMessage(e.message)) }, [])
  useEffect(() => {
    let current = true
    getColleagues(search).then((list) => current && setPeople(list)).catch((e) => setMessage(e.message))
    return () => { current = false }
  }, [search, me?.name, me?.mobileNumber])

  async function save(e) {
    e.preventDefault()
    try {
      setMe(await updateMe({ name: me.name, mobileNumber: me.mobileNumber, password: password || undefined }))
      setPassword('')
      setMessage('Profile saved')
    } catch (err) {
      setMessage(err.message)
    }
  }

  if (!me) return <main><p>{message || 'Loading…'}</p></main>
  return (
    <main>
      <header><h1>My profile</h1></header>
      <form className="panel" onSubmit={save}>
        <p>{me.email}<br />{me.designation}, {me.department}<br />
          Salary ₹{Number(me.salary).toLocaleString('en-IN')}, joined {me.joiningDate}</p>
        <label>Name<input value={me.name} required maxLength={100}
          onChange={(e) => setMe({ ...me, name: e.target.value })} /></label>
        <label>Mobile number<input value={me.mobileNumber} required pattern="[6-9][0-9]{9}"
          onChange={(e) => setMe({ ...me, mobileNumber: e.target.value })} /></label>
        <label>New password (optional)<input type="password" value={password} minLength={8} maxLength={72}
          onChange={(e) => setPassword(e.target.value)} /></label>
        {message && <p role="status">{message}</p>}
        <button className="primary">Save profile</button>
      </form>
      <h2>My department</h2>
      <input aria-label="Search colleagues" placeholder="Search by name" value={search}
        onChange={(e) => setSearch(e.target.value)} />
      <div className="scroll">
        <table>
          <thead><tr><th>Name</th><th>Designation</th><th>Email</th><th>Mobile</th></tr></thead>
          <tbody>
            {people.map((p) => (
              <tr key={p.id}><td>{p.name}</td><td>{p.designation}</td><td>{p.email}</td><td>{p.mobileNumber}</td></tr>
            ))}
          </tbody>
        </table>
        {people.length === 0 && <p className="note">No one found.</p>}
      </div>
    </main>
  )
}
