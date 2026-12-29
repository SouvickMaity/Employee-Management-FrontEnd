export default function EmployeeTable({ rows, onEdit, onDelete }) {
  return (
          <table>
            <thead><tr><th>ID</th><th>Employee</th><th>Department</th><th>Mobile</th><th className="num">Salary</th><th>Joined</th><th>Status</th><th></th></tr></thead>
            <tbody>
              {rows.map((e) => (
                <tr key={e.id}>
                  <td>{e.id}</td>
                  <td><strong>{e.name}</strong><small>{e.email}</small></td>
                  <td>{e.department}<small>{e.designation}</small></td>
                  <td>{e.mobileNumber}</td>
                  <td className="num">₹{Number(e.salary).toLocaleString('en-IN')}</td>
                  <td>{e.joiningDate}</td>
                  <td><span className={`status ${e.status}`}>{e.status === 'ACTIVE' ? 'Active' : 'Inactive'}</span></td>
                  <td className="actions">
                    <button onClick={() => onEdit(e)}>Edit</button>
                    <button className="danger" onClick={() => onDelete(e)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
  )
}
