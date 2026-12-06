import recentActivity from "../../data/recentActivity";
import ActivityCard from "./ActivityCard";
import { Clock } from "lucide-react";
function RecentActivity() {
  return (
    <section className="bg-white border border-slate-200 rounded-xl p-4">

      {/* Section Header */}
      <div className="flex items-center gap-2 mb-5">
        <Clock size={20} className="text-slate-700" />
        <h2 className="text-lg font-bold text-slate-800">
          Recent Activity
        </h2>
      </div>

      {/* Activity List */}
      <div className="flex flex-col gap-5">
        {recentActivity.map((activity) => (
          <ActivityCard
            key={activity.id}
            activity={activity}
          />
        ))}
      </div>

    </section>
  );
}

export default RecentActivity;