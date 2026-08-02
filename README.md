# Academia IA Ibai - Sistema Operativo de Aprendizaje

Este proyecto es el motor de aprendizaje personalizado diseñado exclusivamente para Ibai.

## Arquitectura

- **Motor del Mentor**: Backend en Express que se comunica con el API de Gemini. Se encarga de procesar el contexto, la memoria del alumno y decidir la intervención pedagógica óptima.
- **Memoria del Alumno**: Almacenamiento en memoria (preparado para migración a base de datos persistente) que guarda el progreso, las habilidades dominadas y las preferencias.
- **Frontend (React + Vite)**: 
  - `Dashboard.tsx`: Panel principal de estado.
  - `Workspace.tsx`: El laboratorio dinámico donde suceden las interacciones con el Mentor.

## Desarrollo
- `npm run dev` para iniciar el entorno full-stack.
