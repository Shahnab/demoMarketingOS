import { GoogleGenAI } from "@google/genai";

// Initialize the Gemini Client
// In a real scenario, this relies on process.env.API_KEY.
// For this demo, if the key is missing, we will degrade gracefully in the UI or use mocks.
const apiKey = process.env.API_KEY || ''; 
let ai: GoogleGenAI | null = null;

if (apiKey) {
  try {
    ai = new GoogleGenAI({ apiKey });
  } catch (error) {
    console.error("Failed to initialize Gemini Client", error);
  }
}

export const GeminiService = {
  /**
   * Generates a strategic response based on the step context.
   * If API is available, it queries the model.
   * If not, it returns a simulated "AI thought process" which can be displayed.
   */
  async generateAnalysis(prompt: string, context: string): Promise<string> {
    if (!ai) {
      // Simulate network delay for realism in demo mode without API key
      await new Promise(resolve => setTimeout(resolve, 1500));
      return `[Demo Mode - API Key not found]\n\nSimulated AI Analysis for: ${prompt}\n\nBased on the uploaded context from The Vault:\n- ${context}\n\nThe system has detected strong alignment with the 'Creator' archetype. Recommendation: Proceed with the proposed strategy.`;
    }

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `You are MarketingOS, a strategic AI partner. 
        Context from Vault: ${context}
        
        Task: ${prompt}
        
        Provide a concise, professional strategic analysis.`,
      });
      return response.text || "No analysis generated.";
    } catch (error) {
      console.error("Gemini API Error:", error);
      return "Error: Unable to connect to MarketingOS Intelligence Network. Please check your connection.";
    }
  },

  /**
   *  Example of a more complex generation using specific persona instructions
   */
  async askMarketingOS(question: string): Promise<string> {
    if (!ai) {
      await new Promise(resolve => setTimeout(resolve, 1000));
      return `I see you're asking about "${question}". Based on the files in the vault, I recommend looking at the Q3 Financial Context report again. It contradicts the budget assumptions in the brief.`;
    }

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: question,
            config: {
                systemInstruction: "You are MarketingOS, an advanced AI strategy operations system. You speak in a precise, helpful, and slightly futuristic tone.",
            }
        });
        return response.text || "Thinking...";
    } catch (error) {
        return "System Offline.";
    }
  }
};