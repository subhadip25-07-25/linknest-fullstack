import { Routes, Route } from 'react-router-dom'
import MainLayout from '../components/layout/MainLayout'
import Dashboard from '../pages/Dashboard'
import Explore from '../pages/Explore'
import Library from '../pages/Library'
import Collections from '../pages/Collections'
function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="explore" element={<Explore />} />
        <Route path="library" element={<Library />} />
        <Route path="collections" element={<Collections />} />
      </Route>
    </Routes>
  )
}

export default AppRoutes
