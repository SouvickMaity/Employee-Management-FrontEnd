export default function Pagination({ page, pages, onChange }) {
  if (pages <= 1) return null
  return (
    <div className="actions pager">
      <button disabled={page === 0} onClick={() => onChange(page - 1)}>Previous</button>
      <span>Page {page + 1} of {pages}</span>
      <button disabled={page + 1 >= pages} onClick={() => onChange(page + 1)}>Next</button>
    </div>
  )
}
