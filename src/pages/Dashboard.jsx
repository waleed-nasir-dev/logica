import React, { useState } from 'react'
import doc from '../assets/doc.png'
import doc2 from '../assets/doc2.png'
import dashboardData from '../data/dashboardData.json'
import Header from '../components/Header'
import Sidebar from '../components/Sidebar'
import MobileSidebar from '../components/MobileSidebar'
import XPProgress from '../components/XPProgress'
import AnnouncementsList from '../components/AnnouncementsList'
import Leaderboard from '../components/Leaderboard'

function Dashboard() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <section
      className="flex flex-col h-screen max-h-screen w-full overflow-x-hidden overflow-hidden bg-white"
      x-data="{ activeTab: 'corsi' }"
    >
      {/* Mobile Sliding Sidebar */}
      <MobileSidebar
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />

      <Header onMenuToggle={() => setMobileMenuOpen(true)} />
      <div
        className="flex-1 flex flex-col md:flex-row overflow-hidden min-w-0"
        
      >
        {/* Desktop Sidebar - hidden below lg */}
        <div className="hidden lg:block">
          <Sidebar />
        </div>
        <div
          className="flex-1 flex flex-col px-6 md:px-10 pt-10 -mt-10 md:mt-0 z-10 overflow-auto"
          
        >
          <div
            className="w-full h-32 bg-gradient-to-r from-[#D1E9FF] via-[#8BBDF9] to-[#0E69D0] rounded-[10px] mb-4 items-center justify-between px-6 shrink-0 flex"
            
          >
            <img
              src={doc}
              className="w-20 md:w-[140px] h-auto object-contain"
              alt="Doctor"
            />
            <XPProgress />
            <img
              src={doc2}
              className="w-20 md:w-[140px] h-auto object-contain opacity-90"
              alt="Doctor Lock"
            />
          </div>
          <div
            className="flex-1 flex flex-col md:flex-row gap-6 md:gap-10 w-full overflow-y-auto sm:overflow-hidden"
            
          >
            <div className="flex-[1.5] flex flex-col" >
              <AnnouncementsList announcements={dashboardData.announcements} />
            </div>
            <Leaderboard players={dashboardData.leaderboard} />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Dashboard
