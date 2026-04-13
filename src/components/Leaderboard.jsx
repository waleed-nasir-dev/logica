import React from 'react'
import LeaderboardCard from './LeaderboardCard'

function Leaderboard({ players }) {
  return (
    <div
      className="flex-1 flex flex-col leaderboard-bg rounded-t-[40px] md:mx-0 p-5 md:p-7 items-center shrink-0 min-h-[500px] md:min-h-0 max-w-full overflow-hidden"
      bis_skin_checked={1}
    >
      <div
        className="border-[1px] border-[#F3A222] rounded-xl px-8 xl:px-28 py-2 mb-6 text-center shrink-0"
        bis_skin_checked={1}
      >
        <h2 className="text-md md:text-3xl font-bold font-[500] text-white tracking-[0.1em] uppercase">
          LEADBOARD
        </h2>
      </div>
      <div
        className="w-full flex-1 space-y-3 overflow-y-auto custom-scrollbar pr-1 pb-4"
        bis_skin_checked={1}
      >
        {players.map((player) => (
          <LeaderboardCard key={player.id} player={player} />
        ))}
      </div>
    </div>
  )
}

export default Leaderboard
