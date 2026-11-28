import React from 'react'
import SearchBar from './SearchBar'
import UserActions from './UserActions'
import WelcomeBanner from './WelcomeBanner'
function Topbar() {
  return (
    <div className="flex items-center justify-between px-6 py-4">
      <SearchBar/>
      <UserActions/>
    </div>
  )
}

export default Topbar