"use client"

export default function Sidebar({ currentStep, setCurrentStep }) {
  const steps = [
    { number: 1, label: "Upload Product" },
    { number: 2, label: "Generate Content" },
    { number: 3, label: "Generate Poster" },
    { number: 4, label: "Generate Video" },
    { number: 5, label: "Instagram Preview" },
    { number: 6, label: "Download" },
  ]

  return (
    <aside className="w-64 bg-slate-950/50 border-r border-purple-500/30 p-6 flex flex-col">
      <div className="mb-8">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
          AI Promotion Studio
        </h1>
        <p className="text-slate-400 text-sm mt-2">Posters • Videos • Preview</p>
      </div>

      <nav className="space-y-2 flex-1">
        {steps.map((step) => (
          <button
            key={step.number}
            onClick={() => setCurrentStep(step.number)}
            className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-200 ${
              currentStep === step.number
                ? "bg-purple-500/30 border border-purple-400 text-white"
                : "text-slate-300 hover:bg-slate-800/50 hover:text-white"
            }`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                  currentStep === step.number ? "bg-purple-500 text-white" : "bg-slate-700 text-slate-400"
                }`}
              >
                {step.number}
              </div>
              <span className="text-sm">{step.label}</span>
            </div>
          </button>
        ))}
      </nav>

      <div className="pt-6 border-t border-slate-700">
        <a href="/debug" className="block px-4 py-2 text-xs text-slate-400 hover:text-slate-200 transition-colors">
          Debug Info
        </a>
      </div>
    </aside>
  )
}
