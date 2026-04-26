import { useState } from 'react'
import { supabase } from '../supabaseClient'

export default function PostForm({ userId, onPosted }) {
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(false)

  const handlePost = async (e) => {
    e.preventDefault()
    if (!content.trim()) return
    setLoading(true)
    await supabase.from('posts').insert({ content: content.trim(), user_id: userId })
    setContent('')
    setLoading(false)
    onPosted()
  }

  return (
    <form onSubmit={handlePost} style={{ borderBottom: '1px solid #e5e7eb', paddingBottom: '1rem', marginBottom: '1rem' }}>
      <textarea
        value={content}
        onChange={e => setContent(e.target.value)}
        placeholder="いまどうしてる？"
        maxLength={280}
        rows={3}
        style={{ width: '100%', padding: '0.6rem', fontSize: '1rem', borderRadius: 6, border: '1px solid #ccc', resize: 'vertical', boxSizing: 'border-box' }}
      />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem' }}>
        <span style={{ fontSize: '0.85rem', color: content.length > 260 ? 'red' : '#666' }}>
          {content.length}/280
        </span>
        <button
          type="submit"
          disabled={loading || !content.trim()}
          style={{ padding: '0.5rem 1.2rem', borderRadius: 20, background: '#000', color: '#fff', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}
        >
          {loading ? '投稿中...' : '投稿'}
        </button>
      </div>
    </form>
  )
}
