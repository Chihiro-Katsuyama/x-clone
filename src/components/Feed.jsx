import { useEffect, useState } from 'react'
import { supabase } from '../supabaseClient'
import PostCard from './PostCard'

export default function Feed({ refreshKey }) {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true)
      const { data } = await supabase
        .from('posts')
        .select('*')
        .order('created_at', { ascending: false })
      setPosts(data || [])
      setLoading(false)
    }
    fetchPosts()
  }, [refreshKey])

  if (loading) return <p style={{ color: '#9ca3af' }}>読み込み中...</p>
  if (posts.length === 0) return <p style={{ color: '#9ca3af' }}>まだ投稿がありません。</p>

  return (
    <div>
      {posts.map(post => <PostCard key={post.id} post={post} />)}
    </div>
  )
}
