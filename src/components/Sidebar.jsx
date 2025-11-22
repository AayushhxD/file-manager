"use client"

import React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"

export function Sidebar({ stats = { totalFiles: 0, totalSize: 0 } }) {
  const pathname = usePathname()

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: "📊", href: "/dashboard" },
    { id: "files", label: "My Files", icon: "📁", href: "/files" },
    { id: "recent", label: "Recent", icon: "⏱️", href: "/recent" },
    { id: "shared", label: "Shared", icon: "🔗", href: "/shared" },
    { id: "settings", label: "Settings", icon: "⚙️", href: "/settings" },
  ]

  const formatSize = (bytes) => {
    if (bytes === 0) return '0 B'
    const k = 1024
    const sizes = ['B', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i]
  }

  const isActive = (href) => {
    if (href === "/dashboard" && pathname === "/") return true
    return pathname === href
  }

  return (
    <div className="sidebar">
      <div style={{ marginBottom: "1rem" }}>
        <h1
          style={{
            fontSize: "1.5rem",
            fontWeight: "700",
            background: "var(--primary-gradient)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          ☁️ CloudDrive
        </h1>
        <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", marginTop: "0.25rem" }}>Azure Storage</p>
      </div>

      <nav style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
        {navItems.map((item) => (
          <Link key={item.id} href={item.href}>
            <div
              className={`nav-item ${isActive(item.href) ? "active" : ""}`}
            >
              <span className="nav-icon">{item.icon}</span>
              <span>{item.label}</span>
            </div>
          </Link>
        ))}
      </nav>

      <div style={{ marginTop: "auto", paddingTop: "1rem", borderTop: "1px solid var(--border-color)" }}>
        <div style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" }}>
            <span>Files</span>
            <span style={{ fontWeight: "600", color: "white" }}>{stats.totalFiles}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }}>
            <span>Total Size</span>
            <span style={{ fontWeight: "600", color: "white" }}>{formatSize(stats.totalSize)}</span>
          </div>
          <p style={{ marginBottom: "0.5rem" }}>Storage Used</p>
          <div
            style={{ background: "rgba(99, 102, 241, 0.1)", borderRadius: "8px", height: "6px", overflow: "hidden" }}
          >
            <div style={{ background: "var(--primary-gradient)", height: "100%", width: "45%" }}></div>
          </div>
          <p style={{ marginTop: "0.5rem", fontSize: "0.75rem" }}>2.3 GB / 5 GB</p>
        </div>
      </div>
    </div>
  )
}
