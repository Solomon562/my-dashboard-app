import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { supabase } from '../utils/supabase'

export default function ProtectedRoute({ children }) {
  const [status, setStatus] = useState('loading') // 'loading' | 'authed' | 'guest'

  useEffect(() => {
    let cancelled = false

    const check = async () => {
      const { data } = await supabase.auth.getSession()
      if (cancelled) return
      setStatus(data?.session ? 'authed' : 'guest')
    }

    check()

    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!cancelled) setStatus(session ? 'authed' : 'guest')
    })

    return () => {
      cancelled = true
      sub?.subscription?.unsubscribe?.()
    }
  }, [])

  if (status === 'loading') {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#0b1220',
        color: '#cbd5e1',
        fontSize: 14,
      }}>
        <i className="fas fa-spinner fa-spin" style={{ marginRight: 10 }}></i>
        Checking session…
      </div>
    )
  }

  if (status === 'guest') {
    return <Navigate to="/login" replace />
  }

  return children
}