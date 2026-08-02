import { useState, useEffect } from 'react';
import { Dashboard } from './components/Dashboard';
import { Workspace } from './components/Workspace';
import { StudentMemory } from './types';

export default function App() {
  const [currentView, setCurrentView] = useState<'dashboard' | 'workspace'>('dashboard');
  const [memory, setMemory] = useState<StudentMemory | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch('/api/memory')
      .then(res => res.json())
      .then(data => {
        setMemory(data);
        setIsLoading(false);
      })
      .catch(err => {
        console.error("Failed to load memory", err);
        setIsLoading(false);
      });
  }, []);

  if (isLoading || !memory) {
    return (
      <div className="min-h-screen w-full bg-[#0A0C10] flex items-center justify-center text-blue-400">
        Cargando Motor del Mentor...
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-[#0A0C10] text-white p-4 md:p-6 font-sans">
      {currentView === 'dashboard' ? (
        <Dashboard 
          memory={memory} 
          onStartMission={() => setCurrentView('workspace')} 
        />
      ) : (
        <Workspace 
          memory={memory} 
          onBack={() => setCurrentView('dashboard')} 
        />
      )}
    </div>
  );
}

