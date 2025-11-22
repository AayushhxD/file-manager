"use client"

import React, { useState } from "react"

export function TopNav() {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "File uploaded successfully",
      message: "Your document.pdf has been uploaded",
      time: "2 minutes ago",
      read: false,
      type: "success"
    },
    {
      id: 2,
      title: "Storage limit approaching",
      message: "You're using 85% of your storage",
      time: "1 hour ago",
      read: false,
      type: "warning"
    },
    {
      id: 3,
      title: "New shared file",
      message: "John shared presentation.pptx with you",
      time: "3 hours ago",
      read: true,
      type: "info"
    }
  ])

  const [showNotifications, setShowNotifications] = useState(false)
  const [showProfile, setShowProfile] = useState(false)

  const unreadCount = notifications.filter(n => !n.read).length

  const markAsRead = (id) => {
    setNotifications(prev =>
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    )
  }

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })))
  }

  const getNotificationIcon = (type) => {
    switch (type) {
      case "success": return "✅"
      case "warning": return "⚠️"
      case "error": return "❌"
      default: return "ℹ️"
    }
  }

  return (
    <header className="bg-slate-900/50 backdrop-blur-sm border-b border-slate-700 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h2 className="text-xl font-semibold text-white">Welcome back!</h2>
        </div>

        <div className="flex items-center space-x-4">
          {/* Search Bar */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search files..."
              className="w-64 px-4 py-2 bg-slate-800 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <div className="absolute right-3 top-2.5 text-slate-400">🔍</div>
          </div>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => {
                setShowNotifications(!showNotifications)
                setShowProfile(false)
              }}
              className="relative p-2 text-slate-400 hover:text-white transition-colors"
            >
              🔔
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>

            {showNotifications && (
              <div className="absolute right-0 top-12 w-80 bg-slate-800 border border-slate-700 rounded-lg shadow-xl z-50">
                <div className="p-4 border-b border-slate-700">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-white">Notifications</h3>
                    {unreadCount > 0 && (
                      <button
                        onClick={markAllAsRead}
                        className="text-sm text-blue-400 hover:text-blue-300"
                      >
                        Mark all read
                      </button>
                    )}
                  </div>
                </div>

                <div className="max-h-96 overflow-y-auto">
                  {notifications.length === 0 ? (
                    <div className="p-4 text-center text-slate-400">
                      No notifications
                    </div>
                  ) : (
                    notifications.map((notification) => (
                      <div
                        key={notification.id}
                        className={`p-4 border-b border-slate-700 hover:bg-slate-700/50 cursor-pointer ${
                          !notification.read ? 'bg-slate-700/20' : ''
                        }`}
                        onClick={() => markAsRead(notification.id)}
                      >
                        <div className="flex items-start gap-3">
                          <span className="text-lg">{getNotificationIcon(notification.type)}</span>
                          <div className="flex-1">
                            <h4 className="text-white font-medium">{notification.title}</h4>
                            <p className="text-slate-400 text-sm">{notification.message}</p>
                            <p className="text-slate-500 text-xs mt-1">{notification.time}</p>
                          </div>
                          {!notification.read && (
                            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Profile */}
          <div className="relative">
            <button
              onClick={() => {
                setShowProfile(!showProfile)
                setShowNotifications(false)
              }}
              className="flex items-center gap-2 p-2 text-slate-400 hover:text-white transition-colors"
            >
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold">
                U
              </div>
              <span className="text-sm">User</span>
              <span className="text-slate-400">▼</span>
            </button>

            {showProfile && (
              <div className="absolute right-0 top-12 w-64 bg-slate-800 border border-slate-700 rounded-lg shadow-xl z-50">
                <div className="p-4 border-b border-slate-700">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold">
                      U
                    </div>
                    <div>
                      <h4 className="text-white font-medium">User Name</h4>
                      <p className="text-slate-400 text-sm">user@example.com</p>
                    </div>
                  </div>
                </div>

                <div className="p-2">
                  <button className="w-full text-left px-3 py-2 text-slate-300 hover:bg-slate-700 hover:text-white rounded transition-colors">
                    👤 Profile Settings
                  </button>
                  <button className="w-full text-left px-3 py-2 text-slate-300 hover:bg-slate-700 hover:text-white rounded transition-colors">
                    🔐 Change Password
                  </button>
                  <button className="w-full text-left px-3 py-2 text-slate-300 hover:bg-slate-700 hover:text-white rounded transition-colors">
                    🎨 Theme Settings
                  </button>
                  <div className="border-t border-slate-700 my-2"></div>
                  <button className="w-full text-left px-3 py-2 text-red-400 hover:bg-red-500/10 hover:text-red-300 rounded transition-colors">
                    🚪 Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}