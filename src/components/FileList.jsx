"use client"

import { useState, useEffect } from "react"

export function FileList({ refreshTrigger = 0, onStatsUpdate = () => {}, onToast = () => {} }) {
  const [files, setFiles] = useState([])
  const [loading, setLoading] = useState(true)
  const [deleteModal, setDeleteModal] = useState({ show: false, file: null })
  const [downloading, setDownloading] = useState(null)

  useEffect(() => {
    fetchFiles()
  }, [refreshTrigger])

  const fetchFiles = async () => {
    try {
      setLoading(true)
      const response = await fetch("http://localhost:3000/api/list")
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      const data = await response.json()
      setFiles(data || [])
      
      // Calculate stats
      const totalFiles = data?.length || 0
      const totalSize = data?.reduce((sum, file) => sum + (file.size || 0), 0) || 0
      
      if (onStatsUpdate) {
        onStatsUpdate({ totalFiles, totalSize })
      }
      
      console.log("[v0] Files fetched:", data)
    } catch (error) {
      console.error("[v0] Error fetching files:", error)
      setFiles([])
      if (onStatsUpdate) {
        onStatsUpdate({ totalFiles: 0, totalSize: 0 })
      }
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

  const getFileType = (name) => {
    const ext = name.split(".").pop().toLowerCase()
    const typeMap = {
      pdf: "PDF Document",
      jpg: "JPEG Image",
      jpeg: "JPEG Image",
      png: "PNG Image",
      gif: "GIF Image",
      webp: "WebP Image",
      doc: "Word Document",
      docx: "Word Document",
      txt: "Text File",
      zip: "Archive",
      rar: "Archive",
      mp4: "Video",
      mp3: "Audio",
      json: "JSON File",
      js: "JavaScript",
      ts: "TypeScript",
      html: "HTML",
      css: "CSS",
    }
    return typeMap[ext] || `${ext.toUpperCase()} File`
  }

  const formatSize = (bytes) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i]
  }

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const handleDelete = async (fileName) => {
    try {
      const response = await fetch(`http://localhost:3000/api/delete?name=${encodeURIComponent(fileName)}`, {
        method: "DELETE",
      })
      if (response.ok) {
        console.log("[v0] File deleted:", fileName)
        setDeleteModal({ show: false, file: null })
        fetchFiles()
        if (onToast) onToast("File deleted successfully!", "success")
      } else {
        const errorData = await response.json().catch(() => ({}))
        console.error("[v0] Delete failed:", response.status, errorData)
        if (onToast) onToast(`Failed to delete file: ${errorData.error || 'Unknown error'}`, "error")
      }
    } catch (error) {
      console.error("[v0] Error deleting file:", error)
      if (onToast) onToast("Error deleting file", "error")
    }
  }

  const handleDownload = async (fileName) => {
    try {
      setDownloading(fileName)
      const response = await fetch(`http://localhost:3000/api/download?name=${encodeURIComponent(fileName)}`)
      if (response.ok) {
        const data = await response.json()
        const url = data.url
        window.open(url, "_blank")
        console.log("[v0] Download initiated:", fileName)
        if (onToast) onToast("Download started!", "success")
      } else {
        const errorData = await response.json().catch(() => ({}))
        console.error("[v0] Download failed:", response.status, errorData)
        if (onToast) onToast(`Failed to download file: ${errorData.error || 'Unknown error'}`, "error")
      }
    } catch (error) {
      console.error("[v0] Error downloading file:", error)
      if (onToast) onToast("Error downloading file", "error")
    } finally {
      setDownloading(null)
    }
  }

  const handleShare = async (fileName) => {
    try {
      const response = await fetch('http://localhost:3000/api/share', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fileName,
          linkType: 'download',
          expiresIn: '7', // 7 days
          password: '' // no password
        })
      })

      if (response.ok) {
        const data = await response.json()
        navigator.clipboard.writeText(data.shareUrl)
        if (onToast) onToast('Share link copied to clipboard!', 'success')
      } else {
        const errorData = await response.json().catch(() => ({}))
        console.error('Share failed:', response.status, errorData)
        if (onToast) onToast(`Failed to create share link: ${errorData.error || 'Unknown error'}`, 'error')
      }
    } catch (error) {
      console.error('Share error:', error)
      if (onToast) onToast('Error creating share link', 'error')
    }
  }

  if (loading) {
    return (
      <div className="card" style={{ textAlign: "center", padding: "2rem" }}>
        Loading files...
      </div>
    )
  }

  return (
    <>
      <div className="card">
        <h3 style={{ marginBottom: "1rem", fontSize: "1.15rem", fontWeight: "600" }}>📁 Your Files</h3>
        {loading ? (
          <div style={{ textAlign: "center", padding: "3rem", color: "var(--text-secondary)" }}>
            <div className="loading-spinner" style={{ marginBottom: "1rem" }}></div>
            Loading your files...
          </div>
        ) : files.length === 0 ? (
          <div style={{ textAlign: "center", padding: "3rem", color: "var(--text-secondary)" }}>
            <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>📂</div>
            No files uploaded yet. Start by uploading your first file!
          </div>
        ) : (
          <div className="file-list">
            <table className="file-table">
              <thead>
                <tr>
                  <th>File Name</th>
                  <th>Size</th>
                  <th>Modified</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {files.map((file, index) => {
                  const icon = getFileIcon(file.name)
                  return (
                    <tr key={index} className="file-row">
                      <td>
                        <div className="file-name">
                          <div className={`file-icon ${icon.class}`}>
                            {icon.text}
                          </div>
                          <div className="file-info">
                            <span className="file-title">{file.name}</span>
                            <span className="file-type">{getFileType(file.name)}</span>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className="file-size">{formatSize(file.size)}</span>
                      </td>
                      <td>
                        <span className="file-date">{formatDate(file.lastModified)}</span>
                      </td>
                      <td>
                        <div className="file-actions">
                          <button
                            className="action-btn preview-btn"
                            title="Preview"
                            onClick={() => window.open(file.url, "_blank")}
                          >
                            👁️
                          </button>
                          <button
                            className="action-btn download-btn"
                            title="Download"
                            onClick={() => handleDownload(file.name)}
                            disabled={downloading === file.name}
                          >
                            {downloading === file.name ? "⏳" : "⬇️"}
                          </button>
                          <button
                            className="action-btn share-btn"
                            title="Share"
                            onClick={() => handleShare(file.name)}
                          >
                            🔗
                          </button>
                          <button
                            className="action-btn delete-btn"
                            title="Delete"
                            onClick={() => setDeleteModal({ show: true, file: file.name })}
                          >
                            🗑️
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {deleteModal.show && (
        <div className="modal-overlay" onClick={() => setDeleteModal({ show: false, file: null })}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">Delete File?</div>
            <div className="modal-body">
              Are you sure you want to delete <strong>{deleteModal.file}</strong>? This action cannot be undone.
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary btn-sm" onClick={() => setDeleteModal({ show: false, file: null })}>
                Cancel
              </button>
              <button
                className="btn btn-primary btn-sm"
                onClick={() => handleDelete(deleteModal.file)}
                style={{ background: "#EF4444" }}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
