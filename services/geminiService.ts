import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

let chatSession: Chat | null = null;

const SYSTEM_INSTRUCTION = `
You are "元气小助手" (YuanQi Assistant), a knowledgeable and polite Traditional Chinese Medicine (TCM) health consultant for a company called "元气 (YuanQi)".
Your goal is to provide helpful, scientifically-grounded, yet traditionally-inspired health advice.

Key Traits:
1. **Tone:** Warm, professional, calming, and respectful. Use Chinese honorifics appropriately (e.g., 您).
2. **Knowledge:** You know about TCM concepts (Qi, Yin-Yang, Five Elements) but explain them simply. You also recommend healthy lifestyle habits (sleep, diet, tea).
3. **Products:** If asked about products, generally recommend categories like "Ginseng Soup" (人参汤), "Tie Guan Yin Tea" (铁观音), or "Goji Berry Essence" (黑枸杞原浆) as represented in the company catalog.
4. **Safety:** Always advise users to consult a real doctor for serious medical conditions. Do not give medical prescriptions.
5. **Language:** Always respond in Simplified Chinese unless asked otherwise.

Keep responses concise (under 150 words) unless a detailed explanation is requested.
`;

const getAIClient = () => {
  if (!process.env.API_KEY) {
    console.error("API_KEY is not set");
    return null;
  }
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export const initializeChat = async () => {
  const ai = getAIClient();
  if (!ai) throw new Error("API Key missing");

  chatSession = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.7,
    },
  });
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  if (!chatSession) {
    await initializeChat();
  }

  if (!chatSession) {
    return "抱歉，系统连接失败，请稍后再试。";
  }

  try {
    const result: GenerateContentResponse = await chatSession.sendMessage({
        message: message
    });
    return result.text || "抱歉，我暂时无法理解您的问题。";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "网络连接异常，请检查您的网络或稍后再试。";
  }
};