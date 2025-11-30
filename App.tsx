import React, { useState } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import AssessmentForm from './components/AssessmentForm';
import ResultsDashboard from './components/ResultsDashboard';
import { Answer } from './types';
import { Droplets } from 'lucide-react';

enum AppState {
  WELCOME,
  ASSESSMENT,
  RESULTS,
}

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.WELCOME);
  const [answers, setAnswers] = useState<Answer[]>([]);

  const startAssessment = () => setAppState(AppState.ASSESSMENT);
  
  const finishAssessment = (collectedAnswers: Answer[]) => {
    setAnswers(collectedAnswers);
    setAppState(AppState.RESULTS);
  };

  const resetApp = () => {
    setAnswers([]);
    setAppState(AppState.WELCOME);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans text-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={resetApp}>
            <div className="bg-sky-600 p-2 rounded-lg">
              <Droplets className="w-5 h-5 text-white" />
            </div>
            <div className="leading-tight">
              <h1 className="font-bold text-slate-800 text-lg tracking-tight">SEDA Ayacucho</h1>
              <p className="text-[10px] uppercase font-bold text-sky-600 tracking-wider">Transformación Digital</p>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-500">
             <span className={`${appState === AppState.WELCOME ? 'text-sky-600' : ''}`}>Inicio</span>
             <span className={`${appState === AppState.ASSESSMENT ? 'text-sky-600' : ''}`}>Evaluación</span>
             <span className={`${appState === AppState.RESULTS ? 'text-sky-600' : ''}`}>Resultados</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex flex-col relative overflow-hidden">
        {/* Background elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-sky-200/20 rounded-full blur-[100px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-200/20 rounded-full blur-[100px]" />
        </div>

        {appState === AppState.WELCOME && (
          <WelcomeScreen onStart={startAssessment} />
        )}
        
        {appState === AppState.ASSESSMENT && (
          <AssessmentForm onComplete={finishAssessment} />
        )}

        {appState === AppState.RESULTS && (
          <ResultsDashboard answers={answers} onReset={resetApp} />
        )}
      </main>

      {/* Footer */}
      <footer className="py-6 border-t border-slate-200 bg-white text-center text-slate-400 text-sm">
        <div className="max-w-7xl mx-auto px-4">
          <p>© {new Date().getFullYear()} SEDA Ayacucho. Todos los derechos reservados.</p>
          <p className="text-xs mt-1 opacity-70">Evaluación interna confidencial.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
