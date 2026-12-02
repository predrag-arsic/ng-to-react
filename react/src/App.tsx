import { useState, type FormEvent } from 'react'

function App() {
  const [name, setName] = useState('')
  const [date, setDate] = useState('')

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    console.warn(JSON.stringify({ name, date }))
  }

  return (
    <main className="container">
      <form className="form" onSubmit={handleSubmit}>
        <h1>Simple form</h1>
        <label>
          Name
          <input type="text" name="name" value={name} onChange={(e) => setName(e.target.value)} required />
        </label>
        <label>
          Date
          <input type="date" name="date" value={date} onChange={(e) => setDate(e.target.value)} required />
        </label>
        <button type="submit">Submit</button>
      </form>
    </main>
  )
}

export default App
