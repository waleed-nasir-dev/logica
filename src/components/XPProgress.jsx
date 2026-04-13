import React from 'react'
import { FaChevronDown } from 'react-icons/fa6'

function XPProgress() {
  return (
    <div className="flex-1 mx-4 h-7 bg-white/40 rounded-full relative flex items-center px-1" >
      <div
        className="h-5 bg-[#FCC063]/90 progress-striped rounded-full flex py-3 items-center pl-2 relative"
        style={{ width: "56%" }}
        
      >
        <span className="text-[#0056D2] px-4 py-0.5 rounded-full bg-white text-[10px] font-bold shadow-sm">
          500 XP
        </span>
        <div
          className="absolute -top-10 -right-6 flex flex-col items-center"
          
        >
          <div
            className="bg-white text-[#0056D2] px-3 py-1 rounded-lg text-[10px] font-black shadow-lg"
            
          >
            650 XP
          </div>
          <div
            className="bg-[#0056D2] w-5 h-5 rounded-full border-2 border-white flex items-center justify-center -mt-1 shadow-md"
            
          >
            <FaChevronDown className="text-white text-[8px]" />
          </div>
        </div>
      </div>
      <span className="absolute right-6 text-gray-600 font-black text-sm opacity-60">
        800 XP
      </span>
    </div>
  )
}

export default XPProgress
