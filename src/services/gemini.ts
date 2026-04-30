import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export interface ViralContent {
  idea: string;
  hooks: string[];
  script: string;
  hashtags: string[];
  rawMarkdown: string;
}

export async function generateViralContent(niche: string): Promise<string> {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is not set. Please configure it in the Secrets panel.");
  }

  const prompt = `You are ViralScript AI, an expert content strategist.
Given the niche: "${niche}", generate the following content designed to go viral on platforms like TikTok, Reels, and Shorts.

Structure your response exactly as follows using Markdown:

# 🚀 Viral Video Idea
[One strong, catchy video concept]

# 🪝 High Retention Hooks
1. [Hook 1]
2. [Hook 2]
3. [Hook 3]

# 📝 The Script (30-60 sec)
[Engaging, fast-paced script with visual cues]

# #️⃣ Viral Hashtags
[10 relevant, trending hashtags]

Focus on high-energy, curiosity-driven content. Use emojis to make it visual.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });

    if (!response.text) {
      throw new Error("No response from AI");
    }

    return response.text;
  } catch (error) {
    console.error("Error generating viral content:", error);
    throw error;
  }
}
