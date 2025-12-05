import { GoogleGenAI, Type, Schema } from "@google/genai";
import { BusinessInfo, GeneratedLandingPage } from "../types";

// Helper to get API key
const getApiKey = (): string => {
  const key = process.env.API_KEY;
  if (!key) {
    console.error("API_KEY is missing from environment variables.");
    throw new Error("API Key is missing.");
  }
  return key;
};

export const generateLandingPage = async (
  info: BusinessInfo
): Promise<GeneratedLandingPage> => {
  const apiKey = getApiKey();
  const ai = new GoogleGenAI({ apiKey });

  const prompt = `
    You are an expert Web Developer AI.
    Your task is to generate a COMPLETE, modern landing page for a small business based on the user's input.

    USER INPUT:
    Business Name: ${info.business_name || "Auto-Detect"}
    Category: ${info.business_category || "Auto-Detect"}
    About: ${info.about || "Auto-Detect"}
    Preferred Colors: ${info.colors || "Auto-Detect"}
    Style: ${info.style || "Auto-Detect"}

    TASK REQUIREMENTS:
    1. Infer any missing details automatically.
    2. Create a full RESPONSIVE single-file HTML landing page using HTML5 + Internal CSS.
    3. Use a modern, clean design (Mobile-First).
    4. You MUST use a CDN for fonts (Google Fonts) and icons (FontAwesome or similar) if needed.
    5. For the CSS framework, strictly use Tailwind CSS via CDN (<script src="https://cdn.tailwindcss.com"></script>) in the generated HTML to ensure it looks great instantly.
    6. Include these sections: Hero, About, Services/Products, Why Choose Us, Testimonials (invent 3 realistic ones), Contact, Footer.
    7. Use "https://picsum.photos/800/600" (or similar dimensions) for placeholder images, with descriptive alt tags.
    8. Add SEO meta tags.

    OUTPUT FORMAT:
    Return a JSON object with the following structure:
    {
      "preview_text": "A short summary of what was generated.",
      "missing_info_added_by_ai": ["List of specific details you had to invent"],
      "full_code": "<!DOCTYPE html>... full html string ...",
      "recommendations": ["List of 2-3 improvements for the user"]
    }
  `;

  const responseSchema: Schema = {
    type: Type.OBJECT,
    properties: {
      preview_text: {
        type: Type.STRING,
        description: "Short overview of the generated landing page",
      },
      missing_info_added_by_ai: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
        description: "List of information the AI had to infer or invent",
      },
      full_code: {
        type: Type.STRING,
        description: "The complete, valid HTML5 code for the landing page",
      },
      recommendations: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
        description: "Professional recommendations for the user",
      },
    },
    required: [
      "preview_text",
      "missing_info_added_by_ai",
      "full_code",
      "recommendations",
    ],
  };

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.7, // Slightly creative but structured
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response from Gemini");
    }

    // Parse the JSON response
    return JSON.parse(text) as GeneratedLandingPage;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
