export default function Filters({ filter, update }) {
  return (
      <div className="filters">
        <select aria-label="Filter type" value={filter.mode}
          onChange={(e) => update({ mode: e.target.value, text: '', status: '' })}>
          <option value="status">By status</option>
          <option value="name">By name</option>
          <option value="department">By department</option>
          <option value="id">By ID</option>
        </select>
        {filter.mode === 'status' ? (
          <select aria-label="Status" value={filter.status} onChange={(e) => update({ status: e.target.value })}>
            <option value="">All employees</option>
            <option value="ACTIVE">Active</option>
            <option value="INACTIVE">Inactive</option>
          </select>
        ) : (
          <input aria-label="Search text" type={filter.mode === 'id' ? 'number' : 'text'} min="1" placeholder={`Type ${filter.mode === 'id' ? 'an ID' : `a ${filter.mode}`}`} value={filter.text}
            onChange={(e) => update({ text: e.target.value })} />
        )}
      </div>
  )
}
