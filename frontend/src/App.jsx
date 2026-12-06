import React from 'react'
import Sidebar from './components/layout/sidebar'
import Topbar from './components/layout/topbar'
import WelcomeBanner from './components/layout/WelcomeBanner'
import ExploreBoards from './components/layout/ExploreBoards'
import RecentlyAdded from './components/layout/RecentlyAdded'
import PlatformOverview from './components/layout/PlatformOverview'
import TrendingResources from './components/layout/TrendingResources'
import RecentActivity from './components/layout/RecentActivity'
function App() {
  return (
    <div className="flex min-h-screen bg-slate-50">

      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">

        <Topbar />

        <main className="p-6">

          <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_340px] gap-4">

            {/* Left Column */}
            <div className="flex flex-col gap-8 min-w-0">
              <WelcomeBanner />
              <ExploreBoards />
              <RecentlyAdded />
            </div>

            {/* Right Column */}
            <aside className="flex flex-col gap-5 min-w-0">
              <PlatformOverview />
              <TrendingResources />
              <RecentActivity />
            </aside>

          </div>

        </main>

      </div>

    </div>
  );
}

export default App;