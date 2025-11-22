"use client"

import { useState, useEffect } from "react"
import { Sidebar } from "./components/Sidebar"
import { Navbar } from "./components/Navbar"
import { UploadBox } from "./components/UploadBox"
import { FileList } from "./components/FileList"
import { Toast } from "./components/Toast"
import "./styles/layout.css"
import "./styles/components.css"

export default function App() {
  const [refreshKey, setRefreshKey] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const [stats, setStats] = useState({ totalFiles: 0, totalSize: 0 })
  const [toast, setToast] = useState(null)

  const handleUploadSuccess = () => {
    setRefreshKey((prev) => prev + 1)
  }

  const showToast = (message, type = "info") => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 4000)
  }

  useEffect(() => {
    // Simulate initial loading
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <h2 className="text-xl font-semibold text-white mb-2">Loading CloudDrive</h2>
          <p className="text-slate-400">Connecting to Azure Storage...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="app-container">
      <Sidebar stats={stats} />
      <div className="main-content">
        <Navbar />
        <div className="dashboard">
          <div className="dashboard-wrapper">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-white mb-2">Welcome to CloudDrive</h1>
              <p className="text-slate-400">Securely store, manage, and share your files with Azure Blob Storage</p>
            </div>
            <UploadBox onUploadSuccess={handleUploadSuccess} onToast={showToast} />
            <FileList refreshTrigger={refreshKey} onStatsUpdate={setStats} onToast={showToast} />
          </div>
        </div>
      </div>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  )
}
