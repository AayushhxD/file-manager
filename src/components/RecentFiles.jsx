"use client"

import React, { useState, useEffect } from "react"

export function RecentFiles() {
  const [recentFiles, setRecentFiles] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchRecentFiles()
  }, [])

  const fetchRecentFiles = async () => {
    try {
      const response = await fetch("http://localhost:3000/api/list")
      if (response.ok) {
        const files = await response.json()
        // Sort by lastModified date (most recent first) and take first 10
        const sorted = files
          .sort((a, b) => new Date(b.lastModified) - new Date(a.lastModified))
          .slice(0, 10)
        setRecentFiles(sorted)
      }
    } catch (error) {
      console.error("Error fetching recent files:", error)
    } finally {
      setLoading(false)
    }
  }

  const getFileIcon = (name) => {
    if (name.endsWith(".pdf")) return { class: "pdf", text: "PDF" }
    if ([".jpg", ".jpeg", ".png", ".gif", ".webp"].some((ext) => name.toLowerCase().endsWith(ext)))
      return { class: "image", text: "🖼️" }
    if ([".doc", ".docx", ".txt"].some((ext) => name.toLowerCase().endsWith(ext)))
      return { class: "document", text: "📄" }
    return { class: "document", text: "📎" }
  }

  const formatSize = (bytes) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i]
  }

  const formatDate = (date) => {
    const now = new Date()
    const fileDate = new Date(date)
    const diffTime = Math.abs(now - fileDate)
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

    if (diffDays === 1) return "Today"
    if (diffDays === 2) return "Yesterday"
    if (diffDays <= 7) return `${diffDays - 1} days ago`
    return fileDate.toLocaleDateString()
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
        <span className="ml-3 text-slate-400">Loading recent files...</span>
      </div>
    )
  }

  return (
    <div>
      <h3 className="text-lg font-semibold text-white mb-4">Recently Accessed Files</h3>
      {recentFiles.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">📂</div>
          <h4 className="text-xl font-medium text-white mb-2">No recent files</h4>
          <p className="text-slate-400">Files you access will appear here</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {recentFiles.map((file, index) => {
            const icon = getFileIcon(file.name)
            return (
              <div key={index} className="flex items-center gap-3 p-4 bg-slate-800/50 rounded-lg border border-slate-700 hover:bg-slate-800/70 transition-colors cursor-pointer">
                <div className={`file-icon ${icon.class}`}>
                  {icon.text}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-white font-medium truncate">{file.name}</h4>
                  <p className="text-sm text-slate-400">
                    {formatSize(file.size)} • {formatDate(file.lastModified)}
                  </p>
                </div>
                <button className="text-slate-400 hover:text-white">
                  ⋯
                </button>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}