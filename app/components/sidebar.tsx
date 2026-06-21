"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { 
  LayoutDashboard, 
  ClipboardCheck, 
  FileText, 
  Users, 
  Calendar, 
  Settings,
  ShieldAlert
} from "lucide-react"

export interface SidebarItem {
  name: string
  href: string
  icon: React.ComponentType<{ className?: string }>
}

export const navigationItems: SidebarItem[] = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Inspections", href: "/inspections", icon: ClipboardCheck },
  { name: "Reports", href: "/reports", icon: FileText },
  { name: "Clients", href: "/clients", icon: Users },
  { name: "Schedule", href: "/schedule", icon: Calendar },
  { name: "Settings", href: "/settings", icon: Settings },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="fixed inset-y-0 left-0 hidden w-64 flex-col border-r border-border bg-bg-secondary p-5 md:flex z-20">
      {/* Brand Logo & Name */}
      <div className="flex items-center gap-2.5 pb-8 pt-2">
        <div className="flex h-8 w-8 items-center justify-center flex-shrink-0 rounded-lg bg-primary transition-transform duration-200 hover:scale-105">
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

      {/* Navigation Menu */}
      <nav className="flex-1 space-y-1.5">
        {navigationItems.map((item) => {
          const isActive = pathname === item.href
          const Icon = item.icon
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`group flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-all duration-200 ${
                isActive
                  ? "bg-primary-light text-primary"
                  : "text-text-muted hover:bg-bg-tertiary hover:text-text"
              }`}
            >
              <Icon
                className={`h-4.5 w-4.5 transition-transform duration-200 group-hover:scale-105 ${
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
  )
}
