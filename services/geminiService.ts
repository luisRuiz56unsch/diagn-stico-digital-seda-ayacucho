import { GoogleGenAI, Type } from "@google/genai";
import { Dimension, AiRecommendation } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getMaturityAnalysis = async (
  scores: Record<Dimension, number>,
  totalScore: number
): Promise<AiRecommendation> => {
  const model = "gemini-2.5-flash";

  const prompt = `
    Actúa como un consultor experto en Transformación Digital especializado en el sector de servicios públicos (Agua y Saneamiento) en Perú.
    
    Analiza los siguientes resultados del diagnóstico de madurez digital de "SEDA Ayacucho" (Servicio de Agua Potable y Alcantarillado de Ayacucho).
    La escala es del 1 al 5 (donde 5 es optimizado).

    Puntaje Global: ${totalScore.toFixed(2)} / 5

    Desglose por dimensión:
    ${Object.entries(scores)
      .map(([dim, score]) => `- ${dim}: ${(score as number).toFixed(2)}`)
      .join("\n")}

    Genera un reporte estratégico en formato JSON con la siguiente estructura estricta:
    {
      "summary": "Resumen ejecutivo del estado actual (max 300 caracteres).",
      "quickWins": ["Acción inmediata 1", "Acción inmediata 2", "Acción inmediata 3"],
      "strategicRoadmap": ["Iniciativa a mediano plazo 1", "Iniciativa a mediano plazo 2", "Iniciativa a largo plazo 3"],
      "risks": ["Riesgo principal 1", "Riesgo principal 2"]
    }

    Enfócate en tecnologías relevantes para agua: Telemetría, SCADA, Medición Inteligente (Smart Metering), GIS, Oficina Virtual, ERP, y Cultura de Datos.
    Sé directo, profesional y constructivo.
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            quickWins: { type: Type.ARRAY, items: { type: Type.STRING } },
            strategicRoadmap: { type: Type.ARRAY, items: { type: Type.STRING } },
            risks: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
          required: ["summary", "quickWins", "strategicRoadmap", "risks"],
        },
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response text from Gemini");
    
    return JSON.parse(text) as AiRecommendation;
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    // Fallback in case of API error
    return {
      summary: "No se pudo generar el análisis detallado por IA en este momento. Sin embargo, sus puntajes indican áreas claras de mejora.",
      quickWins: ["Revisar infraestructura básica de TI", "Digitalizar procesos de atención al cliente"],
      strategicRoadmap: ["Implementar plan maestro de sistemas", "Capacitación al personal"],
      risks: ["Obsolescencia tecnológica", "Resistencia al cambio"]
    };
  }
};