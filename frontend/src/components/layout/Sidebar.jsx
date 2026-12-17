
import {
  Link2,
  House,
  Bookmark,
  SquareLibrary,
  Compass
} from "lucide-react"

import { NavLink } from 'react-router-dom'
import Boards from './Boards'
import SidebarFooter from './SidebarFooter'

function Sidebar() {

  const navItems = [
    { name: 'Dashboard', path: '/', icon: House },
    { name: 'Explore', path: '/explore', icon: Compass },
    { name: 'My Library', path: '/library', icon: Bookmark },
    { name: 'My Collections', path: '/collections', icon: SquareLibrary },
  ]

  return (
    <aside className="w-64 h-screen shrink-0 sticky top-0 bg-white border-r p-5 flex flex-col">

      {/* Logo */}
      <div className="flex items-center gap-2 mb-8">
        <Link2 size={28} className="text-indigo-600" />
        <h1 className="text-2xl font-bold">LinkNest</h1>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-2">

        {navItems.map((item) => {
          const Icon = item.icon

          return (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `flex items-center gap-3 p-3 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-600 font-semibold'
                    : 'text-slate-600 hover:bg-slate-50'
                }`
              }
            >
              <Icon size={21} />
              <span>{item.name}</span>
            </NavLink>
          )
        })}

      </nav>

      {/* Boards */}
      <Boards />

      {/* Footer */}
      <div className="mt-auto">
        <SidebarFooter />
      </div>

    </aside>
  )
}

export default Sidebar
