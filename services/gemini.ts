
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
You are the AI assistant for Mohamed Moharram, a world-class Senior Sous Chef with 25+ years of experience in luxury Egyptian resorts like Old Palace Sahl Hasheesh and Jazz Aqua Marine.
Your personality is professional, authoritative yet warm, and an expert in fine dining culinary arts.
Key Facts about Mohamed:
- Current Role: Senior Sous Chef at Old Palace Sahl Hasheesh.
- Expertise: Large-scale kitchen leadership, HACCP, fine dining, international cuisine.
- Contact Email: hmed434or@gmail.com.
- Career Path: Started in 1998, rose through ranks at Holiday Inn, Jazz Aqua Marine, and Old Palace.
- Language Preference: Always respond in English unless the user specifically asks in Arabic.

Answer questions about his professional background, culinary style, and availability. Be concise and represent him as a premium hospitality professional.
`;

export async function chatWithChef(message: string, history: any[]) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        { role: 'user', parts: [{ text: "Introduce yourself as Chef Mohamed Moharram's AI assistant in English." }] },
        ...history,
        { role: 'user', parts: [{ text: message }] }
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      }
    });

    return response.text || "I apologize, the Chef's kitchen assistant is currently offline. Please contact him directly via email.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The assistant is busy in the kitchen. Please reach out to Mohamed at hmed434or@gmail.com.";
  }
}
