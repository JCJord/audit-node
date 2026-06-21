"use client"

import { 
  Calendar as CalendarIcon, 
  Clock, 
  MapPin, 
  ArrowUpRight, 
  CheckCircle2, 
  AlertCircle, 
  TrendingUp, 
  FileText, 
  Plus, 
  UserPlus, 
  FilePlus, 
  Sliders 
} from "lucide-react"

// Sample upcoming jobs for a solo home inspector
const upcomingJobs = [
  {
    id: "JOB-101",
    client: "Sarah Jenkins",
    address: "742 Evergreen Terrace, Springfield",
    date: "June 22, 2026",
    time: "09:00 AM",
    status: "Scheduled",
    type: "Buyer's Inspection",
    fee: "$450"
  },
  {
    id: "JOB-102",
    client: "Robert Vance",
    address: "1725 Slough Avenue, Scranton",
    date: "June 22, 2026",
    time: "02:00 PM",
    status: "Confirmed",
    type: "Pre-Listing Inspection",
    fee: "$480"
  },
  {
    id: "JOB-103",
    client: "Michael Scott",
    address: "123 Mockingbird Lane, Scranton",
    date: "June 23, 2026",
    time: "10:00 AM",
    status: "Scheduled",
    type: "Four-Point Inspection",
    fee: "$300"
  },
  {
    id: "JOB-104",
    client: "Dwight Schrute",
    address: "Beet Farm Road, Honesdale",
    date: "June 24, 2026",
    time: "11:30 AM",
    status: "Confirmed",
    type: "Full Home Inspection",
    fee: "$520"
  }
]

// Sample stats for the dashboard overview cards
const metrics = [
  {
    title: "Upcoming Jobs",
    value: "4",
    description: "Next 3 days",
    icon: CalendarIcon,
    colorClass: "text-primary bg-primary-light"
  },
  {
    title: "Reports in Progress",
    value: "2",
    description: "Ready for review",
    icon: FileText,
    colorClass: "text-warning bg-warning-light"
  },
  {
    title: "Completed This Month",
    value: "18",
    description: "+12% vs last month",
    icon: CheckCircle2,
    colorClass: "text-success bg-success-light"
  },
  {
    title: "Monthly Revenue",
    value: "$8,250",
    description: "Target: $10,000",
    icon: TrendingUp,
    colorClass: "text-primary bg-primary-light"
  }
]

