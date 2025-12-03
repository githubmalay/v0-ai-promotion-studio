export async function POST(request) {
  try {
    const { imageBase64, prompt } = await request.json()

    const runwayApiKey = process.env.RUNWAY_API_KEY

    if (!runwayApiKey) {
      // Fallback to CSS animation mode
      return Response.json({
        preview_mode: "css_fallback",
        message: "Runway API key not configured, using CSS preview",
      })
    }

    try {
      // Step 1: Upload image to Runway
      const uploadResponse = await fetch("https://api.runwayml.com/v1/uploads", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${runwayApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          data: imageBase64,
          content_type: "image/png",
        }),
      })

      if (!uploadResponse.ok) {
        throw new Error("Failed to upload image to Runway")
      }

      const uploadData = await uploadResponse.json()
      const imageUrl = uploadData.url

      // Step 2: Create text-to-video task
      const taskResponse = await fetch("https://api.runwayml.com/v1/text_to_video", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${runwayApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "gen3",
          prompt:
            prompt || "Create a promotional video showcasing this product with smooth transitions and dynamic effects",
          image_url: imageUrl,
          watermark: false,
        }),
      })

      if (!taskResponse.ok) {
        throw new Error("Failed to create video task")
      }

      const taskData = await taskResponse.json()
      const taskId = taskData.id

      // Step 3: Poll for completion (max 30 seconds)
      let videoUrl = null
      for (let i = 0; i < 30; i++) {
        await new Promise((resolve) => setTimeout(resolve, 1000))

        const statusResponse = await fetch(`https://api.runwayml.com/v1/tasks/${taskId}`, {
          headers: {
            Authorization: `Bearer ${runwayApiKey}`,
          },
        })

        const statusData = await statusResponse.json()

        if (statusData.status === "SUCCEEDED") {
          videoUrl = statusData.output[0]
          break
        } else if (statusData.status === "FAILED") {
          throw new Error("Video generation failed")
        }
      }

      if (videoUrl) {
        return Response.json({ video_url: videoUrl })
      } else {
        throw new Error("Video generation timeout")
      }
    } catch (runwayError) {
      console.error("Runway error:", runwayError)
      // Fallback to CSS animation mode
      return Response.json({
        preview_mode: "css_fallback",
        message: "Using CSS preview due to video generation delay",
      })
    }
  } catch (error) {
    console.error("Video generation error:", error)
    return Response.json({ status: "error", message: error.message || "Video generation failed" }, { status: 500 })
  }
}
