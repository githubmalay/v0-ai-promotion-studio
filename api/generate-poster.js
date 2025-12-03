export async function POST(request) {
  try {
    const { imageBase64, title, price, prompt } = await request.json()

    const geminiApiKey = process.env.GEMINI_API_KEY
    if (!geminiApiKey) {
      // Fallback to Canvas generation
      return generateCanvasPoster(imageBase64, title, price)
    }

    try {
      // Try Gemini image generation
      const posterPrompt =
        prompt || `Create a promotional poster for "${title}" priced at ${price}. Make it eye-catching and modern.`

      const response = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": geminiApiKey,
          },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: `${posterPrompt}\n\nCreate a poster image. Make it professional and suitable for social media.`,
                  },
                ],
              },
            ],
          }),
        },
      )

      const data = await response.json()

      if (response.ok && data.candidates?.[0]?.content?.parts?.[0]?.inline_data?.data) {
        return Response.json({
          poster_base64: `data:image/png;base64,${data.candidates[0].content.parts[0].inline_data.data}`,
        })
      }

      // Fallback to Canvas if Gemini fails
      return generateCanvasPoster(imageBase64, title, price)
    } catch {
      // Fallback to Canvas if any error occurs
      return generateCanvasPoster(imageBase64, title, price)
    }
  } catch (error) {
    console.error("Poster generation error:", error)
    return Response.json({ status: "error", message: error.message || "Poster generation failed" }, { status: 500 })
  }
}

async function generateCanvasPoster(imageBase64, title, price) {
  // Since we're in an Edge Function, we'll return a simple SVG-based poster
  const svg = `
    <svg width="1080" height="1080" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#667eea;stop-opacity:1" />
          <stop offset="100%" style="stop-color:#764ba2;stop-opacity:1" />
        </linearGradient>
      </defs>
      <rect width="1080" height="1080" fill="url(#grad)"/>
      <rect x="0" y="0" width="1080" height="540" fill="rgba(255,255,255,0.1)"/>
      <text x="540" y="450" font-size="72" font-weight="bold" text-anchor="middle" fill="white" font-family="Arial">
        ${title.substring(0, 20)}
      </text>
      <text x="540" y="600" font-size="64" text-anchor="middle" fill="#10b981" font-family="Arial" font-weight="bold">
        ${price}
      </text>
      <text x="540" y="750" font-size="32" text-anchor="middle" fill="rgba(255,255,255,0.8)" font-family="Arial">
        Limited Time Offer
      </text>
    </svg>
  `

  // Convert SVG to base64
  const svgBase64 = Buffer.from(svg).toString("base64")

  return Response.json({
    poster_base64: `data:image/svg+xml;base64,${svgBase64}`,
  })
}
