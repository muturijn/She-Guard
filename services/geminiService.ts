import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { GeoLocation, GroundingChunk } from '../types';

const modelFlash = 'gemini-2.5-flash';

// Helper to safely get the AI instance
// This prevents the app from crashing immediately on load if the API key is missing
const getAIClient = (): GoogleGenAI | null => {
  const apiKey = process.env.API_KEY;
  
  if (!apiKey || apiKey.includes("API_KEY")) {
    console.warn("Gemini API Key is missing or invalid. Please check your Netlify environment variables.");
    return null;
  }
  
  try {
    return new GoogleGenAI({ apiKey });
  } catch (error) {
    console.error("Failed to initialize GoogleGenAI client:", error);
    return null;
  }
};

export const analyzePhishing = async (text: string): Promise<string> => {
  try {
    const ai = getAIClient();
    if (!ai) return "AI Analysis unavailable. (System: API Key missing)";

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: modelFlash,
      contents: `Analyze the following text (email, message, or link description) for potential phishing or scam indicators. 
      Provide a risk assessment (Low, Medium, High) and explain specifically why it looks suspicious or safe in simple terms suitable for digital literacy education.
      
      Text to analyze: "${text}"`,
      config: {
        systemInstruction: "You are a cybersecurity expert helping women and girls identify online threats. Be encouraging but firm about safety."
      }
    });
    return response.text || "Could not analyze text.";
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return "An error occurred while analyzing the text. Please try again.";
  }
};

export const findLocalResources = async (location: GeoLocation, query: string): Promise<{ text: string, chunks: GroundingChunk[] }> => {
  try {
    const ai = getAIClient();
    if (!ai) return { text: "Location services unavailable. (System: API Key missing)", chunks: [] };

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: modelFlash,
      contents: `Find local resources for: ${query}. Focus on women's shelters, legal aid for gender-based violence, or digital safety organizations near the provided location. Provide a summary of the best options.`,
      config: {
        tools: [{ googleMaps: {} }],
        toolConfig: {
          retrievalConfig: {
            latLng: {
              latitude: location.latitude,
              longitude: location.longitude
            }
          }
        }
      }
    });

    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks as GroundingChunk[] || [];
    return {
      text: response.text || "No resources found nearby.",
      chunks: chunks
    };

  } catch (error) {
    console.error("Gemini Maps Error:", error);
    return { text: "Unable to retrieve local resources at this time.", chunks: [] };
  }
};

export const getSafetyAdvice = async (topic: string): Promise<string> => {
    try {
        const ai = getAIClient();
        if (!ai) return "Safety advice currently unavailable.";

        const response: GenerateContentResponse = await ai.models.generateContent({
            model: modelFlash,
            contents: `Give 3 concise, actionable tips regarding: ${topic}. tailored for a female activist or user protecting against digital GBV.`,
        });
        return response.text || "No advice available.";
    } catch (error) {
        return "Advice currently unavailable.";
    }
}