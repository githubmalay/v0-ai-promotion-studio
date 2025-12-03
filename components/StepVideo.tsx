"use client"

import { useState } from "react"
import VideoPreview from "./VideoPreview" // Ensure VideoPreview is imported correctly

export default function StepVideo({ appState, updateState, onNext, onBack }) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const generateVideo = async () => {
    setLoading(true)
    setError("")
    try {
      const response = await fetch("/api/generate-video", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageBase64: appState.imageBase64,
          prompt: appState.content?.video_prompt || "Create a promotional video",
        }),
      })

      const data = await response.json()
      if (!response.ok) throw new Error(data.message)

      updateState({
        video: data.video_url || null,
        videoFallback: data.preview_mode === "css_fallback",
      })
    } catch (err) {
      setError(err.message)
      updateState({ videoFallback: true })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-white mb-2">Step 4: Generate Video</h1>
        <p className="text-slate-400">Create an AI-generated promotional video</p>
      </div>

      <button
        onClick={generateVideo}
        disabled={loading}
        className="w-full bg-gradient-to-r from-purple-500 to-blue-500 text-white font-bold py-3 rounded-lg hover:shadow-lg hover:shadow-purple-500/50 transition-all disabled:opacity-50"
      >
        {loading ? "Generating Video (this may take 1-2 mins)..." : "Generate Video"}
      </button>

      {error && (
        <div className="bg-yellow-500/20 border border-yellow-500 rounded-lg p-4 text-yellow-400">
          Note: {error} - Using CSS preview instead
        </div>
      )}

      {appState.videoFallback && (
        <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 overflow-hidden">
          <VideoPreview title={appState.title} price={appState.price} poster={appState.poster} />
        </div>
      )}

      {appState.video && !appState.videoFallback && (
        <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
          <video controls className="w-full rounded-lg" src={appState.video} />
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
          disabled={!appState.video && !appState.videoFallback}
          className="flex-1 bg-gradient-to-r from-purple-500 to-blue-500 text-white font-bold py-3 rounded-lg hover:shadow-lg hover:shadow-purple-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Continue to Preview →
        </button>
      </div>
    </div>
  )
}

// No changes needed in the VideoPreview component as it is already imported and used correctly
