import React, { useState } from "react"

export function Navbar() {
  const [notifications] = useState(3) // Mock notification count

  return (
    <div className="navbar">
      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
        <h2 style={{ fontSize: "1.25rem", fontWeight: "600", color: "white" }}>File Manager</h2>
        <div style={{
          background: "linear-gradient(135deg, #6366f1 0%, #3b82f6 50%, #06b6d4 100%)",
          padding: "0.25rem 0.75rem",
          borderRadius: "12px",
          fontSize: "0.75rem",
          fontWeight: "500",
          color: "white"
        }}>
          Azure Storage
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
        <button className="btn btn-secondary btn-sm" style={{
          borderRadius: "10px",
          position: "relative",
          background: "rgba(51, 65, 85, 0.5)"
        }}>
          🔔
          {notifications > 0 && (
            <span style={{
              position: "absolute",
              top: "-8px",
              right: "-8px",
              background: "#ef4444",
              color: "white",
              borderRadius: "50%",
              width: "20px",
              height: "20px",
              fontSize: "0.75rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: "600"
            }}>
              {notifications}
            </span>
          )}
        </button>
        <div style={{
          width: "40px",
          height: "40px",
          borderRadius: "50%",
          background: "linear-gradient(135deg, #6366f1 0%, #3b82f6 50%, #06b6d4 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "1.2rem",
          cursor: "pointer"
        }}>
          👤
        </div>
      </div>
    </div>
  )
}
