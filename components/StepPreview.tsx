"use client"

import { useState } from "react"

export default function StepPreview({ appState, updateState, onNext, onBack }) {
  const [currentSlide, setCurrentSlide] = useState(0)

  const nextSlide = () => {
    setCurrentSlide(currentSlide === 0 ? 1 : 0)
  }

  const prevSlide = () => {
    setCurrentSlide(currentSlide === 0 ? 1 : 0)
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-white mb-2">Step 5: Instagram Preview</h1>
        <p className="text-slate-400">See how your promotion looks on Instagram</p>
      </div>

      <div className="flex justify-center">
        <div className="w-full max-w-sm bg-white rounded-3xl shadow-2xl overflow-hidden">
          {/* Instagram header */}
          <div className="bg-white p-3 border-b border-gray-200 flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-yellow-400 via-red-500 to-purple-600"></div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-gray-900">@yourproduct</p>
              <p className="text-xs text-gray-500">Just now</p>
            </div>
            <span className="text-gray-900">•••</span>
          </div>

          {/* Carousel */}
          <div className="relative bg-black aspect-square overflow-hidden">
            {currentSlide === 0 && appState.poster ? (
              <img
                src={appState.poster || "/placeholder.svg"}
                alt="Poster slide"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-purple-500 to-blue-600 p-6">
                <div className="text-center">
                  {appState.poster && (
                    <img
                      src={appState.poster || "/placeholder.svg"}
                      alt="Video preview"
                      className="w-32 h-32 rounded-lg mx-auto mb-4 object-cover"
                    />
                  )}
                  <p className="text-white text-lg font-bold">{appState.title}</p>
                  <p className="text-green-400 text-xl font-bold mt-2">{appState.price}</p>
                </div>
              </div>
            )}

            {/* Carousel indicators */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
              <button
                onClick={() => setCurrentSlide(0)}
                className={`w-2 h-2 rounded-full transition-all ${currentSlide === 0 ? "bg-white w-6" : "bg-white/50"}`}
              />
              <button
                onClick={() => setCurrentSlide(1)}
                className={`w-2 h-2 rounded-full transition-all ${currentSlide === 1 ? "bg-white w-6" : "bg-white/50"}`}
              />
            </div>

            {/* Navigation arrows */}
            <button
              onClick={prevSlide}
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white text-2xl hover:opacity-70"
            >
              ‹
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white text-2xl hover:opacity-70"
            >
              ›
            </button>
          </div>

          {/* Instagram interactions */}
          <div className="bg-white p-3">
            <div className="flex gap-3 mb-3 text-2xl">
              <button className="hover:opacity-70">🤍</button>
              <button className="hover:opacity-70">💬</button>
              <button className="hover:opacity-70">✈️</button>
              <button className="ml-auto hover:opacity-70">📌</button>
            </div>

            <p className="text-sm text-gray-600 mb-2">
              <span className="font-semibold text-gray-900">10.5K likes</span>
            </p>

            <p className="text-sm text-gray-900">
              <span className="font-semibold">@yourproduct</span>{" "}
              <span className="text-gray-600">{appState.content?.final_caption}</span>
            </p>

            <p className="text-sm text-purple-600 mt-2">{appState.content?.hashtags}</p>

            <p className="text-xs text-gray-500 mt-3">View all 234 comments</p>
          </div>
        </div>
      </div>

      <div className="flex gap-4">
        <button
          onClick={onBack}
          className="flex-1 border border-slate-600 text-slate-300 font-bold py-3 rounded-lg hover:bg-slate-800/50 transition-all"
        >
          ← Back
        </button>
        <button
          onClick={onNext}
          className="flex-1 bg-gradient-to-r from-purple-500 to-blue-500 text-white font-bold py-3 rounded-lg hover:shadow-lg hover:shadow-purple-500/50 transition-all"
        >
          Continue to Download →
        </button>
      </div>
    </div>
  )
}
