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

  // Check for API key
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ 
      error: "Gemini API key not configured. Please add GEMINI_API_KEY to your environment variables." 
    });
  }

  try {
    // Prepare the request to Gemini API
    const prompt = `Analyze this food image and provide a detailed vibrational frequency analysis. Return a JSON object with:
- foodName: specific name of the food/meal
- frequencyScore: electromagnetic frequency in THz (range 400-790 based on color spectrum)
- dominantColors: array of dominant colors (red, orange, yellow, green, cyan, blue, violet)
- phBalance: estimated pH value (0-14)
- pralScore: Potential Renal Acid Load score (negative = alkaline, positive = acidic)
- nutrients: array of key nutrients with values (e.g., Omega-3, Vitamin C, Protein, Fiber)
- vibrationalProperties: array of spiritual/energetic properties
- narrative: 2-3 sentence holistic explanation of the food's vibrational impact

Base frequency calculations on the electromagnetic color spectrum:
- Red foods: ~430 THz
- Orange foods: ~480 THz
- Yellow foods: ~520 THz
- Green foods: ~560 THz
- Cyan foods: ~610 THz
- Blue foods: ~670 THz
- Violet foods: ~730 THz`;

    const requestBody: any = {
      contents: [{
        parts: [
          { text: prompt }
        ]
      }]
    };

    // Add image if provided
    if (image) {
      // Extract base64 data from data URL
      const base64Data = image.split(',')[1];
      const mimeType = image.split(';')[0].split(':')[1];
      
      requestBody.contents[0].parts.push({
        inline_data: {
          mime_type: mimeType,
          data: base64Data
        }
      });
    } else if (description) {
      // Add text description
      requestBody.contents[0].parts.push({
        text: `Food description: ${description}`
      });
    }

    // Call Gemini API
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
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
      throw new Error(errorData.error?.message || "Gemini API request failed");
    }

    const data = await response.json();
    
    // Extract the text response
    const textResponse = data.candidates[0]?.content?.parts[0]?.text;
    
    if (!textResponse) {
      throw new Error("No response from Gemini API");
    }

    // Parse JSON from response (removing markdown code blocks if present)
    const jsonMatch = textResponse.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error("Could not extract JSON from Gemini response");
    }

    const analysisResult: AnalysisResult = JSON.parse(jsonMatch[0]);
    
    return res.status(200).json(analysisResult);

  } catch (error) {
    console.error("Gemini API error:", error);
    return res.status(500).json({ 
      error: error instanceof Error ? error.message : "Analysis failed" 
    });
  }
}