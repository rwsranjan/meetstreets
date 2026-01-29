import { GoogleGenAI, Type } from "@google/genai";
import { UserProfile } from "./types.ts";

const getAIClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.warn("API_KEY is missing. AI features may be limited.");
  }
  return new GoogleGenAI({ apiKey: apiKey || '' });
};

export const getMatchSuggestions = async (userProfile: UserProfile, candidates: UserProfile[]) => {
  const ai = getAIClient();
  const prompt = `Rank these candidate profiles 1-10 for a meetup with the user:
  User: ${JSON.stringify(userProfile)}
  Candidates: ${JSON.stringify(candidates)}
  Return as JSON with rankings array.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            rankings: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  score: { type: Type.NUMBER },
                  reason: { type: Type.STRING }
                },
                required: ['id', 'score', 'reason']
              }
            }
          }
        }
      }
    });
    return JSON.parse(response.text || '{"rankings": []}');
  } catch (error) {
    console.error("Gemini Suggestion Error:", error);
    return { rankings: [] };
  }
};

export const getSmartChatSuggestions = async (history: string[], otherUserName: string) => {
  const ai = getAIClient();
  const prompt = `Based on chat history: ${history.join('\n')}, suggest 3 friendly replies to ${otherUserName}.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            suggestions: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          }
        }
      }
    });
    return JSON.parse(response.text || '{"suggestions": []}');
  } catch (error) {
    return { suggestions: ["Hello!", "How's your day?", "What brings you here?"] };
  }
};