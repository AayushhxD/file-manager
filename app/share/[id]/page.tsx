"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"

interface FileData {
  fileName: string
  url: string
  linkType: string
}

export default function SharePage() {
  const params = useParams()
  const shareId = params.id
  const [fileData, setFileData] = useState<FileData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchSharedFile = async () => {
      try {
        const response = await fetch(`/api/share?id=${shareId}`)
        if (response.ok) {
          const data = await response.json()
          setFileData(data)
        } else {
          const errorData = await response.json()
          setError(errorData.error || 'Failed to load shared file')
        }
      } catch (err) {
        setError('Error loading shared file')
      } finally {
        setLoading(false)
      }
    }

    if (shareId) {
      fetchSharedFile()
    }
  }, [shareId])

  const handleDownload = () => {
    if (fileData?.url) {
      window.open(fileData.url, '_blank')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <h2 className="text-xl font-semibold text-white mb-2">Loading Shared File</h2>
          <p className="text-slate-400">Please wait...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">❌</div>
          <h2 className="text-xl font-semibold text-white mb-2">Access Denied</h2>
          <p className="text-slate-400">{error}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-slate-800/50 rounded-lg border border-slate-700 p-6">
        <div className="text-center mb-6">
          <div className="text-4xl mb-4">📁</div>
          <h1 className="text-2xl font-bold text-white mb-2">Shared File</h1>
          <p className="text-slate-400">Someone shared a file with you</p>
        </div>

        <div className="space-y-4">
          <div className="p-4 bg-slate-700/50 rounded-lg">
            <h3 className="text-white font-medium mb-2">{fileData?.fileName}</h3>
            <p className="text-sm text-slate-400">
              Link Type: {fileData?.linkType === 'view' ? 'View Only' : 'Download Allowed'}
            </p>
          </div>

          <button
            onClick={handleDownload}
            className="w-full px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            <span>⬇️</span>
            {fileData?.linkType === 'view' ? 'View File' : 'Download File'}
          </button>
        </div>
      </div>
    </div>
  )
}