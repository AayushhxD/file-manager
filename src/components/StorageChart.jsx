"use client"

import React, { useState, useEffect } from "react"

export function StorageChart() {
  const [storageData, setStorageData] = useState({
    used: 2.3,
    total: 5,
    breakdown: [
      { type: "Documents", size: 1.2, color: "#3b82f6" },
      { type: "Images", size: 0.8, color: "#10b981" },
      { type: "Videos", size: 0.2, color: "#f59e0b" },
      { type: "Other", size: 0.1, color: "#ef4444" }
    ]
  })

  const usedPercentage = (storageData.used / storageData.total) * 100

  return (
    <div className="card">
      <h3 className="text-lg font-semibold text-white mb-4">Storage Overview</h3>

      <div className="space-y-6">
        {/* Storage Usage Bar */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-slate-400">Storage Used</span>
            <span className="text-white font-medium">
              {storageData.used} GB / {storageData.total} GB
            </span>
          </div>
          <div className="w-full bg-slate-700 rounded-full h-3">
            <div
              className="h-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 transition-all duration-500"
              style={{ width: `${usedPercentage}%` }}
            ></div>
          </div>
          <p className="text-sm text-slate-500 mt-1">{usedPercentage.toFixed(1)}% used</p>
        </div>

        {/* Storage Breakdown */}
        <div>
          <h4 className="text-white font-medium mb-3">Storage Breakdown</h4>
          <div className="space-y-3">
            {storageData.breakdown.map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: item.color }}
                  ></div>
                  <span className="text-slate-300">{item.type}</span>
                </div>
                <span className="text-white font-medium">{item.size} GB</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="pt-4 border-t border-slate-700">
          <div className="grid grid-cols-2 gap-3">
            <button className="btn btn-secondary btn-sm">
              🗂️ Organize Files
            </button>
            <button className="btn btn-secondary btn-sm">
              🧹 Clean Up
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}