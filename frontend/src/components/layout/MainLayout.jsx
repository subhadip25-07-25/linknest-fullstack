import Sidebar from './Sidebar'
import Topbar from './Topbar'
import { Outlet } from 'react-router-dom'
import { useState } from 'react'
function MainLayout() {
  const [searchTerm, setSearchTerm] = useState('')
  return (
    <div className="flex min-h-screen bg-slate-50">

      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">

        <Topbar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
        />

        <Outlet context={{ searchTerm }} />

      </div>

    </div>
  )
}

export default MainLayout
