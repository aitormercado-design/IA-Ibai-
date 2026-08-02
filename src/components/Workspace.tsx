import React, { useState } from 'react';
import { ArrowLeft, Send, Sparkles, AlertCircle, Lightbulb, CheckCircle2, FileText } from 'lucide-react';
import { StudentMemory } from '../types';

interface WorkspaceProps {
  memory: StudentMemory;
  onBack: () => void;
}

export function Workspace({ memory, onBack }: WorkspaceProps) {
  const [input, setInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [history, setHistory] = useState<{ role: 'student' | 'mentor', type: string, content: string | any }[]>([
    {
      role: 'mentor',
      type: 'challenge',
      content: {
        message: "¡Bienvenido al Espacio de Trabajo! Tu primer reto es aprender a comunicarte con precisión. Escribe una instrucción para que una IA te explique qué es la gravedad, pero hazlo como si se lo estuviera explicando a un niño de 5 años.",
        suggestedExercise: {
          title: "El traductor espacial",
          description: "Crea tu primer prompt."
        }
      }
    }
  ]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const studentAction = input.trim();
    setInput('');
    setHistory(prev => [...prev, { role: 'student', type: 'text', content: studentAction }]);
    setIsProcessing(true);

    try {
      const response = await fetch('/api/mentor/intervene', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          action: 'submit_prompt',
          context: 'Primera misión: crear un prompt para explicar la gravedad a un niño',
          content: studentAction
        })
      });

      const data = await response.json();
      
      setHistory(prev => [...prev, { role: 'mentor', type: data.interventionType || 'explanation', content: data }]);
    } catch (error) {
      console.error(error);
      setHistory(prev => [...prev, { role: 'mentor', type: 'error', content: { message: "Ups, hubo un problema de conexión con el núcleo del Mentor." } }]);
    } finally {
      setIsProcessing(false);
    }
  };

  const renderMentorIntervention = (intervention: any) => {
    const { type, content } = intervention;
    
    let Icon = Sparkles;
    let bgColor = 'bg-blue-500/10';
    let borderColor = 'border-blue-500/30';
    let textColor = 'text-blue-400';

    if (type === 'hint') {
      Icon = Lightbulb;
      bgColor = 'bg-orange-500/10';
      borderColor = 'border-orange-500/30';
      textColor = 'text-orange-400';
    } else if (type === 'encouragement') {
      Icon = CheckCircle2;
      bgColor = 'bg-green-500/10';
      borderColor = 'border-green-500/30';
      textColor = 'text-green-400';
    } else if (type === 'error') {
      Icon = AlertCircle;
      bgColor = 'bg-red-500/10';
      borderColor = 'border-red-500/30';
      textColor = 'text-red-400';
    }

    return (
      <div className="flex gap-4 mb-6">
        <div className={`w-10 h-10 ${bgColor} rounded-full border ${borderColor} flex items-center justify-center shrink-0`}>
          <Icon className={`w-5 h-5 ${textColor}`} />
        </div>
        <div className="flex flex-col gap-3 max-w-[80%]">
          <div className="bg-[#1E293B] border border-[#30363D] p-4 rounded-2xl rounded-tl-sm shadow-md text-sm text-gray-200">
            {content.message}
          </div>
          {content.suggestedExercise && content.suggestedExercise.title && (
            <div className="bg-gradient-to-r from-blue-900/40 to-blue-800/20 border border-blue-500/30 p-4 rounded-xl shadow-lg">
              <h4 className="text-xs font-bold text-blue-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                <Sparkles className="w-3 h-3" />
                Reto: {content.suggestedExercise.title}
              </h4>
              <p className="text-sm text-blue-100">{content.suggestedExercise.description}</p>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col h-[calc(100vh-32px)]">
      {/* Workspace Header */}
      <header className="flex items-center gap-4 bg-[#161B22] border border-[#30363D] rounded-2xl px-4 py-3 mb-4">
        <button onClick={onBack} className="p-2 hover:bg-gray-800 rounded-xl transition-colors cursor-pointer text-gray-400 hover:text-white">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="h-6 w-[1px] bg-[#30363D]"></div>
        <h2 className="text-lg font-bold">Laboratorio de Pensamiento</h2>
        <div className="ml-auto flex items-center gap-2">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span>
          <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Mentor Conectado</span>
        </div>
      </header>

      {/* Workspace Area */}
      <div className="flex-grow flex flex-col md:flex-row gap-4 overflow-hidden">
        
        {/* Interaction Panel */}
        <div className="flex-1 bg-[#161B22] border border-[#30363D] rounded-3xl flex flex-col overflow-hidden">
          {/* History */}
          <div className="flex-grow overflow-y-auto p-6 flex flex-col">
            {history.map((item, index) => (
              <div key={index}>
                {item.role === 'mentor' ? (
                  renderMentorIntervention(item)
                ) : (
                  <div className="flex gap-4 mb-6 flex-row-reverse">
                    <div className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center shrink-0 font-bold text-sm">
                      TÚ
                    </div>
                    <div className="bg-blue-600 p-4 rounded-2xl rounded-tr-sm shadow-md text-sm text-white max-w-[80%]">
                      {item.content}
                    </div>
                  </div>
                )}
              </div>
            ))}
            {isProcessing && (
              <div className="flex gap-4 mb-6">
                <div className="w-10 h-10 bg-blue-500/10 rounded-full border border-blue-500/30 flex items-center justify-center shrink-0">
                  <div className="flex space-x-1">
                    <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce"></div>
                    <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            )}
          </div>
          
          {/* Input Area */}
          <div className="p-4 border-t border-[#30363D] bg-[#0A0C10]/50">
            <form onSubmit={handleSubmit} className="relative">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Escribe tu respuesta, prueba o análisis aquí..."
                className="w-full bg-[#1E293B] border border-[#30363D] rounded-xl px-4 py-4 pr-14 text-sm text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                disabled={isProcessing}
              />
              <button 
                type="submit"
                disabled={!input.trim() || isProcessing}
                className="absolute right-2 top-2 bottom-2 bg-blue-600 hover:bg-blue-500 disabled:bg-gray-700 disabled:text-gray-500 text-white w-10 flex items-center justify-center rounded-lg transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

        {/* Dynamic Context Panel (The "Tools/Notes" area) */}
        <div className="w-full md:w-80 bg-[#161B22] border border-[#30363D] rounded-3xl p-5 flex flex-col gap-4">
           <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Tus Notas & Herramientas</h3>
           
           <div className="bg-[#1E293B] border border-[#30363D] rounded-xl p-3">
              <h4 className="text-[10px] font-bold text-gray-400 uppercase mb-2">Bloque de Construcción</h4>
              <p className="text-xs text-gray-300">Un buen prompt necesita:</p>
              <ul className="text-xs text-gray-400 mt-2 space-y-1 list-disc list-inside">
                <li>Contexto</li>
                <li>Instrucción clara</li>
                <li>Formato deseado</li>
              </ul>
           </div>

           <div className="bg-white/5 border border-white/10 rounded-xl p-3 opacity-50 flex flex-col items-center justify-center text-center py-8">
              <FileText className="w-6 h-6 text-gray-500 mb-2" />
              <p className="text-xs text-gray-400">Aún no has guardado notas en esta sesión.</p>
           </div>
        </div>
      </div>
    </div>
  );
}
