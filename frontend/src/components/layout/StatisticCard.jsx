
function StatisticCard({ stat }) {
  const Icon = stat.icon;

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4">
      <div className="flex items-center justify-between">
        <span className="text-sm text-slate-500">{stat.label}</span>
        <Icon size={20} className="text-indigo-600" />
      </div>

      <h3 className="text-2xl font-bold text-slate-800 mt-3">
        {stat.value}
      </h3>
    </div>
  );
}

export default StatisticCard;