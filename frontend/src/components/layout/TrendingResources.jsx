import trendingResources from "../../data/trendingResources";
import TrendingResourceCard from "./TrendingResourceCard";
import { MoveRight } from "lucide-react";
function TrendingResources() {
  return (
    <section className="w-full">

      {/* Section Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-slate-800">
          Trending This Week
        </h2>

        <button className="flex items-center gap-1 text-sm text-indigo-600">
          View All
          <MoveRight size={16} />
        </button>
      </div>

      {/* Trending Resources */}
      <div className="flex flex-col gap-3">
        {trendingResources.map((resource) => (
          <TrendingResourceCard
            key={resource.id}
            resource={resource}
          />
        ))}
      </div>

    </section>
  );
}

export default TrendingResources;