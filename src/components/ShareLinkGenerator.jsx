"use client"

import React, { useState, useEffect } from "react"

export function ShareLinkGenerator({ selectedFile } = {}) {
  const [isOpen, setIsOpen] = useState(false)
  const [linkType, setLinkType] = useState("view")
  const [expiresIn, setExpiresIn] = useState("7")
  const [password, setPassword] = useState("")
  const [generatedLink, setGeneratedLink] = useState("")
  const [files, setFiles] = useState([])
  const [currentSelectedFile, setCurrentSelectedFile] = useState(selectedFile || "")

  useEffect(() => {
    // Fetch available files
    const fetchFiles = async () => {
      try {
        const response = await fetch('http://localhost:3000/api/list')
        if (response.ok) {
          const fileList = await response.json()
          setFiles(fileList)
        }
      } catch (error) {
        console.error('Error fetching files:', error)
      }
    }
    fetchFiles()
  }, [])

  const handleGenerate = async () => {
    const fileToShare = currentSelectedFile || selectedFile
    if (!fileToShare) {
      alert('Please select a file to share first')
      return
    }

    try {
      const response = await fetch('http://localhost:3000/api/share', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fileName: fileToShare,
          linkType,
          expiresIn,
          password
        })
      })

      if (response.ok) {
        const data = await response.json()
        setGeneratedLink(data.shareUrl)
      } else {
        console.error('Failed to generate share link')
      }
    } catch (error) {
      console.error('Error generating share link:', error)
    }
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedLink)
    // You could show a toast notification here
  }

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors flex items-center gap-2"
      >
        <span>🔗</span>
        Share Files
      </button>

      {isOpen && (
        <div className="absolute right-0 top-12 w-96 bg-slate-800 border border-slate-700 rounded-lg shadow-xl z-50">
          <div className="p-4">
            <h3 className="text-lg font-semibold text-white mb-4">Generate Share Link</h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Select File</label>
                <select
                  value={currentSelectedFile}
                  onChange={(e) => setCurrentSelectedFile(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Choose a file to share...</option>
                  {files.map((file, index) => (
                    <option key={index} value={file.name}>{file.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Link Type</label>
                <select
                  value={linkType}
                  onChange={(e) => setLinkType(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="view">View Only</option>
                  <option value="download">Allow Download</option>
                  <option value="edit">Allow Edit</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Expires In</label>
                <select
                  value={expiresIn}
                  onChange={(e) => setExpiresIn(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="1">1 day</option>
                  <option value="7">7 days</option>
                  <option value="30">30 days</option>
                  <option value="never">Never</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Password (Optional)</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Leave empty for no password"
                  className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <button
                onClick={handleGenerate}
                className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
              >
                Generate Link
              </button>

              {generatedLink && (
                <div className="mt-4 p-3 bg-slate-700 rounded-lg">
                  <p className="text-sm text-slate-300 mb-2">Share Link:</p>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={generatedLink}
                      readOnly
                      className="flex-1 px-3 py-2 bg-slate-600 border border-slate-500 rounded text-white text-sm"
                    />
                    <button
                      onClick={copyToClipboard}
                      className="px-3 py-2 bg-slate-600 hover:bg-slate-500 text-white rounded transition-colors"
                    >
                      📋
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}