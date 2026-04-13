import React from 'react'
import person from '../assets/person.png'

function AnnouncementCard({ item }) {
  return (
    <div
      className="bg-[#99999926] p-5 rounded-[13px] border border-gray-100 shrink-0"
      
    >
      <div className="flex items-center gap-3 mb-1" >
        <img
          src={person}
          className="w-8 h-8 rounded-full object-cover border-2 border-[#0088CC]/20"
          alt="Admin Icon"
        />
        <h3 className="text-[18px] font-[900] text-[#0088CC]">
          {item.title}
        </h3>
      </div>
      <p className="text-[12px] text-gray-400 font-bold leading-tight">
        {item.description}
      </p>
    </div>
  )
}

export default AnnouncementCard
