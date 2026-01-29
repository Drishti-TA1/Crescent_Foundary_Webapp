
import { GoogleGenAI } from "@google/genai";

export class LearningAssistant {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });
  }

  async summarizeHandbook(content: string): Promise<string> {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Summarize the following learning handbook content into 3 clear, actionable bullet points for a professional trainee: \n\n${content}`,
        config: {
          temperature: 0.7,
        },
      });
      return response.text || "Summary unavailable.";
    } catch (error) {
      console.error("Gemini Error:", error);
      return "The AI assistant is having a coffee break. Please try again later.";
    }
  }

  async askQuestion(question: string, context: string): Promise<string> {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `You are an expert corporate trainer. Using only the following context, answer the user's question. If the answer isn't in the context, say you don't know based on the provided material.\n\nContext: ${context}\n\nQuestion: ${question}`,
      });
      return response.text || "I'm not sure about that.";
    } catch (error) {
      return "Error connecting to the knowledge base.";
    }
  }
}

export const assistant = new LearningAssistant();
