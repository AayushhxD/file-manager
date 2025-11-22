"use client"

import React, { useState, useEffect } from "react"

export function DashboardStats() {
  const [stats, setStats] = useState({
    totalFiles: 0,
    totalSize: "0 B",
    uploadsToday: 0,
    downloadsToday: 0
  })

  useEffect(() => {
    // Fetch stats from API
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const response = await fetch("/api/list")
      if (response.ok) {
        const files = await response.json()
        const totalSize = files.reduce((sum, file) => sum + (file.size || 0), 0)

        setStats({
          totalFiles: files.length,
          totalSize: formatSize(totalSize),
          uploadsToday: Math.floor(Math.random() * 10), // Mock data
          downloadsToday: Math.floor(Math.random() * 20) // Mock data
        })
      }
    } catch (error) {
      console.error("Error fetching stats:", error)
    }
  }

  const formatSize = (bytes) => {
    if (bytes === 0) return '0 B'
    const k = 1024
    const sizes = ['B', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i]
  }

  const statCards = [
    {
      title: "Total Files",
      value: stats.totalFiles,
      icon: "📁",
      color: "from-blue-500 to-blue-600"
    },
    {
      title: "Storage Used",
      value: stats.totalSize,
      icon: "💾",
      color: "from-green-500 to-green-600"
    },
    {
      title: "Uploads Today",
      value: stats.uploadsToday,
      icon: "⬆️",
      color: "from-purple-500 to-purple-600"
    },
    {
      title: "Downloads Today",
      value: stats.downloadsToday,
      icon: "⬇️",
      color: "from-orange-500 to-orange-600"
    }
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {statCards.map((stat, index) => (
        <div key={index} className="card group hover:scale-105 transition-transform duration-200">
          <div className="flex items-center justify-between mb-4">
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${stat.color} flex items-center justify-center text-2xl`}>
              {stat.icon}
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-white">{stat.value}</p>
              <p className="text-sm text-slate-400">{stat.title}</p>
            </div>
          </div>
          <div className="w-full bg-slate-700 rounded-full h-2">
            <div className={`h-2 rounded-full bg-gradient-to-r ${stat.color} transition-all duration-500`} style={{ width: '75%' }}></div>
          </div>
        </div>
      ))}
    </div>
  )
}