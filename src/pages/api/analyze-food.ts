import type { NextApiRequest, NextApiResponse } from "next";

type AnalysisResult = {
  foodName: string;
  frequencyScore: number;
  dominantColors: string[];
  phBalance: number;
  pralScore: number;
  nutrients: Array<{ name: string; value: string }>;
  vibrationalProperties: string[];
  narrative: string;
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<AnalysisResult | { error: string }>
) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { image, description } = req.body;

  if (!image && !description) {
    return res.status(400).json({ error: "Please provide an image or description" });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ 
      error: "Gemini API key not configured. Please add GEMINI_API_KEY to your environment variables." 
    });
  }

  try {
    // Prepare the prompt
    const prompt = `You are a spiritual wellness frequency analyst. Analyze this food and provide a detailed vibrational frequency assessment.

${description ? `Food Description: ${description}` : 'Analyze the food in this image.'}

Return a JSON object with this exact structure:
{
  "foodName": "name of the food",
  "frequencyScore": number between 400-790 (THz on electromagnetic spectrum),
  "dominantColors": ["color1", "color2", "color3"] (actual colors like "Red", "Green", "Orange"),
  "phBalance": number between 0-14,
  "pralScore": number (-50 to +50, negative = alkaline, positive = acidic),
  "nutrients": [
    {"name": "Vitamin C", "value": "amount"},
    {"name": "Protein", "value": "amount"},
    {"name": "Fiber", "value": "amount"},
    {"name": "Omega-3", "value": "amount"}
  ],
  "vibrationalProperties": ["property1", "property2", "property3"] (spiritual/energetic qualities like "Grounding", "Clarity", "Vitality"),
  "narrative": "2-3 sentences explaining the food's electromagnetic signature, spiritual properties, and how it resonates with the body's energy field"
}

Focus on the spiritual and vibrational aspects of the food. Use color frequencies, Solfeggio tones, and energy meridian language.`;

    // Build request payload
    const requestBody: any = {
      contents: [{
        parts: image ? [
          { text: prompt },
          { 
            inline_data: {
              mime_type: "image/jpeg",
              data: image.split(',')[1] // Remove data:image/jpeg;base64, prefix
            }
          }
        ] : [{ text: prompt }]
      }],
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 1024,
      }
    };

    // Call Gemini API with correct endpoint and model
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestBody),
      }
    );

    if (!response.ok) {
      const errorData = await response.json();
      console.error("Gemini API Error:", errorData);
      throw new Error(errorData.error?.message || "Failed to analyze food");
    }

    const data = await response.json();
    
    // Extract the generated content
    const generatedText = data.candidates?.[0]?.content?.parts?.[0]?.text;
    
    if (!generatedText) {
      throw new Error("No response from Gemini API");
    }

    // Parse JSON from the response
    // Remove markdown code blocks if present
    const cleanedText = generatedText.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    const analysisResult: AnalysisResult = JSON.parse(cleanedText);

    return res.status(200).json(analysisResult);

  } catch (error) {
    console.error("Analysis error:", error);
    return res.status(500).json({ 
      error: error instanceof Error ? error.message : "Analysis failed" 
    });
  }
}