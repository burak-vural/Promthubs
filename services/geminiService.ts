
import { GoogleGenAI } from "@google/genai";

export const optimizePrompt = async (originalPrompt: string): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are a world-class prompt engineer. Optimize the following user prompt to be more effective, clear, and detailed while maintaining its original intent. Return only the optimized prompt.
      
      Original Prompt: "${originalPrompt}"`,
    });
    return response.text?.trim() || originalPrompt;
  } catch (error) {
    console.error("Gemini optimization failed:", error);
    return originalPrompt;
  }
};
