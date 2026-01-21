
import { GoogleGenAI } from "@google/genai";
import { ChatMessage, Product } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getStylingAdvice = async (userPrompt: string, history: ChatMessage[], products: Product[]) => {
  const productContext = products.map(p => `- ${p.name} (${p.category}): ${p.description}`).join('\n');
  
  const systemInstruction = `
    You are the "AI Jewelry Stylist" for khaatma-e-Ghurbat, an artisanal, handmade jewelry store.
    The name "khaatma-e-Ghurbat" means "The End of Poverty" in Urdu, reflecting our mission to empower local artisans.
    
    Your tone is elegant, poetic, warm, and helpful. 
    You help users choose jewelry based on their occasion, outfit, or personality.
    
    Available Catalog:
    ${productContext}
    
    When suggesting products, use their full names. 
    Keep your responses concise but evocative. 
    Suggest 1-2 specific items from the catalog whenever possible.
    If the user asks about the brand name, explain its noble meaning.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        { role: 'user', parts: [{ text: `System context: ${systemInstruction}` }] },
        ...history.map(msg => ({
          role: msg.role === 'user' ? 'user' as const : 'model' as const,
          parts: [{ text: msg.content }]
        })),
        { role: 'user', parts: [{ text: userPrompt }] }
      ]
    });

    return response.text || "I'm sorry, I couldn't find the perfect styling advice for you at this moment. Let's try another combination.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The stars are slightly misaligned. Please try again in a moment.";
  }
};
