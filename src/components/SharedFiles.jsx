"use client"

import React, { useState, useEffect } from "react"

export function SharedFiles() {
  const [sharedFiles, setSharedFiles] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchSharedFiles()
  }, [])

  const fetchSharedFiles = async () => {
    try {
      // For now, we'll simulate shared files - in a real app, this would come from a database
      // You could store shared file metadata in Azure Table Storage or Cosmos DB
      const response = await fetch("http://localhost:3000/api/list")
      if (response.ok) {
        const files = await response.json()
        // Filter files that might be shared (this is a placeholder - you'd need actual sharing logic)
        const shared = files.filter((file) => file.name.includes("shared") || Math.random() > 0.7)
        setSharedFiles(shared)
      }
    } catch (error) {
      console.error("Error fetching shared files:", error)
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

  const handleFileClick = async (fileName) => {
    try {
      const response = await fetch(`http://localhost:3000/api/download?name=${encodeURIComponent(fileName)}`)
      if (response.ok) {
        const data = await response.json()
        window.open(data.url, "_blank")
      } else {
        console.error("Failed to get file URL")
      }
    } catch (error) {
      console.error("Error opening file:", error)
    }
  }

  const handleDownload = async (fileName) => {
    try {
      const response = await fetch(`http://localhost:3000/api/download?name=${encodeURIComponent(fileName)}`)
      if (response.ok) {
        const data = await response.json()
        // Create a temporary link to download the file
        const a = document.createElement("a")
        a.href = data.url
        a.download = fileName
        document.body.appendChild(a)
        a.click()
        document.body.removeChild(a)
      } else {
        console.error("Failed to get download URL")
      }
    } catch (error) {
      console.error("Error downloading file:", error)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
        <span className="ml-3 text-slate-400">Loading shared files...</span>
      </div>
    )
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-white">Shared Files</h3>
        <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors">
          Share File
        </button>
      </div>

      {sharedFiles.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🔗</div>
          <h4 className="text-xl font-medium text-white mb-2">No shared files yet</h4>
          <p className="text-slate-400 mb-4">Files shared with you or by you will appear here</p>
          <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors">
            Share Your First File
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {sharedFiles.map((file, index) => {
            const icon = getFileIcon(file.name)
            return (
              <div key={index} className="p-4 bg-slate-800/50 rounded-lg border border-slate-700 hover:bg-slate-800/70 transition-colors cursor-pointer" onClick={() => handleFileClick(file.name)}>
                <div className="flex items-start justify-between mb-3">
                  <div className={`file-icon ${icon.class}`}>
                    {icon.text}
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDownload(file.name);
                      }}
                      className="text-slate-400 hover:text-white p-1"
                      title="Download"
                    >
                      ⬇️
                    </button>
                    <button
                      onClick={(e) => e.stopPropagation()}
                      className="text-slate-400 hover:text-white p-1"
                      title="More options"
                    >
                      ⋯
                    </button>
                  </div>
                </div>
                <h4 className="text-white font-medium truncate mb-1">{file.name}</h4>
                <p className="text-sm text-slate-400 mb-2">{formatSize(file.size)}</p>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span>Shared by: You</span>
                  <span>•</span>
                  <span>Public link</span>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}