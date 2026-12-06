import React from 'react'
import { Code, ExternalLink, Bookmark } from "lucide-react";

function ResourceCard({resource}) {
    const Icon = resource.icon
  return (
    <div className="w-full bg-white border border-slate-200 rounded-xl p-4 cursor-pointer hover:shadow-md transition-shadow">

      {/* Card Header */}
      <div className="flex items-center justify-between">

        <div className="flex items-center gap-3">
          < Icon size={22} className="text-indigo-600" />

          <h3 className="font-semibold text-slate-800">
            { resource.name}
          </h3>
        </div>

        <span className="text-xs font-medium bg-green-50 text-green-600 px-2 py-1 rounded-full">
            {resource.isNew && (
                <span>NEW</span>
          )}
        </span>

      </div>

      {/* Resource Description */}
      <p className="text-sm text-slate-500 mt-3 leading-relaxed">
       {resource.description}
      </p>

      {/* Category Tags */}
      <div className="flex items-center gap-2 mt-4">

        <span className="text-xs font-medium text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
          {resource.category}
        </span>

        <span className="text-xs font-medium text-slate-600 bg-slate-100 px-3 py-1 rounded-full">
          {resource.subcategory}
        </span>

      </div>

      {/* Card Footer */}
      <div className="flex items-center justify-between border-t border-slate-100 mt-4 pt-3">

        <a
          href={resource.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-sm text-slate-500 hover:text-indigo-600 transition-colors"
        >
          <ExternalLink size={15} />
          {resource.name}
        </a>

        <button className="p-2 rounded-lg text-slate-500 hover:bg-indigo-50 hover:text-indigo-600 transition-colors">
          <Bookmark size={18} />
        </button>

      </div>

    </div>
  )
}

export default ResourceCard;