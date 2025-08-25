import { useEffect, useState } from 'react'

export default function App() {
  const [message, setMessage] = useState('Loading...')

  useEffect(() => {
    fetch('/api/hello')
      .then(r => r.json())
      .then(d => setMessage(`${d.message} (at ${d.time})`))
      .catch(() => setMessage('API request failed'))
  }, [])

  return (
    <div style={{fontFamily: 'system-ui, sans-serif', padding: 24}}>
      <h1>React + Node.js in Docker</h1>
      <p>API says: <strong>{message}</strong></p>
      <p>Try editing <code>frontend/src/App.jsx</code> and reload.</p>
    </div>
  )
}
