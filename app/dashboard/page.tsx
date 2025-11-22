import { Suspense } from "react"
import { DashboardStats } from "../../src/components/DashboardStats"
import { RecentActivity } from "../../src/components/RecentActivity"
import { StorageChart } from "../../src/components/StorageChart"

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
          <p className="text-slate-400">Overview of your CloudDrive activity</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-slate-400">Last updated</p>
          <p className="text-white font-medium">{new Date().toLocaleDateString()}</p>
        </div>
      </div>

      <Suspense fallback={<div className="animate-pulse">Loading stats...</div>}>
        <DashboardStats />
      </Suspense>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Suspense fallback={<div className="animate-pulse">Loading chart...</div>}>
          <StorageChart />
        </Suspense>
        <Suspense fallback={<div className="animate-pulse">Loading activity...</div>}>
          <RecentActivity />
        </Suspense>
      </div>
    </div>
  )
}