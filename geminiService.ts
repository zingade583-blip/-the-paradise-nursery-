
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getPlantCareTips = async (plantName: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Provide 3 brief, bulleted care tips for a ${plantName} house plant. Keep it concise and practical.`,
      config: {
        temperature: 0.7,
        topP: 0.9,
      }
    });
    return response.text || "No tips available at the moment.";
  } catch (error) {
    console.error("Error fetching care tips:", error);
    return "Ensure it has indirect sunlight and regular watering.";
  }
};
