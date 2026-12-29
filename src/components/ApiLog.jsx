export default function ApiLog({ last }) {
  if (!last) return null
  return (
    <section className="log">
      <h2>Last API response</h2>
      <p><code>{last.call}</code> returned <strong>{last.status}</strong></p>
      <pre>{last.data ? JSON.stringify(last.data, null, 2) : 'No response body'}</pre>
    </section>
  )
}
