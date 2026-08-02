import { useEffect, useState } from 'react';
import { Flame, FileText, Play, Terminal, Palette } from 'lucide-react';
import { StudentMemory } from '../types';

interface DashboardProps {
  memory: StudentMemory;
  onStartMission: () => void;
}

export function Dashboard({ memory, onStartMission }: DashboardProps) {
  return (
    <>
      {/* Header */}
      <header className="flex justify-between items-center bg-[#161B22] border border-[#30363D] rounded-2xl px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center font-bold text-xl">A</div>
          <h1 className="text-xl font-bold tracking-tight">ACADEMIA IA <span className="text-blue-400">IBAI</span></h1>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex flex-col items-end hidden md:flex">
            <span className="text-[10px] uppercase text-gray-400 font-bold tracking-widest">Nivel {memory.level}</span>
            <span className="text-sm font-semibold">{memory.title}</span>
          </div>
          <div className="hidden md:block h-10 w-[1px] bg-[#30363D]"></div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Flame className="w-5 h-5 text-orange-400 fill-orange-400" />
              <span className="font-bold">3 Días</span>
            </div>
            <div className="bg-blue-500/10 border border-blue-500/30 rounded-full px-4 py-1 flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-400 rounded-full shadow-[0_0_8px_rgba(96,165,250,0.8)]"></div>
              <span className="text-xs font-bold">{memory.xp} XP</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Bento Grid */}
      <main className="grid grid-cols-1 md:grid-cols-12 md:grid-rows-6 gap-4 flex-grow h-auto md:h-[calc(100vh-100px)]">
        
        {/* Memoria del Alumno */}
        <div className="md:col-span-3 md:row-span-4 bg-[#161B22] border border-[#30363D] rounded-3xl p-5 flex flex-col gap-4 overflow-hidden">
          <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Memoria del Alumno</h2>
          <div className="space-y-4 overflow-y-auto pr-2">
            {memory.mastered.map((item, idx) => (
              <div key={idx} className="bg-green-500/5 border border-green-500/20 p-3 rounded-xl">
                <div className="text-[10px] text-green-400 font-bold uppercase mb-1">Dominado</div>
                <div className="text-sm font-medium">{item}</div>
              </div>
            ))}
            {memory.inProgress.map((item, idx) => (
               <div key={idx} className="bg-blue-500/5 border border-blue-500/20 p-3 rounded-xl">
                 <div className="text-[10px] text-blue-400 font-bold uppercase mb-1">En Progreso</div>
                 <div className="text-sm font-medium">{item}</div>
               </div>
            ))}
          </div>
          <div className="mt-auto border-t border-[#30363D] pt-4">
            <div className="flex justify-between text-xs mb-2">
              <span>Criterio Crítico</span>
              <span className="text-blue-400">25%</span>
            </div>
            <div className="w-full bg-gray-800 h-1.5 rounded-full overflow-hidden">
              <div className="bg-blue-500 h-full w-[25%]"></div>
            </div>
          </div>
        </div>

        {/* Misión Activa */}
        <div className="md:col-span-6 md:row-span-4 bg-gradient-to-br from-[#1E293B] to-[#0F172A] border border-blue-500/30 rounded-3xl p-8 relative flex flex-col">
          <div className="absolute top-6 right-8 flex items-center gap-2">
            <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
            <span className="text-[10px] font-bold uppercase tracking-tighter">Misión Activa</span>
          </div>
          <div className="flex-grow flex flex-col justify-center text-center px-4 md:px-10">
            <h3 className="text-3xl md:text-4xl font-black mb-4 leading-tight uppercase">
              El Origen del<br />
              <span className="text-blue-400 md:text-5xl">Oráculo</span>
            </h3>
            <p className="text-gray-300 text-sm mb-8 leading-relaxed italic">
              "¡Hola Ibai! He preparado este espacio solo para ti. Aquí no hay exámenes, solo retos y creación. Vamos a descubrir cómo piensan realmente las IAs. ¿Listo?"
            </p>
            <div className="flex justify-center gap-4">
              <button onClick={onStartMission} className="bg-blue-600 hover:bg-blue-500 transition-colors text-white px-8 py-3 rounded-xl font-bold text-lg shadow-lg shadow-blue-900/20 flex items-center justify-center gap-2 cursor-pointer">
                <Play className="w-5 h-5 fill-current" />
                ENTRAR AL ESPACIO
              </button>
            </div>
          </div>
          <div className="bg-black/30 backdrop-blur-md rounded-2xl p-4 flex items-center gap-4 border border-white/5 mt-4">
            <div className="w-12 h-12 bg-blue-500/20 rounded-full border border-blue-500/30 flex items-center justify-center text-2xl shrink-0">
              🤖
            </div>
            <div className="flex-grow text-xs md:text-sm leading-relaxed text-gray-300">
              <strong className="text-white">Mentor IA:</strong> Seré tu compañero. Te observaré y adaptaré los retos a tu estilo. No estoy aquí para darte respuestas, sino para enseñarte a encontrarlas.
            </div>
          </div>
        </div>

        {/* Laboratorio Abierto */}
        <div className="md:col-span-3 md:row-span-3 bg-[#161B22] border border-[#30363D] rounded-3xl p-5 flex flex-col gap-4">
          <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Laboratorio</h2>
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-2 border border-white/5 bg-white/5 rounded-xl opacity-40 cursor-not-allowed">
              <div className="w-8 h-8 bg-purple-500/20 text-purple-400 rounded-lg flex items-center justify-center">
                <Palette className="w-4 h-4" />
              </div>
              <div className="text-xs font-semibold">Generador Visual <span className="text-[9px] ml-1 bg-black/50 px-1 rounded">(Bloqueado)</span></div>
            </div>
            <div className="flex items-center gap-3 p-2 border border-white/5 bg-white/5 rounded-xl opacity-40 cursor-not-allowed">
              <div className="w-8 h-8 bg-blue-500/20 text-blue-400 rounded-lg flex items-center justify-center">
                <Terminal className="w-4 h-4" />
              </div>
              <div className="text-xs font-semibold">Sandbox Python <span className="text-[9px] ml-1 bg-black/50 px-1 rounded">(Bloqueado)</span></div>
            </div>
          </div>
        </div>

        {/* Recompensa */}
        <div className="md:col-span-3 md:row-span-1 bg-gradient-to-r from-orange-600/20 to-orange-400/20 rounded-2xl p-4 flex items-center justify-between border border-orange-500/30 opacity-70">
          <div className="flex flex-col">
            <span className="text-[10px] font-bold uppercase text-orange-200">Recompensa Diaria</span>
            <span className="text-lg font-black text-orange-400">Artefacto</span>
          </div>
          <div className="text-3xl grayscale">🎁</div>
        </div>

        {/* Modo Estudio */}
        <div className="md:col-span-4 md:row-span-2 bg-[#161B22] border border-[#30363D] rounded-3xl p-5 flex flex-col gap-3">
          <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Modo Estudio</h2>
          <div className="flex-grow border-2 border-dashed border-gray-700 rounded-2xl flex flex-col items-center justify-center text-center p-4 hover:border-blue-500/50 hover:bg-blue-500/5 transition-all cursor-pointer group">
            <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center mb-2 group-hover:bg-blue-500/20 group-hover:text-blue-400 transition-colors">
              <FileText className="w-5 h-5 text-gray-500 group-hover:text-blue-400" />
            </div>
            <span className="text-sm font-bold text-gray-300">Sube tus apuntes</span>
            <span className="text-[10px] text-gray-500 mt-1">La IA creará tu itinerario de estudio a medida</span>
          </div>
        </div>

        {/* Mapa de Aventura */}
        <div className="md:col-span-5 md:row-span-2 bg-[#161B22] border border-[#30363D] rounded-3xl p-5 flex flex-col">
          <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-6">Mapa de Habilidades</h2>
          <div className="flex-grow flex items-center relative px-4">
            <div className="absolute h-[2px] w-[90%] bg-gray-800 top-1/2 left-4 -translate-y-1/2 z-0"></div>
            
            <div className="w-full flex justify-between items-center relative z-10">
              <div className="flex flex-col items-center gap-2">
                <div className="bg-blue-500 w-10 h-10 rounded-full border-4 border-[#161B22] flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.5)] animate-pulse">
                  <span className="text-sm font-bold">1</span>
                </div>
                <span className="text-[10px] font-bold text-blue-400 uppercase">Pensar</span>
              </div>
              
              <div className="flex flex-col items-center gap-2">
                <div className="bg-gray-800 w-8 h-8 rounded-full border-4 border-[#161B22]"></div>
                <span className="text-[10px] font-bold text-gray-600 uppercase">Hablar</span>
              </div>
              
              <div className="flex flex-col items-center gap-2">
                <div className="bg-gray-800 w-8 h-8 rounded-full border-4 border-[#161B22]"></div>
                <span className="text-[10px] font-bold text-gray-600 uppercase">Crear</span>
              </div>
              
              <div className="flex flex-col items-center gap-2">
                <div className="bg-gray-800 w-8 h-8 rounded-full border-4 border-[#161B22]"></div>
                <span className="text-[10px] font-bold text-gray-600 uppercase">Programar</span>
              </div>
            </div>
          </div>
        </div>

        {/* Colección */}
        <div className="md:col-span-3 md:row-span-2 bg-blue-900/10 border border-blue-500/20 rounded-3xl p-6 flex flex-col justify-between overflow-hidden relative">
          <div className="relative z-10">
            <h2 className="text-sm font-bold uppercase opacity-80 mb-1 text-blue-200">Proyectos</h2>
            <p className="text-2xl font-black text-blue-400">0</p>
            <p className="text-[10px] font-medium mt-1 text-blue-300">Completados</p>
          </div>
          <div className="absolute -right-2 -bottom-2 text-7xl opacity-10 grayscale">
            🏆
          </div>
          <button className="relative z-10 mt-auto bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/30 text-blue-300 text-[10px] font-bold py-2 rounded-lg backdrop-blur-sm transition-colors cursor-pointer">
            VER PORTAFOLIO
          </button>
        </div>
      </main>
    </>
  );
}
