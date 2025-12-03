"use client"

import { useState } from "react"

export default function StepPoster({ appState, updateState, onNext, onBack }) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const generatePoster = async () => {
    setLoading(true)
    setError("")
    try {
      const response = await fetch("/api/generate-poster", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageBase64: appState.imageBase64,
          title: appState.title,
          price: appState.price,
          prompt: appState.content?.poster_prompt || "Create a promotional poster",
        }),
      })

      const data = await response.json()
      if (!response.ok) throw new Error(data.message)

      updateState({ poster: data.poster_base64 })
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-white mb-2">Step 3: Generate Poster</h1>
        <p className="text-slate-400">Create an AI-generated promotional poster</p>
      </div>

      <button
        onClick={generatePoster}
        disabled={loading}
        className="w-full bg-gradient-to-r from-purple-500 to-blue-500 text-white font-bold py-3 rounded-lg hover:shadow-lg hover:shadow-purple-500/50 transition-all disabled:opacity-50"
      >
        {loading ? "Generating Poster..." : "Generate Poster"}
      </button>

      {error && <div className="bg-red-500/20 border border-red-500 rounded-lg p-4 text-red-400">Error: {error}</div>}

      {appState.poster && (
        <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
          <img
            src={appState.poster || "/placeholder.svg"}
            alt="Generated Poster"
            className="max-h-96 mx-auto rounded-lg"
          />
        </div>
      )}

      <div className="flex gap-4">
        <button
          onClick={onBack}
          className="flex-1 border border-slate-600 text-slate-300 font-bold py-3 rounded-lg hover:bg-slate-800/50 transition-all"
        >
          ← Back
        </button>
        <button
          onClick={onNext}
          disabled={!appState.poster}
          className="flex-1 bg-gradient-to-r from-purple-500 to-blue-500 text-white font-bold py-3 rounded-lg hover:shadow-lg hover:shadow-purple-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Continue to Video →
        </button>
      </div>
    </div>
  )
}
