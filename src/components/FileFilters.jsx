"use client"

import React, { useState } from "react"

export function FileFilters() {
  const [searchTerm, setSearchTerm] = useState("")
  const [sortBy, setSortBy] = useState("name")
  const [filterType, setFilterType] = useState("all")

  const fileTypes = [
    { value: "all", label: "All Files", icon: "📁" },
    { value: "pdf", label: "PDFs", icon: "📄" },
    { value: "image", label: "Images", icon: "🖼️" },
    { value: "document", label: "Documents", icon: "📝" },
    { value: "video", label: "Videos", icon: "🎥" }
  ]

  return (
    <div className="flex flex-wrap items-center gap-4 p-4 bg-slate-800/50 rounded-lg border border-slate-700">
      <div className="flex-1 min-w-64">
        <div className="relative">
          <input
            type="text"
            placeholder="Search files..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 pl-10 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <div className="absolute left-3 top-2.5 text-slate-400">🔍</div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <label className="text-sm text-slate-300">Sort by:</label>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="name">Name</option>
          <option value="date">Date</option>
          <option value="size">Size</option>
          <option value="type">Type</option>
        </select>
      </div>

      <div className="flex items-center gap-2">
        <label className="text-sm text-slate-300">Filter:</label>
        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          className="px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {fileTypes.map((type) => (
            <option key={type.value} value={type.value}>
              {type.icon} {type.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}