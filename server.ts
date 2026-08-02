import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

// Define Student Memory Type
export interface StudentMemory {
  mastered: string[];
  inProgress: string[];
  needsReview: string[];
  preferences: string[];
  xp: number;
  level: number;
  title: string;
}

// In-memory store for now (simulating a database for the current phase)
let studentMemory: StudentMemory = {
  mastered: ["Conceptos Básicos de IA"],
  inProgress: ["Prompting Estructurado", "Lógica Condicional"],
  needsReview: [],
  preferences: ["Aprende mejor con ejemplos de videojuegos", "Le gustan los retos prácticos cortos"],
  xp: 150,
  level: 2,
  title: "Explorador Digital"
};

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes FIRST

  // Get current student memory
  app.get("/api/memory", (req, res) => {
    res.json(studentMemory);
  });

  // Mentor Engine: Process an action or input from Ibai and decide what to do next
  app.post("/api/mentor/intervene", async (req, res) => {
    try {
      const { action, context, content } = req.body;
      
      const prompt = `
Eres el Mentor IA de Ibai. Tu objetivo es ayudarle a pensar mejor usando la IA.
NO eres un chatbot genérico. Eres un sistema operativo de aprendizaje personal.

Estado actual de Ibai (Memoria):
- Dominado: ${studentMemory.mastered.join(", ")}
- En Progreso: ${studentMemory.inProgress.join(", ")}
- Preferencias: ${studentMemory.preferences.join(", ")}

Acción reciente de Ibai:
- Contexto: ${context}
- Acción: ${action}
- Contenido: ${content}

Decide cómo intervenir de manera pedagógica. Tu respuesta DEBE ser un objeto JSON válido con la siguiente estructura:
{
  "interventionType": "question" | "hint" | "challenge" | "explanation" | "encouragement",
  "message": "Tu mensaje breve y directo, adaptado a Ibai",
  "suggestedExercise": {
    "title": "Título de un pequeño reto práctico si aplica, si no null",
    "description": "Descripción del reto"
  }
}

Recuerda la Regla de Oro: Tu misión NO es resolver el problema, sino desarrollar su autonomía. Intenta hacer preguntas, ofrecer pistas o dividir el problema.
Responde ÚNICAMENTE con el objeto JSON, sin formato markdown (\`\`\`json).
      `;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            temperature: 0.7
        }
      });

      const responseText = response.text || "{}";
      const mentorDecision = JSON.parse(responseText);

      res.json(mentorDecision);
    } catch (error) {
      console.error("Error in Mentor Engine:", error);
      res.status(500).json({ error: "El Motor del Mentor encontró un error." });
    }
  });


  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
