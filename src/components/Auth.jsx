import { useState } from 'react'
import { supabase } from '../supabaseClient'

export default function Auth() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isSignUp, setIsSignUp] = useState(false)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    setLoading(true)
    const { error } = isSignUp
      ? await supabase.auth.signUp({ email, password })
      : await supabase.auth.signInWithPassword({ email, password })
    if (error) setError(error.message)
    setLoading(false)
  }

  return (
    <div style={{ maxWidth: 400, margin: '4rem auto', padding: '0 1rem' }}>
      <h1 style={{ marginBottom: '0.25rem' }}>𝕏 Clone</h1>
      <h2 style={{ marginBottom: '1.5rem', fontWeight: 'normal' }}>
        {isSignUp ? 'アカウントを作成' : 'ログイン'}
      </h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        <input
          type="email"
          placeholder="メールアドレス"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
          style={{ padding: '0.6rem', fontSize: '1rem', borderRadius: 6, border: '1px solid #ccc' }}
        />
        <input
          type="password"
          placeholder="パスワード"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
          style={{ padding: '0.6rem', fontSize: '1rem', borderRadius: 6, border: '1px solid #ccc' }}
        />
        {error && <p style={{ color: 'red', margin: 0 }}>{error}</p>}
        <button
          type="submit"
          disabled={loading}
          style={{ padding: '0.6rem', fontSize: '1rem', borderRadius: 6, cursor: 'pointer', background: '#000', color: '#fff', border: 'none' }}
        >
          {loading ? '処理中...' : isSignUp ? 'サインアップ' : 'ログイン'}
        </button>
      </form>
      <p style={{ marginTop: '1rem', textAlign: 'center' }}>
        <button
          onClick={() => { setIsSignUp(!isSignUp); setError(null) }}
          style={{ background: 'none', border: 'none', color: '#1d9bf0', cursor: 'pointer', fontSize: '0.95rem' }}
        >
          {isSignUp ? 'すでにアカウントをお持ちの方はこちら' : 'アカウントをお持ちでない方はこちら'}
        </button>
      </p>
    </div>
  )
}
