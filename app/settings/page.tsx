import { Suspense } from "react"
import { Settings } from "../../src/components/Settings"

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Settings</h1>
        <p className="text-slate-400">Manage your account preferences and application settings</p>
      </div>

      <div className="card">
        <Suspense fallback={
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
            <span className="ml-3 text-slate-400">Loading settings...</span>
          </div>
        }>
          <Settings />
        </Suspense>
      </div>
    </div>
  )
}