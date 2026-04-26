export default function PostCard({ post }) {
  return (
    <div style={{ borderBottom: '1px solid #e5e7eb', padding: '0.9rem 0' }}>
      <p style={{ margin: '0 0 0.3rem', whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>{post.content}</p>
      <small style={{ color: '#9ca3af' }}>
        {new Date(post.created_at).toLocaleString('ja-JP')}
      </small>
    </div>
  )
}
