'use client'

import { useState } from 'react'
import axios from 'axios'

export default function UserDetails({ userDetails, onShowPosts }) {
  const [postsLoading, setPostsLoading] = useState(false)

  const fetchUserPosts = async () => {
    if (!userDetails) return
    
    setPostsLoading(true)
    try {
      onShowPosts()
    } catch (error) {
      console.error('Error fetching user posts:', error)
    } finally {
      setPostsLoading(false)
    }
  }

  if (!userDetails) {
    return <p>Выберите пользователя для просмотра информации</p>
  }

  return (
    <div className="user-info">
      <h3>{userDetails.name}</h3>
      <p><strong>Username:</strong> {userDetails.username}</p>
      <p><strong>Email:</strong> {userDetails.email}</p>
      <p><strong>Телефон:</strong> {userDetails.phone}</p>
      <p><strong>Вебсайт:</strong> {userDetails.website}</p>
      
      <div className="address">
        <h4>Адрес:</h4>
        <p>{userDetails.address.street}, {userDetails.address.suite}</p>
        <p>{userDetails.address.city}, {userDetails.address.zipcode}</p>
      </div>

      <div className="company">
        <h4>Компания:</h4>
        <p>{userDetails.company.name}</p>
        <p>{userDetails.company.catchPhrase}</p>
      </div>

      <button 
        onClick={fetchUserPosts}
        className="show-posts-btn"
        disabled={postsLoading}
      >
        {postsLoading ? 'Загрузка...' : 'Отобразить посты пользователя'}
      </button>
    </div>
  )
}