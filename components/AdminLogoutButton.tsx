'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'

export default function AdminLogoutButton() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  const handleLogout = async () => {
    setLoading(true)
    await fetch('/api/admin/logout', { method: 'POST' })
    router.push('/admin/login')
    router.refresh()
  }

  return (
    <button
      onClick={handleLogout}
      disabled={loading}
      style={{
        border: '0.5px solid #C4A882',
        borderRadius: '20px',
        padding: '5px 14px',
        fontSize: '10px',
        letterSpacing: '2px',
        color: '#A89070',
        cursor: loading ? 'not-allowed' : 'pointer',
        fontFamily: 'Georgia, serif',
        background: 'transparent',
        transition: 'background 0.15s, color 0.15s',
        opacity: loading ? 0.5 : 1,
      }}
      onMouseEnter={e => {
        e.currentTarget.style.background = '#3D2E1E'
        e.currentTarget.style.color = '#F5F0E8'
        e.currentTarget.style.borderColor = '#3D2E1E'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.background = 'transparent'
        e.currentTarget.style.color = '#A89070'
        e.currentTarget.style.borderColor = '#C4A882'
      }}
    >
      {loading ? '…' : 'SORTIR'}
    </button>
  )
}
