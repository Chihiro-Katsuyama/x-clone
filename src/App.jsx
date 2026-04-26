import { useEffect, useState } from 'react'
import { supabase } from './supabaseClient'
import Auth from './components/Auth'
import Feed from './components/Feed'
import PostForm from './components/PostForm'

export default function App() {
  const [session, setSession] = useState(null)
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => setSession(session))
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
    })
    return () => subscription.unsubscribe()
  }, [])

  if (!session) return <Auth />

  return (
    <div style={{ maxWidth: 600, margin: '0 auto', padding: '1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #000', paddingBottom: '0.75rem', marginBottom: '1rem' }}>
        <h1 style={{ margin: 0, fontSize: '1.4rem' }}>𝕏 Clone</h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span style={{ fontSize: '0.85rem', color: '#666' }}>{session.user.email}</span>
          <button
            onClick={() => supabase.auth.signOut()}
            style={{ padding: '0.3rem 0.8rem', borderRadius: 6, border: '1px solid #ccc', cursor: 'pointer', background: '#fff' }}
          >
            ログアウト
          </button>
        </div>
      </div>
      <PostForm userId={session.user.id} onPosted={() => setRefreshKey(k => k + 1)} />
      <Feed refreshKey={refreshKey} />
    </div>
  )
}
