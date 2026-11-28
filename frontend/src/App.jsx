import React from 'react'
import Sidebar from './components/layout/sidebar'
import Topbar from './components/layout/topbar'
import WelcomeBanner from './components/layout/WelcomeBanner'
import ExploreBoards from './components/layout/ExploreBoards'
function App() {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Topbar />
        <main className="p-6">
          <WelcomeBanner />
          <ExploreBoards/>
        </main>
        {/* Dashboard content will come here */}

      </div>
    </div>
  )
}

export default App