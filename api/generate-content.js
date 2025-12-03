export async function POST(request) {
  try {
    const { title, description, price } = await request.json()

    const geminiApiKey = process.env.GEMINI_API_KEY
    if (!geminiApiKey) {
      return Response.json({ status: "error", message: "GEMINI_API_KEY not configured" }, { status: 400 })
    }

    const prompt = `You are a marketing expert. Generate marketing content for this product:
    Title: ${title}
    Description: ${description}
    Price: ${price}
    
    Return ONLY valid JSON (no markdown, no extra text) with these exact fields:
    {
      "final_caption": "A catchy Instagram caption (max 150 chars)",
      "long_description": "A detailed product description (2-3 sentences)",
      "hashtags": "Relevant hashtags starting with # (e.g., #product #sale)",
      "poster_prompt": "A detailed visual prompt for an AI image generator",
      "video_prompt": "A detailed prompt for a promotional video"
    }`

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": geminiApiKey,
        },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.7 },
        }),
      },
    )

    const data = await response.json()

    if (!response.ok || !data.candidates?.[0]?.content?.parts?.[0]?.text) {
      throw new Error("Failed to generate content from Gemini")
    }

    let content
    const textContent = data.candidates[0].content.parts[0].text

    try {
      // Try to parse JSON directly
      content = JSON.parse(textContent)
    } catch {
      // Try to extract JSON from markdown code blocks
      const jsonMatch = textContent.match(/```(?:json)?\s*([\s\S]*?)\s*```/)
      if (jsonMatch) {
        content = JSON.parse(jsonMatch[1])
      } else {
        // Last resort: try to parse the text as-is
        content = JSON.parse(textContent)
      }
    }

    return Response.json(content)
  } catch (error) {
    console.error("Content generation error:", error)
    return Response.json({ status: "error", message: error.message || "Content generation failed" }, { status: 500 })
  }
}
