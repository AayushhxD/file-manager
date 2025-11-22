"use client"

import React, { useEffect } from "react"

export function Toast({ message, type = "info", onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose()
    }, 4000)

    return () => clearTimeout(timer)
  }, [onClose])

  const getToastStyles = () => {
    switch (type) {
      case "success":
        return "bg-green-500 text-white"
      case "error":
        return "bg-red-500 text-white"
      case "warning":
        return "bg-yellow-500 text-black"
      default:
        return "bg-blue-500 text-white"
    }
  }

  return (
    <div className={`fixed bottom-6 right-6 z-50 px-6 py-4 rounded-lg shadow-lg ${getToastStyles()} animate-in slide-in-from-right-4`}>
      <div className="flex items-center justify-between">
        <span>{message}</span>
        <button
          onClick={onClose}
          className="ml-4 text-current opacity-70 hover:opacity-100"
        >
          ×
        </button>
      </div>
    </div>
  )
}