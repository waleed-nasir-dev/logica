import React from 'react'
import AnnouncementCard from './AnnouncementCard'

function AnnouncementsList({ announcements }) {
  return (
    <div
      className="flex-1 overflow-y-auto md:pr-10 custom-scrollbar space-y-3"
      
    >
      {announcements.map((item) => (
        <AnnouncementCard key={item.id} item={item} />
      ))}
    </div>
  )
}

export default AnnouncementsList
