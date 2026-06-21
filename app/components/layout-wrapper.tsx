"use client"

import { useState } from "react"
import Sidebar from "./sidebar"
import Topbar from "./topbar"
import MobileSidebar from "./mobile-sidebar"

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const [isMobileOpen, setIsMobileOpen] = useState(false)

  return (
    <div className="min-h-screen bg-bg">
      {/* Desktop Sidebar */}
      <Sidebar />

      {/* Mobile Sidebar Slide-over */}
      <MobileSidebar isOpen={isMobileOpen} onClose={() => setIsMobileOpen(false)} />

      {/* Content wrapper */}
      <div className="flex flex-col md:pl-64 min-h-screen">
        {/* Topbar navigation header */}
        <Topbar onMenuToggle={() => setIsMobileOpen(true)} />

        {/* Dynamic page children content */}
        <main className="flex-1 p-4 md:p-8 bg-bg-secondary">
          {children}
        </main>
      </div>
    </div>
  )
}
