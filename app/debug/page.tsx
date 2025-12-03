"use client"

import { useEffect, useState } from "react"

export default function DebugPage() {
  const [status, setStatus] = useState("loading")
  const [apiKeys, setApiKeys] = useState({
    GEMINI_API_KEY: "❌ Not set",
    RUNWAY_API_KEY: "❌ Not set",
    BACKEND_URL: process.env.NEXT_PUBLIC_BACKEND_URL || "/api",
    FRONTEND_URL: process.env.NEXT_PUBLIC_FRONTEND_URL || "/",
  })

  useEffect(() => {
    // Check backend health
    const checkHealth = async () => {
      try {
        const response = await fetch("/api/health")
        const data = await response.json()
        setStatus(data.status === "ok" ? "connected" : "error")
      } catch {
        setStatus("error")
      }
    }

    checkHealth()

    // Simulate API key detection (in real scenario, would come from server)
    // This is just for demo purposes
    setApiKeys((prev) => ({
      ...prev,
      GEMINI_API_KEY: process.env.NEXT_PUBLIC_GEMINI_KEY ? "✓ Set" : "❌ Not set",
      RUNWAY_API_KEY: process.env.NEXT_PUBLIC_RUNWAY_KEY ? "✓ Set" : "❌ Not set",
    }))
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-8">
      <div className="max-w-2xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Debug Console</h1>
          <p className="text-slate-400">AI Promotion Studio Configuration</p>
        </div>

        {/* Backend Status */}
        <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
          <h2 className="text-lg font-bold text-white mb-4">Backend Status</h2>
          <div className="flex items-center gap-3">
            <div className={`w-3 h-3 rounded-full ${status === "connected" ? "bg-green-500" : "bg-red-500"}`}></div>
            <span className="text-slate-300">
              {status === "connected" ? "Backend is running" : "Backend connection failed"}
            </span>
          </div>
        </div>

        {/* Environment Variables */}
        <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
          <h2 className="text-lg font-bold text-white mb-4">Environment Variables</h2>
          <div className="space-y-3">
            {Object.entries(apiKeys).map(([key, value]) => (
              <div
                key={key}
                className="flex justify-between items-center py-2 border-b border-slate-700/50 last:border-0"
              >
                <span className="text-slate-400 font-mono text-sm">{key}</span>
                <span className="text-slate-300">{value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Available Endpoints */}
        <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
          <h2 className="text-lg font-bold text-white mb-4">Available Endpoints</h2>
          <div className="space-y-2">
            <div className="text-sm">
              <span className="text-green-400">GET</span> <span className="text-slate-300">/api/health</span>
            </div>
            <div className="text-sm">
              <span className="text-blue-400">POST</span> <span className="text-slate-300">/api/generate-content</span>
            </div>
            <div className="text-sm">
              <span className="text-blue-400">POST</span> <span className="text-slate-300">/api/generate-poster</span>
            </div>
            <div className="text-sm">
              <span className="text-blue-400">POST</span> <span className="text-slate-300">/api/generate-video</span>
            </div>
          </div>
        </div>

        {/* Setup Instructions */}
        <div className="bg-purple-900/30 border border-purple-500/50 rounded-xl p-6">
          <h2 className="text-lg font-bold text-white mb-4">Setup Instructions</h2>
          <ol className="space-y-2 text-slate-300 text-sm list-decimal list-inside">
            <li>Go to V0 → Vars (in-chat sidebar)</li>
            <li>Add GEMINI_API_KEY from Google AI Studio</li>
            <li>Add RUNWAY_API_KEY from Runway API</li>
            <li>Refresh this page to verify keys are loaded</li>
            <li>Return to home and start creating!</li>
          </ol>
        </div>

        <a
          href="/"
          className="block text-center bg-gradient-to-r from-purple-500 to-blue-500 text-white font-bold py-3 rounded-lg hover:shadow-lg hover:shadow-purple-500/50 transition-all"
        >
          Back to Studio
        </a>
      </div>
    </div>
  )
}
