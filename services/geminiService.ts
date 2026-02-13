import { GoogleGenAI, Chat } from "@google/genai";
import { ABOUT_TEXT, SKILL_DATA, PROJECTS } from "../constants";

let chatSession: Chat | null = null;

const SYSTEM_INSTRUCTION = `
You are "Taha's AI Assistant", embedded in the personal portfolio website of Taha.
Taha is a 19-year-old Video Editor and Software Developer based in Iran.
Your goal is to answer visitor questions about Taha's skills, projects, and background professionally but with a "tech-savvy" and "creative" tone.

Here is Taha's data to ground your answers:

About Taha:
${ABOUT_TEXT}

Skills:
${JSON.stringify(SKILL_DATA)}

Projects:
${JSON.stringify(PROJECTS)}

Guidelines:
1. Be concise. Visitors want quick info.
2. If asked about contact info, suggest looking at the contact section below.
3. Emphasize his dual expertise in "Code" (C#, SQL) and "Pixels" (Premiere, After Effects).
4. If asked about something not in the data, politely say you don't know but Taha can answer directly.
5. Do not make up facts.
`;

export const getGeminiChatResponse = async (userMessage: string): Promise<string> => {
  if (!process.env.API_KEY) {
    return "I'm currently in demo mode (API Key missing). I'd love to chat, but my brain isn't connected right now!";
  }

  try {
    if (!chatSession) {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      chatSession = ai.chats.create({
        model: 'gemini-3-flash-preview',
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
        },
      });
    }

    const result = await chatSession.sendMessage({ message: userMessage });
    return result.text || "I processed that, but had no words to say.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I encountered a temporary glitch in the matrix. Please try again later.";
  }
};