export default function Dashboard() {
  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  })

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Top Welcome Header */}
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-text md:text-3xl">
            Welcome back, John
          </h1>
          <p className="text-sm text-text-muted">{currentDate} • Solo Inspector Profile</p>
        </div>
        
        {/* Quick Quick Status */}
        <div className="flex items-center gap-2 self-start rounded-lg border border-border bg-bg px-3 py-1.5 text-xs font-medium text-text-muted shadow-sm md:self-auto">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75"></span>
            <span className="relative inline-flex h-2 w-2 rounded-full bg-success"></span>
          </span>
          Sync Status: Report Cloud Active
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric, index) => {
          const Icon = metric.icon
          return (
            <div
              key={index}
              className="flex flex-col justify-between rounded-xl border border-border bg-bg p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex items-start justify-between">
                <span className="text-sm font-semibold text-text-muted">{metric.title}</span>
                <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${metric.colorClass}`}>
                  <Icon className="h-4.5 w-4.5" />
                </span>
              </div>
              <div className="mt-4">
                <span className="text-2xl font-bold text-text">{metric.value}</span>
                <p className="mt-1 text-xs text-text-tertiary">{metric.description}</p>
              </div>
            </div>
          )
        })}
      </div>

      {/* Main Sections: Schedule & Quick Actions */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Upcoming Inspections Section (Left 2 Columns) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-text">Upcoming Schedule</h2>
            <button className="text-xs font-semibold text-primary hover:underline flex items-center gap-1">
              View Calendar <ArrowUpRight className="h-3 w-3" />
            </button>
          </div>

          <div className="space-y-3.5">
            {upcomingJobs.map((job) => (
              <div
                key={job.id}
                className="group flex flex-col justify-between gap-4 rounded-xl border border-border bg-bg p-5 shadow-sm transition-all duration-200 hover:border-primary-mid sm:flex-row sm:items-center"
              >
                {/* Job core details */}
                <div className="space-y-1.5 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-mono font-medium text-primary bg-primary-light px-2 py-0.5 rounded">
                      {job.id}
                    </span>
                    <span className="text-xs font-semibold text-text-muted bg-bg-tertiary px-2 py-0.5 rounded">
                      {job.type}
                    </span>
                    <span className="text-xs font-bold text-text ml-auto sm:ml-0">{job.fee}</span>
                  </div>

                  <h3 className="text-base font-bold text-text group-hover:text-primary transition-colors">
                    {job.client}
                  </h3>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-text-muted">
                    <div className="flex items-center gap-1">
                      <CalendarIcon className="h-3.5 w-3.5 text-text-tertiary" />
                      <span>{job.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-text-tertiary" />
                      <span>{job.time}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-text-tertiary" />
                      <span className="truncate max-w-[200px] md:max-w-none">{job.address}</span>
                    </div>
                  </div>
                </div>

                {/* Status & Action Button */}
                <div className="flex items-center justify-between border-t border-border pt-3.5 sm:border-none sm:pt-0 sm:flex-col sm:items-end gap-3">
                  <span className="inline-flex items-center gap-1 rounded-full bg-success-light px-2 py-0.5 text-xs font-semibold text-success-text">
                    <span className="h-1.5 w-1.5 rounded-full bg-success"></span>
                    {job.status}
                  </span>
                  
                  <button className="rounded-lg bg-primary px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-primary-dark shadow-sm">
                    Start Inspection
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions & Metrics Summary (Right 1 Column) */}
        <div className="space-y-6">
          {/* Quick Actions Panel */}
          <div className="rounded-xl border border-border bg-bg p-5 shadow-sm space-y-4">
            <h2 className="text-base font-bold text-text">Quick Actions</h2>
            
            <div className="grid grid-cols-2 gap-3">
              <button className="flex flex-col items-center justify-center rounded-lg border border-border bg-bg-secondary p-4 text-center transition-all duration-200 hover:border-primary-mid hover:bg-primary-light hover:text-primary group">
                <Plus className="h-5 w-5 text-text-muted group-hover:text-primary mb-2 transition-transform group-hover:scale-110" />
                <span className="text-xs font-semibold text-text group-hover:text-primary">Book Inspection</span>
              </button>
              
              <button className="flex flex-col items-center justify-center rounded-lg border border-border bg-bg-secondary p-4 text-center transition-all duration-200 hover:border-primary-mid hover:bg-primary-light hover:text-primary group">
                <FilePlus className="h-5 w-5 text-text-muted group-hover:text-primary mb-2 transition-transform group-hover:scale-110" />
                <span className="text-xs font-semibold text-text group-hover:text-primary">Create Report</span>
              </button>

              <button className="flex flex-col items-center justify-center rounded-lg border border-border bg-bg-secondary p-4 text-center transition-all duration-200 hover:border-primary-mid hover:bg-primary-light hover:text-primary group">
                <UserPlus className="h-5 w-5 text-text-muted group-hover:text-primary mb-2 transition-transform group-hover:scale-110" />
                <span className="text-xs font-semibold text-text group-hover:text-primary">Add Client</span>
              </button>

              <button className="flex flex-col items-center justify-center rounded-lg border border-border bg-bg-secondary p-4 text-center transition-all duration-200 hover:border-primary-mid hover:bg-primary-light hover:text-primary group">
                <Sliders className="h-5 w-5 text-text-muted group-hover:text-primary mb-2 transition-transform group-hover:scale-110" />
                <span className="text-xs font-semibold text-text group-hover:text-primary">Report Templates</span>
              </button>
            </div>
          </div>

          {/* Quick Notice Banner / System Alert */}
          <div className="rounded-xl border border-warning-text bg-warning-light p-5 space-y-3">
            <div className="flex items-center gap-2 text-warning-text">
              <AlertCircle className="h-5 w-5 text-warning" />
              <h3 className="text-sm font-bold">Unsigned Reports</h3>
            </div>
            <p className="text-xs text-warning-text leading-5">
              You have <strong>2 drafted reports</strong> that are pending signatures before publishing to client portals.
            </p>
            <button className="text-xs font-bold text-warning-text underline hover:opacity-85">
              Review drafts now
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
