import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult } from "../types";

const apiKey = process.env.API_KEY;

if (!apiKey) {
  console.error("API_KEY is not defined in the environment.");
}

const ai = new GoogleGenAI({ apiKey: apiKey || "" });

export const analyzeImage = async (base64Data: string, mimeType: string): Promise<AnalysisResult> => {
  if (!apiKey) {
    throw new Error("API Key is missing. Please check your configuration.");
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: mimeType,
              data: base64Data,
            },
          },
          {
            text: `Analyze this image acting as an AI Quality Control Inspector looking for residue on paper. 
            Look for heat-erasable ink smudges, fiber disturbances, ghosting, or any remaining marks that indicate previous writing.
            Provide a strict JSON response.`,
          },
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            residue_detected: {
              type: Type.BOOLEAN,
              description: "True if any ink residue, ghosting, or paper damage from erasure is detected.",
            },
            reasoning: {
              type: Type.STRING,
              description: "A short, natural language explanation of the findings.",
            },
          },
          required: ["residue_detected", "reasoning"],
        },
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response text from Gemini.");
    }

    return JSON.parse(text) as AnalysisResult;

  } catch (error) {
    console.error("Error analyzing image:", error);
    throw error;
  }
};
