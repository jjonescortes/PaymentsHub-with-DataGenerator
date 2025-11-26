import { useState, useEffect } from 'react'

export default function PasswordProtect({ children }) {
    const [isAuthenticated, setIsAuthenticated] = useState(false)
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')

    useEffect(() => {
        if (sessionStorage.getItem('authenticated') === 'true') {
            setIsAuthenticated(true)
        }
    }, [])

    const handleSubmit = (e) => {
        e.preventDefault()

        if (password === import.meta.env.VITE_PASSWORD) {
            sessionStorage.setItem('authenticated', 'true')
            setIsAuthenticated(true)
            setError('')
        } else {
            setError('Wrong password')
        }
    }

    if (isAuthenticated) {
        return children
    }

    return (
        <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            minHeight: '100vh',
            backgroundColor: '#f5f5f5'
        }}>
            <form onSubmit={handleSubmit} style={{
                padding: '40px',
                backgroundColor: 'white',
                border: '1px solid #ddd',
                borderRadius: '8px',
                width: '100%',
                maxWidth: '400px',
                boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
            }}>
                <h2 style={{ marginBottom: '20px', textAlign: 'center' }}>Enter Password</h2>
                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Password"
                    required
                    style={{
                        width: '100%',
                        padding: '12px',
                        marginBottom: '10px',
                        fontSize: '16px',
                        border: '1px solid #ddd',
                        borderRadius: '4px',
                        boxSizing: 'border-box'
                    }}
                />
                {error && <p style={{ color: 'red', marginBottom: '10px', fontSize: '14px' }}>{error}</p>}
                <button type="submit" style={{
                    width: '100%',
                    padding: '12px',
                    fontSize: '16px',
                    backgroundColor: '#0070f3',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontWeight: '600'
                }}>
                    Submit
                </button>
            </form>
        </div>
    )
}