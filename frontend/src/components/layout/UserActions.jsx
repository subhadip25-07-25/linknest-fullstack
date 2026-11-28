import React from "react";
import { Bell, ChevronDown } from "lucide-react";

function UserActions() {
  return (
    <div className="flex items-center gap-5">

      {/* Notification */}
      <button className="relative">
        <Bell size={22} className="text-slate-600" />
        <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
      </button>

      {/* User Profile */}
      <div className="flex items-center gap-3 cursor-pointer">
        <img
          src="https://i.pravatar.cc/100"
          alt="User avatar"
          className="w-9 h-9 rounded-full object-cover"
        />

        <span className="text-sm font-medium text-slate-700">
          Subhadip
        </span>

        <ChevronDown size={18} className="text-slate-500" />
      </div>

    </div>
  );
}

export default UserActions;