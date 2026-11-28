import React from "react";

function BoardCard({ board }) {
  const Icon = board.icon;

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 hover:shadow-md transition-shadow cursor-pointer">

      <div className={`w-11 h-11 rounded-lg ${board.bg} flex items-center justify-center mb-4`}>
        <Icon size={16} className={board.iconColor} />
      </div>

      <h3 className="font-semibold text-slate-800">
        {board.name}
      </h3>

      <p className="text-sm text-slate-500 mt-1">
        {board.count} resources
      </p>

    </div>
  );
}

export default BoardCard;