import { useState, useEffect } from 'react'

export default function PasswordProtect({ children }) {
    const [isAuthenticated, setIsAuthenticated] = useState(false)
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        // Temporary dev bypass
        if (import.meta.env.DEV) {
            setIsAuthenticated(true)
            return
        }

        if (sessionStorage.getItem('authenticated') === 'true') {
            setIsAuthenticated(true)
        }
    }, [])

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        setError('')

        try {
            const response = await fetch('/api/verify-password', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ password })
            })

            console.log('Auth Response Status:', response.status);
            const data = await response.json()
            console.log('Auth Response Data:', data);

            if (data.success) {
                sessionStorage.setItem('authenticated', 'true')
                setIsAuthenticated(true)
                setPassword('')
            } else {
                setError('Wrong password')
            }
        } catch (err) {
            setError('Error verifying password. Please try again.')
            console.error('Auth error:', err)
        } finally {
            setLoading(false)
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
                    disabled={loading}
                    style={{
                        width: '100%',
                        padding: '12px',
                        marginBottom: '10px',
                        fontSize: '16px',
                        border: '1px solid #ddd',
                        borderRadius: '4px',
                        boxSizing: 'border-box',
                        opacity: loading ? 0.6 : 1
                    }}
                />
                {error && <p style={{ color: 'red', marginBottom: '10px', fontSize: '14px' }}>{error}</p>}
                <button
                    type="submit"
                    disabled={loading}
                    style={{
                        width: '100%',
                        padding: '12px',
                        fontSize: '16px',
                        backgroundColor: loading ? '#ccc' : '#0070f3',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: loading ? 'not-allowed' : 'pointer',
                        fontWeight: '600'
                    }}
                >
                    {loading ? 'Verifying...' : 'Submit'}
                </button>
            </form>
        </div>
    )
}