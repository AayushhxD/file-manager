import { Suspense } from "react"
import { RecentFiles } from "../../src/components/RecentFiles"
import { TimeFilters } from "../../src/components/TimeFilters"

export default function RecentPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Recent Files</h1>
          <p className="text-slate-400">Files you've accessed recently</p>
        </div>
        <div className="flex items-center gap-4">
          <TimeFilters />
        </div>
      </div>

      <div className="card">
        <Suspense fallback={
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
            <span className="ml-3 text-slate-400">Loading recent files...</span>
          </div>
        }>
          <RecentFiles />
        </Suspense>
      </div>
    </div>
  )
}