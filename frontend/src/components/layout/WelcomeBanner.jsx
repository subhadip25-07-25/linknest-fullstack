
import React from "react";
import { ArrowRight, Plus } from "lucide-react";

function WelcomeBanner() {
  return (
    <section className="w-full min-h-64 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-500 p-8 flex items-center justify-between">

      {/* Text Content */}
      <div className="flex flex-col gap-4 max-w-xl">

        <span className="text-indigo-100 text-sm font-semibold tracking-wider">
          WELCOME TO LINKNEST
        </span>

        <h2 className="text-3xl font-bold text-white">
          Discover, Organize and Share Useful Resources
        </h2>

        <p className="text-indigo-100 text-base">
          Explore a community-driven collection of useful links,
          tools and resources. Find something valuable and share
          your discoveries with everyone.
        </p>

        {/* Action Buttons */}
        <div className="flex items-center gap-3 mt-2">

          <button className="flex items-center gap-2 bg-white text-indigo-600 px-5 py-2.5 rounded-lg font-semibold hover:bg-indigo-50 transition-colors">
            Explore Resources
            <ArrowRight size={18} />
          </button>

          <button className="flex items-center gap-2 border border-white/40 text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-white/10 transition-colors">
            <Plus size={18} />
            Add Resource
          </button>

        </div>
      </div>

    </section>
  );
}

export default WelcomeBanner;