import { useEffect, useState, type FormEvent } from 'react'

interface FormState {
  name: string
  date: string
}

const API_URL = 'http://localhost:3001/api/form'

function App() {
  const [name, setName] = useState('')
  const [date, setDate] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    fetch(API_URL, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json() as Promise<FormState>
      })
      .then((state) => {
        setName(state.name)
        setDate(state.date)
        setLoading(false)
      })
      .catch((err) => {
        if (controller.signal.aborted) return
        console.error(err)
        setError('Could not load form data.')
        setLoading(false)
      })

    return () => controller.abort()
  }, [])

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    console.warn(JSON.stringify({ name, date }))
  }

  return (
    <main className="container">
      <form className="form" onSubmit={handleSubmit}>
        <h1>Simple form</h1>
        {loading && <p className="status">Loading…</p>}
        {error && <p className="status status-error">{error}</p>}
        <label>
          Name
          <input
            type="text"
            name="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            disabled={loading}
            required
          />
        </label>
        <label>
          Date
          <input
            type="date"
            name="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            disabled={loading}
            required
          />
        </label>
        <button type="submit" disabled={loading}>
          Submit
        </button>
      </form>
    </main>
  )
}

export default App
