"use client"

import { useState } from "react"

export default function StepContent({ appState, updateState, onNext, onBack }) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const generateContent = async () => {
    setLoading(true)
    setError("")
    try {
      const response = await fetch("/api/generate-content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: appState.title,
          description: appState.description,
          price: appState.price,
        }),
      })

      const data = await response.json()
      if (!response.ok) throw new Error(data.message)

      updateState({ content: data })
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-white mb-2">Step 2: Generate Content</h1>
        <p className="text-slate-400">AI generates marketing copy with hashtags</p>
      </div>

      <button
        onClick={generateContent}
        disabled={loading}
        className="w-full bg-gradient-to-r from-purple-500 to-blue-500 text-white font-bold py-3 rounded-lg hover:shadow-lg hover:shadow-purple-500/50 transition-all disabled:opacity-50"
      >
        {loading ? "Generating..." : "Generate Content with AI"}
      </button>

      {error && <div className="bg-red-500/20 border border-red-500 rounded-lg p-4 text-red-400">Error: {error}</div>}

      {appState.content && (
        <div className="space-y-4">
          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
            <h3 className="text-slate-400 text-sm font-semibold mb-2">CAPTION</h3>
            <p className="text-white text-lg">{appState.content.final_caption}</p>
          </div>

          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
            <h3 className="text-slate-400 text-sm font-semibold mb-2">DESCRIPTION</h3>
            <p className="text-slate-300">{appState.content.long_description}</p>
          </div>

          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
            <h3 className="text-slate-400 text-sm font-semibold mb-2">HASHTAGS</h3>
            <p className="text-purple-400">{appState.content.hashtags}</p>
          </div>

          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
            <h3 className="text-slate-400 text-sm font-semibold mb-2">POSTER PROMPT</h3>
            <p className="text-slate-300 text-sm italic">{appState.content.poster_prompt}</p>
          </div>

          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
            <h3 className="text-slate-400 text-sm font-semibold mb-2">VIDEO PROMPT</h3>
            <p className="text-slate-300 text-sm italic">{appState.content.video_prompt}</p>
          </div>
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
          disabled={!appState.content}
          className="flex-1 bg-gradient-to-r from-purple-500 to-blue-500 text-white font-bold py-3 rounded-lg hover:shadow-lg hover:shadow-purple-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Continue to Poster →
        </button>
      </div>
    </div>
  )
}
