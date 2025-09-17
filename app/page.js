'use client'

import { useState } from 'react'
import UsersTable from '../components/UsersTable'
import UserDetails from '../components/UserDetails'
import UserPosts from '../components/UserPosts'
import './globals.css'

export default function Home() {
  const [selectedUser, setSelectedUser] = useState(null)
  const [userDetails, setUserDetails] = useState(null)
  const [userPosts, setUserPosts] = useState([])

  const handleUserSelect = (user) => {
    setSelectedUser(user.id)
    setUserDetails(user)
    setUserPosts([]) 
  }

  return (
    <div className="app">
      <h1>Таблица пользователей</h1>
      
      <section className="users-table">
        <h2>Список пользователей</h2>
        <UsersTable onUserSelect={handleUserSelect} />
      </section>

      <section className="user-details">
        <h2>Подробная информация</h2>
        <UserDetails 
          userDetails={userDetails} 
          onShowPosts={() => setUserPosts(userDetails ? userDetails.id : null)}
        />
      </section>

      <section className="user-posts">
        <h2>Посты пользователя</h2>
        <UserPosts userId={selectedUser} posts={userPosts} />
      </section>
    </div>
  )
}