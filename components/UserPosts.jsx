'use client'

import { useState, useEffect } from 'react'
import axios from 'axios'

export default function UserPosts({ userId, posts }) {
  const [userPosts, setUserPosts] = useState(posts || [])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const fetchPosts = async () => {
      if (!userId) return
      
      setLoading(true)
      try {
        const response = await axios.get(`https://jsonplaceholder.typicode.com/users/${userId}/posts`)
        setUserPosts(response.data)
      } catch (error) {
        console.error('Error fetching user posts:', error)
      } finally {
        setLoading(false)
      }
    }

    if (userId) {
      fetchPosts()
    } else {
      setUserPosts([])
    }
  }, [userId])

  if (loading) return <p>Загрузка постов...</p>
  if (!userId) return <p>Посты не загружены</p>

  return (
    <div className="posts-list">
      {userPosts.map(post => (
        <div key={post.id} className="post">
          <h3>{post.title}</h3>
          <p>{post.body}</p>
        </div>
      ))}
    </div>
  )
}