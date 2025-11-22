"use client"

import { Suspense, useState } from "react"
import { FileList } from "../../src/components/FileList"
import { FileFilters } from "../../src/components/FileFilters"
import { UploadBox } from "../../src/components/UploadBox"

interface ToastState {
  message: string
  type: string
}

export default function FilesPage() {
  const [refreshKey, setRefreshKey] = useState(0)
  const [toast, setToast] = useState<ToastState | null>(null)

  const handleUploadSuccess = () => {
    setRefreshKey((prev) => prev + 1)
  }

  const showToast = (message: string, type: string = "info") => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 4000)
  }

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">My Files</h1>
          <p className="text-slate-400">Manage and organize all your uploaded files</p>
        </div>
        <div className="flex items-center gap-4">
          {/* Quick Stats */}
          <div className="text-right">
            <p className="text-sm text-slate-400">Total Files</p>
            <p className="text-white font-medium" id="total-files-count">-</p>
          </div>

          {/* Upload Button */}
          <button
            onClick={() => document.getElementById("quick-upload")?.click()}
            className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-xl font-medium transition-all duration-300 flex items-center gap-2 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            Upload Files
          </button>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="card">
        <FileFilters />
      </div>

      {/* Upload Zone */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-semibold text-white mb-1">Upload Files</h3>
            <p className="text-slate-400">Drag and drop files here or use the button above</p>
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors text-sm">
              📁 Browse Folders
            </button>
            <button className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors text-sm">
              🔗 From URL
            </button>
          </div>
        </div>
        <UploadBox onUploadSuccess={handleUploadSuccess} onToast={showToast} />
        <input
          type="file"
          multiple
          onChange={(e) => {
            if (e.target.files?.length) {
              // Trigger upload directly
              const uploadBox = document.querySelector('.upload-box');
              if (uploadBox) {
                const files = Array.from(e.target.files);
                // This would need to be handled by the UploadBox component
                // For now, we'll just show a toast
                showToast(`${files.length} file(s) selected for upload`, 'info');
              }
            }
          }}
          style={{ display: "none" }}
          id="quick-upload"
        />
      </div>

      {/* Files List */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-semibold text-white mb-1">Your Files</h3>
            <p className="text-slate-400">All your uploaded files in one place</p>
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors text-sm flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
              </svg>
              Filter
            </button>
            <button className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors text-sm flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
              </svg>
              Sort
            </button>
          </div>
        </div>

        <Suspense fallback={
          <div className="flex items-center justify-center py-16">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
              <h3 className="text-lg font-medium text-white mb-2">Loading your files...</h3>
              <p className="text-slate-400">Please wait while we fetch your files</p>
            </div>
          </div>
        }>
          <FileList refreshTrigger={refreshKey} onStatsUpdate={(stats: any) => {
            const element = document.getElementById('total-files-count')
            if (element) {
              element.textContent = stats.totalFiles
            }
          }} onToast={showToast} />
        </Suspense>
      </div>

      {/* Toast Notifications */}
      {toast && (
        <div className={`fixed bottom-6 right-6 px-6 py-4 rounded-xl text-white font-medium shadow-2xl z-50 transition-all duration-300 ${
          toast.type === 'success' ? 'bg-gradient-to-r from-green-500 to-emerald-600' :
          toast.type === 'error' ? 'bg-gradient-to-r from-red-500 to-pink-600' :
          'bg-gradient-to-r from-blue-500 to-indigo-600'
        }`}>
          <div className="flex items-center gap-3">
            <div className="flex-shrink-0">
              {toast.type === 'success' ? '✅' :
               toast.type === 'error' ? '❌' : 'ℹ️'}
            </div>
            <span>{toast.message}</span>
          </div>
        </div>
      )}
    </div>
  )
}