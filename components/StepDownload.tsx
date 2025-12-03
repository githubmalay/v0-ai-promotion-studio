"use client"

export default function StepDownload({ appState, onBack }) {
  const downloadFile = (data, filename, type) => {
    if (type === "image") {
      const link = document.createElement("a")
      link.href = data
      link.download = filename
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    } else if (type === "text") {
      const element = document.createElement("a")
      element.setAttribute("href", "data:text/plain;charset=utf-8," + encodeURIComponent(data))
      element.setAttribute("download", filename)
      element.style.display = "none"
      document.body.appendChild(element)
      element.click()
      document.body.removeChild(element)
    }
  }

  const caption = `${appState.content?.final_caption}\n\n${appState.content?.hashtags}`

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-white mb-2">Step 6: Download Assets</h1>
        <p className="text-slate-400">Save all your promotional materials</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Poster Download */}
        <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 space-y-4">
          <div className="text-4xl">🖼️</div>
          <h3 className="text-white font-bold">Poster</h3>
          <p className="text-slate-400 text-sm">High-quality promotional poster with AI-generated design</p>
          <button
            onClick={() => downloadFile(appState.poster, "poster.png", "image")}
            disabled={!appState.poster}
            className="w-full bg-purple-500 hover:bg-purple-600 text-white font-bold py-2 rounded-lg transition-all disabled:opacity-50"
          >
            Download Poster
          </button>
        </div>

        {/* Caption Download */}
        <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 space-y-4">
          <div className="text-4xl">📝</div>
          <h3 className="text-white font-bold">Caption</h3>
          <p className="text-slate-400 text-sm">AI-generated caption with hashtags for Instagram</p>
          <button
            onClick={() => downloadFile(caption, "caption.txt", "text")}
            disabled={!appState.content}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 rounded-lg transition-all disabled:opacity-50"
          >
            Download Caption
          </button>
        </div>

        {/* Video Download */}
        <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 space-y-4">
          <div className="text-4xl">🎥</div>
          <h3 className="text-white font-bold">Video</h3>
          <p className="text-slate-400 text-sm">
            {appState.videoFallback ? "CSS-animated preview video" : "AI-generated promotional video"}
          </p>
          <button
            onClick={() => {
              if (appState.videoFallback) {
                const link = document.createElement("a")
                link.href = "#"
                link.download = "video-preview.html"
                document.body.appendChild(link)
                // Note: In a real app, you'd generate and download the video file
                alert("Video preview - export manually from browser")
                document.body.removeChild(link)
              } else if (appState.video) {
                const link = document.createElement("a")
                link.href = appState.video
                link.download = "video.mp4"
                document.body.appendChild(link)
                link.click()
                document.body.removeChild(link)
              }
            }}
            disabled={!appState.video && !appState.videoFallback}
            className="w-full bg-pink-500 hover:bg-pink-600 text-white font-bold py-2 rounded-lg transition-all disabled:opacity-50"
          >
            Download Video
          </button>
        </div>
      </div>

      <div className="bg-gradient-to-r from-purple-500/20 to-blue-500/20 border border-purple-500/50 rounded-xl p-6">
        <h3 className="text-white font-bold mb-2">Summary</h3>
        <ul className="text-slate-300 space-y-1 text-sm">
          <li>✓ Product: {appState.title}</li>
          <li>✓ Price: {appState.price}</li>
          <li>✓ AI Caption: Generated</li>
          <li>✓ Poster: AI-generated</li>
          <li>✓ Video: {appState.videoFallback ? "CSS Preview" : "AI-generated"}</li>
        </ul>
      </div>

      <div className="flex gap-4">
        <button
          onClick={onBack}
          className="flex-1 border border-slate-600 text-slate-300 font-bold py-3 rounded-lg hover:bg-slate-800/50 transition-all"
        >
          ← Back
        </button>
        <button
          onClick={() => {
            alert("Your promotion is ready! All assets have been downloaded.")
            window.location.href = "/"
          }}
          className="flex-1 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold py-3 rounded-lg hover:shadow-lg hover:shadow-green-500/50 transition-all"
        >
          Finish & Start Over
        </button>
      </div>
    </div>
  )
}
