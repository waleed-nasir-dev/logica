import React from 'react'
import { FaCrown, FaStar } from 'react-icons/fa6'

function LeaderboardCard({ player }) {
  return (
    <div
      className="bg-white rounded-[18px] py-3 px-6 flex items-center justify-between shadow-md shrink-0"
      
    >
      <div className="flex items-center gap-2" >
        <div
          className={`w-5 h-5 mr-2 flex items-center justify-center rounded-full border text-[10px] font-bold ${
            player.rank === 1
              ? 'border-yellow-500 text-yellow-600'
              : player.rank === 2
              ? 'border-gray-400 text-gray-500'
              : 'border-orange-400 text-orange-500'
          }`}
          
        >
          {player.rank}
        </div>
        <div className="flex items-center gap-3" >
          <div
            className={`relative w-8 h-8 shrink-0 ${
              player.isWinner ? '' : 'rounded-full border-[3px]'
            }`}
            style={
              !player.isWinner ? { borderColor: player.borderColor } : {}
            }
            
          >
            {player.isWinner ? (
              <>
                <div
                  className="w-full h-full bg-[#3B82F6]/20 rounded-full border-2 border-white flex items-center justify-center overflow-hidden"
                  
                >
                  <div
                    className="w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center"
                    
                  >
                    <FaCrown className="text-white text-[8px]" />
                  </div>
                </div>
                <div
                  className="absolute -bottom-1 -left-1 -right-1 bg-red-500 text-white text-[5px] font-black py-0.5 rounded text-center uppercase"
                  
                >
                  Winner
                </div>
              </>
            ) : (
              <div
                className="w-full rounded-full h-full flex items-center justify-center"
                style={{ backgroundColor: player.avatarColor }}
                
              ></div>
            )}
          </div>
          <div >
            <p className="text-[14px] font-black text-gray-800">
              {player.name}
            </p>
            <div
              className="flex text-[7px] text-yellow-500 mt-0.5 gap-0.5"
              
            >
              {[...Array(player.stars)].map((_, i) => (
                <FaStar key={i} />
              ))}
            </div>
          </div>
        </div>
      </div>
      <span className="text-[12px] font-medium font-[500] text-[#D0BD46]">
        {player.score}
      </span>
    </div>
  )
}

export default LeaderboardCard
