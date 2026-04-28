'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function AdminLogin() {
  const router = useRouter()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      })

      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error ?? 'Erreur de connexion')
      }

      router.push('/admin')
      router.refresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur inconnue')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ maxWidth: 420, margin: '0 auto', padding: '2rem 1rem', fontFamily: 'Georgia, serif' }}>

      <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: '2rem', borderBottom: '0.5px solid #C4A882', paddingBottom: '1rem' }}>
        <span style={{ fontSize: '22px', letterSpacing: '8px', color: '#3D2E1E' }}>HĀAL</span>
        <span style={{ fontSize: '11px', letterSpacing: '3px', color: '#A89070', fontStyle: 'italic' }}>accès admin</span>
        <Link href="/" style={{ fontSize: '10px', letterSpacing: '2px', color: '#C4A882', marginLeft: 'auto', textDecoration: 'none' }}
          onMouseEnter={e => { e.currentTarget.style.color = '#8B7355' }}
          onMouseLeave={e => { e.currentTarget.style.color = '#C4A882' }}>
          ← questionnaire
        </Link>
      </div>

      <form onSubmit={handleSubmit} noValidate>

        <div style={{ marginBottom: '1.5rem' }}>
          <div style={{ fontSize: '10px', letterSpacing: '4px', color: '#A89070', marginBottom: '8px', borderLeft: '2px solid #C4A882', paddingLeft: '10px' }}>
            IDENTIFIANT
          </div>
          <input
            type="email"
            placeholder="adresse@email.com"
            value={username}
            onChange={e => setUsername(e.target.value)}
            required
            style={{
              width: '100%', border: '0.5px solid #C4A882', borderRadius: '8px',
              padding: '10px 14px', fontSize: '13px', fontFamily: 'Georgia, serif',
              color: '#3D2E1E', background: '#FAFAF8', outline: 'none',
            }}
            onFocus={e => { e.currentTarget.style.borderColor = '#8B7355' }}
            onBlur={e => { e.currentTarget.style.borderColor = '#C4A882' }}
          />
        </div>

        <div style={{ marginBottom: '1.5rem' }}>
          <div style={{ fontSize: '10px', letterSpacing: '4px', color: '#A89070', marginBottom: '8px', borderLeft: '2px solid #C4A882', paddingLeft: '10px' }}>
            MOT DE PASSE
          </div>
          <input
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
            style={{
              width: '100%', border: '0.5px solid #C4A882', borderRadius: '8px',
              padding: '10px 14px', fontSize: '13px', fontFamily: 'Georgia, serif',
              color: '#3D2E1E', background: '#FAFAF8', outline: 'none',
            }}
            onFocus={e => { e.currentTarget.style.borderColor = '#8B7355' }}
            onBlur={e => { e.currentTarget.style.borderColor = '#C4A882' }}
          />
        </div>

        {error && (
          <div style={{ fontSize: '11px', color: '#c0392b', marginBottom: '1rem', paddingLeft: '4px', fontStyle: 'italic' }}>
            {error}
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '2rem' }}>
          <button
            type="submit"
            disabled={loading}
            style={{
              border: '0.5px solid #3D2E1E', borderRadius: '20px', padding: '10px 28px',
              fontSize: '13px', color: '#3D2E1E', cursor: loading ? 'not-allowed' : 'pointer',
              fontFamily: 'Georgia, serif', background: 'transparent', letterSpacing: '2px',
              opacity: loading ? 0.5 : 1, transition: 'background 0.15s, color 0.15s',
            }}
            onMouseEnter={e => {
              if (!loading) {
                e.currentTarget.style.background = '#3D2E1E'
                e.currentTarget.style.color = '#F5F0E8'
              }
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'transparent'
              e.currentTarget.style.color = '#3D2E1E'
            }}
          >
            {loading ? 'Connexion…' : 'Accéder ↗'}
          </button>
        </div>

      </form>
    </div>
  )
}
