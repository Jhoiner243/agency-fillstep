import { GoogleGenAI } from "@google/genai";

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

if (!apiKey) {
  console.warn('VITE_GEMINI_API_KEY not found in environment variables');
}

// Inicialización correcta para el nuevo SDK @google/genai
const genAI = new GoogleGenAI({ apiKey: apiKey || "" });

export const generateProjectRoadmap = async (
  userIdea: string, 
  lang: 'en' | 'es' = 'en'
): Promise<string> => {
  try {
    if (!apiKey || apiKey === 'PLACEHOLDER_API_KEY') {
      const errorMsg = lang === 'es' 
        ? 'La clave API de Gemini no está configurada. Por favor, contacta al administrador.'
        : 'Gemini API key is not configured. Please contact the administrator.';
      return errorMsg;
    }

    const languageInstruction = lang === 'es' 
      ? 'Responde completamente en español.' 
      : 'Respond entirely in English.';

    const prompt = `You are the Lead Technical Architect at Fill Step, a premium software and AI automation agency.

A potential client has shared: "${userIdea}"

${languageInstruction}

Create a concise 3-phase roadmap (150 words max):

Phase 1: Discovery & Strategy
[2-3 sentences about understanding and planning]

Phase 2: Development & AI Integration
[2-3 sentences about building with modern tech]

Phase 3: Scale & Optimization
[2-3 sentences about growth and support]

End with a call-to-action to book a consultation with Fill Step.`;

    // CORRECCIÓN 1 y 2: Estructura de contents y nombre del modelo
    const result = await genAI.models.generateContent({ 
      model: "gemini-2.5-flash", // 'gemini-2.5' no existe aún. Usa 1.5 o 2.0-flash-exp
      contents: [
        {
          role: 'user',
          parts: [
            { text: prompt }
          ]
        }
      ],
      config: {
        temperature: 0.7,
        maxOutputTokens: 500,
      }
    });

    // CORRECCIÓN 3: Método correcto para obtener el texto en el nuevo SDK
    const responseText = result.text; 

    if (!responseText || responseText.trim().length === 0) {
      throw new Error('Empty response from AI');
    }

    return responseText.trim();

  } catch (error: any) {
    console.error('Gemini API Error:', error);
    
    // Manejo de errores (el mensaje de error puede variar según el SDK, esto es genérico)
    if (error.message?.includes('API_KEY_INVALID') || error.message?.includes('403')) {
      return lang === 'es' 
        ? 'La clave API de Gemini no es válida.'
        : 'Gemini API key is invalid.';
    }
    
    if (error.message?.includes('quota') || error.message?.includes('429')) {
      return lang === 'es'
        ? 'Límite de uso alcanzado. Contáctanos directamente.'
        : 'Usage limit reached. Contact us directly.';
    }

    return lang === 'es'
      ? 'Error al generar respuesta. Intenta nuevamente o contáctanos: hello@fillstep.com'
      : 'Error generating response. Try again or contact us: hello@fillstep.com';
  }
};