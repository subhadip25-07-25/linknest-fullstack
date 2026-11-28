import React from 'react'
import { MoveRight } from "lucide-react"
import boarddata from '../../data/boarddata';
import BoardCard from "./BoardCard";
function ExploreBoards() {
    return (
        <section className="w-full mt-8">

            <div className="flex items-center justify-between gap-4">

                {/* Title and Description */}
                <div className="flex flex-col gap-2">
                    <h2 className="text-2xl font-bold text-slate-800">
                        Explore Boards
                    </h2>

                    <p className="text-sm text-slate-500">
                        Browse resources by category and find what you need.
                    </p>
                </div>

                {/* View All Button */}
                <button className="flex items-center gap-2 text-indigo-600 font-medium hover:text-indigo-700 transition-colors">
                    View All Boards
                    <MoveRight size={18} />
                </button>

            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-3  mt-6">
                {boarddata.map((board) => (
                    <BoardCard key={board.name} board={board} />
                ))}
            </div>
        </section>
    )
}

export default ExploreBoards