"use client"

import React, { useState } from "react"

export function TimeFilters() {
  const [selectedFilter, setSelectedFilter] = useState("all")

  const filters = [
    { id: "all", label: "All Time", icon: "📅" },
    { id: "today", label: "Today", icon: "📆" },
    { id: "week", label: "This Week", icon: "📊" },
    { id: "month", label: "This Month", icon: "🗓️" }
  ]

  return (
    <div className="flex items-center gap-2">
      {filters.map((filter) => (
        <button
          key={filter.id}
          onClick={() => setSelectedFilter(filter.id)}
          className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
            selectedFilter === filter.id
              ? "bg-blue-600 text-white"
              : "bg-slate-700 text-slate-300 hover:bg-slate-600"
          }`}
        >
          <span className="mr-2">{filter.icon}</span>
          {filter.label}
        </button>
      ))}
    </div>
  )
}