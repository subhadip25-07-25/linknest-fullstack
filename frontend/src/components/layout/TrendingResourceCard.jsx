import { ExternalLink, TrendingUp } from "lucide-react";

function TrendingResourceCard({ resource }) {
  return (
    <div className="flex items-center justify-between p-3 bg-white rounded-xl border border-slate-200 hover:shadow-sm transition-shadow">

      {/* Resource Information */}
      <div className="flex flex-col gap-1">
        <h3 className="font-semibold text-slate-800">
          {resource.name}
        </h3>

        <span className="text-xs text-slate-500">
          {resource.domain}
        </span>

        <div className="flex items-center gap-1 text-xs text-green-600 mt-1">
          <TrendingUp size={14} />
          {resource.views} views
        </div>
      </div>

      {/* External Link */}
      <a
        href={resource.url}
        target="_blank"
        rel="noopener noreferrer"
        className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
        aria-label={`Visit ${resource.name}`}
      >
        <ExternalLink size={18} />
      </a>

    </div>
  );
}

export default TrendingResourceCard;