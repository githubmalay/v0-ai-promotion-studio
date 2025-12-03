"use client"

import { useState, useRef } from "react"

export default function StepUpload({ appState, updateState, onNext }) {
  const [dragActive, setDragActive] = useState(false)
  const fileInputRef = useRef(null)

  const handleDrag = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    const files = e.dataTransfer.files
    if (files && files[0]) {
      processFile(files[0])
    }
  }

  const handleChange = (e) => {
    const files = e.target.files
    if (files && files[0]) {
      processFile(files[0])
    }
  }

  const processFile = (file) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      updateState({
        image: file,
        imageBase64: e.target.result,
      })
    }
    reader.readAsDataURL(file)
  }

  const isComplete = appState.imageBase64 && appState.title && appState.description && appState.price

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-white mb-2">Step 1: Upload Product</h1>
        <p className="text-slate-400">Add your product image and details</p>
      </div>

      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-xl p-12 text-center transition-all cursor-pointer ${
          dragActive
            ? "border-purple-400 bg-purple-500/10"
            : "border-slate-600 bg-slate-800/30 hover:border-purple-400/50"
        }`}
        onClick={() => fileInputRef.current?.click()}
      >
        <input ref={fileInputRef} type="file" accept="image/*" onChange={handleChange} className="hidden" />
        <div className="space-y-2">
          <div className="text-4xl">📸</div>
          <p className="text-white font-semibold">Drag your product image here</p>
          <p className="text-slate-400">or click to select</p>
        </div>
      </div>

      {appState.imageBase64 && (
        <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4">
          <img src={appState.imageBase64 || "/placeholder.svg"} alt="Product" className="max-h-48 mx-auto rounded-lg" />
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          type="text"
          placeholder="Product Title"
          value={appState.title}
          onChange={(e) => updateState({ title: e.target.value })}
          className="bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-purple-400"
        />
        <input
          type="text"
          placeholder="Price (e.g., $99)"
          value={appState.price}
          onChange={(e) => updateState({ price: e.target.value })}
          className="bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-purple-400"
        />
      </div>

      <textarea
        placeholder="Product Description"
        value={appState.description}
        onChange={(e) => updateState({ description: e.target.value })}
        rows={4}
        className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-purple-400"
      />

      <button
        onClick={onNext}
        disabled={!isComplete}
        className="w-full bg-gradient-to-r from-purple-500 to-blue-500 text-white font-bold py-3 rounded-lg hover:shadow-lg hover:shadow-purple-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Continue to Content Generation →
      </button>
    </div>
  )
}
