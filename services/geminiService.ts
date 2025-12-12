import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generatePropertyDescription = async (
  type: string,
  location: string,
  features: string[],
  isStudent: boolean
): Promise<string> => {
  try {
    const prompt = `Write a professional and catchy real estate description for a ${type} in ${location}, Zambia. 
    Features: ${features.join(', ')}. 
    ${isStudent ? 'Target audience: University Students (Bedspace/Boarding).' : 'Target audience: General renters/buyers.'}
    Keep it under 100 words. Use Zambian English context where appropriate.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Could not generate description.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Description generation currently unavailable.";
  }
};
