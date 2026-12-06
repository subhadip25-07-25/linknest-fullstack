import React from 'react'
import { MoveRight } from "lucide-react";
import ResourceCard from './ResourceCard';
import resources from '../../data/resources';
function RecentlyAdded() {
  return (
    <section className="w-full mt-8 p-6">

      <div className="flex items-center justify-between">

        <div className="flex flex-col gap-2">
          <h2 className="text-2xl font-bold text-slate-800">
            Recently Added
          </h2>

          <p className="text-sm text-slate-500">
            Latest resources shared by the community.
          </p>
        </div>

        <button className="flex items-center gap-2 text-indigo-600 font-medium hover:text-indigo-700 transition-colors">
          View All
          <MoveRight size={18} />
        </button>

      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 mt-6">
       {
        resources.map((resource)=>{
          return(
          <ResourceCard key ={resource.id} resource = {resource}/>
          )
        })
       }   
      </div>
    </section>
  )
}

export default RecentlyAdded