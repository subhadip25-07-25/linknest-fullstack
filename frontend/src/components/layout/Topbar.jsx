import SearchBar from './SearchBar'
import UserActions from './UserActions'

function Topbar({ searchTerm, onSearchChange }) {
  return (
    <div className="flex items-center justify-between px-6 py-4">
      <SearchBar
        searchTerm={searchTerm}
        onSearchChange={onSearchChange}
      />
      <UserActions />
    </div>
  )
}

export default Topbar
