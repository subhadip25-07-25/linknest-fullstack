import React from 'react'
import platformStats from "../../data/platformStats";
import StatisticCard from "./StatisticCard";
function PlatformOverview() {
    return (
        <section>
            {/* Section heading */}
            <h2>Platform Overview</h2>

            {/* Statistics grid */}
            <div className="grid grid-cols-2 gap-4">
                {/* Statistic cards will go here */}
                {platformStats.map((stat) => (
                    <StatisticCard key={stat.id} stat={stat} />
                ))}
            </div>
        </section>
    )
}

export default PlatformOverview