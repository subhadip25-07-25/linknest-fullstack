
function ActivityCard({ activity }) {
  const Icon = activity.icon;

  return (
    <div className="flex items-center gap-3">

      {/* Activity Icon */}
      <div className="w-11 h-11 rounded-full bg-indigo-50 flex items-center justify-center shrink-0">
        <Icon size={20} className="text-indigo-600" />
      </div>

      {/* Activity Information */}
      <div className="flex-1 min-w-0">
        <h3 className="text-sm font-semibold text-slate-800">
          {activity.title}
        </h3>

        <p className="text-xs text-slate-500 mt-1">
          {activity.description} · {activity.time}
        </p>
      </div>

    </div>
  );
}

export default ActivityCard;