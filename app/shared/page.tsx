import { Suspense } from "react"
import { SharedFiles } from "../../src/components/SharedFiles"
import { ShareLinkGenerator } from "../../src/components/ShareLinkGenerator"

export default function SharedPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Shared Files</h1>
          <p className="text-slate-400">Files you've shared with others</p>
        </div>
        <ShareLinkGenerator />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="card">
            <Suspense fallback={
              <div className="flex items-center justify-center py-12">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
                <span className="ml-3 text-slate-400">Loading shared files...</span>
              </div>
            }>
              <SharedFiles />
            </Suspense>
          </div>
        </div>

        <div className="space-y-6">
          <div className="card">
            <h3 className="text-lg font-semibold text-white mb-4">Share Statistics</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-slate-400">Total Shared</span>
                <span className="text-white font-medium">0 files</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Active Links</span>
                <span className="text-white font-medium">0 links</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Downloads</span>
                <span className="text-white font-medium">0 downloads</span>
              </div>
            </div>
          </div>

          <div className="card">
            <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <button className="w-full btn btn-secondary btn-sm text-left">
                📤 Share Selected Files
              </button>
              <button className="w-full btn btn-secondary btn-sm text-left">
                🔗 Generate Public Link
              </button>
              <button className="w-full btn btn-secondary btn-sm text-left">
                📊 View Share Analytics
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}