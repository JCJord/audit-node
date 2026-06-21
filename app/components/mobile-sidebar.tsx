"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { X } from "lucide-react"
import { navigationItems } from "./sidebar"

interface MobileSidebarProps {
  isOpen: boolean
  onClose: () => void
}

export default function MobileSidebar({ isOpen, onClose }: MobileSidebarProps) {
  const pathname = usePathname()

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 md:hidden">
      {/* Backdrop overlay */}
      <div 
        onClick={onClose}
        className="fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 animate-in fade-in"
      />

      {/* Drawer content */}
      <aside className="fixed inset-y-0 left-0 flex w-64 flex-col border-r border-border bg-bg p-5 shadow-xl transition-transform duration-300 ease-out animate-in slide-in-from-left z-50">
        {/* Header containing logo and Close button */}
        <div className="flex items-center justify-between pb-8 pt-2">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#ffffff"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <path d="M9 12l2 2 4-4" />
              </svg>
            </div>
            <span className="font-sans text-[15px] font-medium tracking-tight text-text">
              AuditNode
            </span>
          </div>

          <button
            onClick={onClose}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border text-text-muted hover:bg-bg-secondary"
            aria-label="Close navigation menu"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 space-y-1.5">
          {navigationItems.map((item) => {
            const isActive = pathname === item.href
            const Icon = item.icon
            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={onClose}
                className={`group flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-primary-light text-primary"
                    : "text-text-muted hover:bg-bg-secondary hover:text-text"
                }`}
              >
                <Icon
                  className={`h-4.5 w-4.5 ${
                    isActive ? "text-primary" : "text-text-tertiary group-hover:text-text-muted"
                  }`}
                />
                {item.name}
              </Link>
            )
          })}
        </nav>

        {/* Solo Inspector User Profile Footer */}
        <div className="border-t border-border pt-4">
          <div className="flex items-center gap-3 px-1.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-mid text-white font-medium text-sm">
              JD
            </div>
            <div className="flex-1 overflow-hidden">
              <h4 className="text-xs font-semibold text-text truncate">John Doe</h4>
              <p className="text-[10px] text-text-muted truncate">john@auditnode.com</p>
            </div>
          </div>
        </div>
      </aside>
    </div>
  )
}
