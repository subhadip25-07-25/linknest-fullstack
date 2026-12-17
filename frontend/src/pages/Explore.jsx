import { useOutletContext } from 'react-router-dom'
import resources from '../data/resources'
function Explore() {
  const { searchTerm } = useOutletContext()
  const filteredResources = resources.filter((resource) =>
    resource.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    resource.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    resource.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    resource.subcategory.toLowerCase().includes(searchTerm.toLowerCase())
  )

  {/*- resources.filter() checks every resource.
- resource.name accesses GitHub, freeCodeCamp, Figma, etc.
- toLowerCase() makes the comparison case-insensitive.
- includes() checks whether the resource name contains the search text. */}
  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold">Explore Resources</h1>
      <p className="text-slate-500 mt-2">
        You searched for: {searchTerm}
      </p>
      <div className="mt-6 space-y-3">
        {filteredResources.length > 0 ? (
          filteredResources.map((resource) => (
            <div key={resource.id} className="p-4 bg-white rounded-lg border">
              {resource.name}
            </div>
          ))
        ) : (
          <p className="text-slate-500 text-center py-10">
            No resources found.
          </p>
        )}
      </div>
    </main>
  )
}

export default Explore