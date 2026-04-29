import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function analyzeVehicleImage(base64Image?: string, mimeType?: string, imageUrl?: string) {
  try {
    const parts: any[] = [];

    if (base64Image && mimeType) {
      parts.push({
        inlineData: {
          mimeType,
          data: base64Image,
        },
      });
    } else if (imageUrl) {
      parts.push({
        text: `Analise o veículo nesta URL: ${imageUrl}`,
      });
    }

    parts.push({
      text: "Identifique a marca e o modelo deste veículo elétrico. Responda em português de forma concisa, mencionando se é um carro adequado para o Drive.co (um app de locação de EVs para motoristas de aplicativo).",
    });

    const response = await ai.models.generateContent({
      model: "gemini-1.5-flash", 
      contents: {
        parts
      },
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    throw new Error("Erro ao analisar imagem com IA.");
  }
}
