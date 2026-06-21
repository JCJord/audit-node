"use client"

import { Menu, Search, Bell, Plus, CheckCircle2 } from "lucide-react"

interface TopbarProps {
  onMenuToggle: () => void
}

export default function Topbar({ onMenuToggle }: TopbarProps) {
  return (
    <header className="sticky top-0 z-10 flex h-16 w-full items-center justify-between border-b border-border bg-bg px-4 md:px-8">
      {/* Left side: Hamburger on mobile, Search on desktop */}
      <div className="flex items-center gap-4 flex-1">
        <button
          onClick={onMenuToggle}
          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-text hover:bg-bg-secondary md:hidden"
          aria-label="Open navigation menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Brand Logo visible only on mobile */}
        <div className="flex items-center gap-2 md:hidden">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary">
            <svg
              width="14"
              height="14"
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
          <span className="font-sans text-[14px] font-medium tracking-tight text-text">
            AuditNode
          </span>
        </div>

        {/* Global Search Bar (hidden on narrow screens) */}
        <div className="relative hidden max-w-md w-full md:block">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <Search className="h-4 w-4 text-text-tertiary" />
          </div>
          <input
            type="search"
            placeholder="Search inspections, reports, clients..."
            className="h-9 w-full rounded-md border border-border bg-bg-secondary pl-9 pr-4 text-sm text-text placeholder-text-tertiary outline-none transition-all focus:border-primary-mid focus:bg-bg focus:ring-1 focus:ring-primary-mid"
          />
        </div>
      </div>

      {/* Right side: Quick stats/buttons and Profile */}
      <div className="flex items-center gap-3">
        {/* Quick Inspector Status (eg. Online/Ready) */}
        <div className="hidden items-center gap-1.5 rounded-full bg-success-light px-2.5 py-1 text-xs font-semibold text-success-text lg:flex">
          <CheckCircle2 className="h-3.5 w-3.5 text-success" />
          <span>Inspector Online</span>
        </div>

        {/* Quick Add Button */}
        <button className="inline-flex h-9 items-center gap-1.5 rounded-md bg-primary px-3 text-sm font-semibold text-white transition-colors hover:bg-primary-dark shadow-sm">
          <Plus className="h-4 w-4" />
          <span className="hidden sm:inline">New Job</span>
        </button>

        {/* Notifications Icon */}
        <button className="relative inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-text-muted hover:bg-bg-secondary transition-colors">
          <Bell className="h-4 w-4" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-danger"></span>
        </button>
      </div>
    </header>
  )
}
