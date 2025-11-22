"use client"

import React, { useState, useEffect } from "react"

export function RecentActivity() {
  const [activities, setActivities] = useState([])

  useEffect(() => {
    // Mock recent activities
    setActivities([
      {
        id: 1,
        action: "Uploaded",
        file: "project-document.pdf",
        time: "2 hours ago",
        type: "upload"
      },
      {
        id: 2,
        action: "Downloaded",
        file: "presentation.pptx",
        time: "4 hours ago",
        type: "download"
      },
      {
        id: 3,
        action: "Shared",
        file: "report.xlsx",
        time: "1 day ago",
        type: "share"
      },
      {
        id: 4,
        action: "Deleted",
        file: "old-file.txt",
        time: "2 days ago",
        type: "delete"
      }
    ])
  }, [])

  const getActivityIcon = (type) => {
    switch (type) {
      case "upload": return "⬆️"
      case "download": return "⬇️"
      case "share": return "🔗"
      case "delete": return "🗑️"
      default: return "📄"
    }
  }

  const getActivityColor = (type) => {
    switch (type) {
      case "upload": return "text-green-400"
      case "download": return "text-blue-400"
      case "share": return "text-purple-400"
      case "delete": return "text-red-400"
      default: return "text-slate-400"
    }
  }

  return (
    <div className="card">
      <h3 className="text-lg font-semibold text-white mb-4">Recent Activity</h3>
      <div className="space-y-3">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-center gap-3 p-3 bg-slate-800/50 rounded-lg">
            <div className="text-xl">{getActivityIcon(activity.type)}</div>
            <div className="flex-1">
              <p className="text-white text-sm">
                <span className={getActivityColor(activity.type)}>{activity.action}</span>
                {" "}
                <span className="text-slate-300">{activity.file}</span>
              </p>
              <p className="text-xs text-slate-500">{activity.time}</p>
            </div>
          </div>
        ))}
      </div>
      <button className="w-full mt-4 btn btn-secondary btn-sm">
        View All Activity
      </button>
    </div>
  )
}