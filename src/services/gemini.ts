import { GoogleGenAI } from "@google/genai";

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

if (!apiKey) {
  throw new Error("VITE_GEMINI_API_KEY tidak ditemukan di environment");
}

const ai = new GoogleGenAI({ apiKey });

export const generateContent = async (prompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [{ parts: [{ text: prompt }] }],
    });
    return response.text || "";
  } catch (error) {
    console.error("Gemini error:", error);
    throw error;
  }
};

// --- Compatibility exports for existing App.tsx ---
export interface ThreadParams {
  topic: string;
}

export async function generateThread(params: ThreadParams): Promise<string[]> {
  const prompt = `Buat thread Twitter viral tentang: ${params.topic}. Pisahkan setiap tweet dengan "---".`;
  const text = await generateContent(prompt);
  return text.split("---").map(t => t.trim()).filter(t => t.length > 0);
}

export async function verifyAccessCode(code: string): Promise<boolean> {
  return code.toUpperCase() === 'KAYARAYA99';
}
