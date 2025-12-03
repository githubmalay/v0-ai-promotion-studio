"use client"

import { useState } from "react"
import Sidebar from "@/components/Sidebar"
import StepUpload from "@/components/StepUpload"
import StepContent from "@/components/StepContent"
import StepPoster from "@/components/StepPoster"
import StepVideo from "@/components/StepVideo"
import StepPreview from "@/components/StepPreview"
import StepDownload from "@/components/StepDownload"

export default function Page() {
  const [currentStep, setCurrentStep] = useState(1)
  const [appState, setAppState] = useState({
    // Step 1 data
    image: null,
    imageBase64: "",
    title: "",
    description: "",
    price: "",

    // Step 2 data
    content: null,
    contentLoading: false,

    // Step 3 data
    poster: null,
    posterLoading: false,

    // Step 4 data
    video: null,
    videoLoading: false,
    videoFallback: false,

    // Step 5 data (from step 2)
    // Step 6 data (download)
  })

  const updateState = (updates) => {
    setAppState((prev) => ({ ...prev, ...updates }))
  }

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <StepUpload appState={appState} updateState={updateState} onNext={() => setCurrentStep(2)} />
      case 2:
        return (
          <StepContent
            appState={appState}
            updateState={updateState}
            onNext={() => setCurrentStep(3)}
            onBack={() => setCurrentStep(1)}
          />
        )
      case 3:
        return (
          <StepPoster
            appState={appState}
            updateState={updateState}
            onNext={() => setCurrentStep(4)}
            onBack={() => setCurrentStep(2)}
          />
        )
      case 4:
        return (
          <StepVideo
            appState={appState}
            updateState={updateState}
            onNext={() => setCurrentStep(5)}
            onBack={() => setCurrentStep(3)}
          />
        )
      case 5:
        return (
          <StepPreview
            appState={appState}
            updateState={updateState}
            onNext={() => setCurrentStep(6)}
            onBack={() => setCurrentStep(4)}
          />
        )
      case 6:
        return <StepDownload appState={appState} updateState={updateState} onBack={() => setCurrentStep(5)} />
      default:
        return null
    }
  }

  return (
    <div className="flex h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Sidebar currentStep={currentStep} setCurrentStep={setCurrentStep} />
      <main className="flex-1 overflow-auto p-8">
        <div className="mx-auto max-w-4xl">{renderStep()}</div>
      </main>
    </div>
  )
}
