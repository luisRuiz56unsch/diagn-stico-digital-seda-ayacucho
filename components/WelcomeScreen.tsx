import React from 'react';
import { ArrowRight, Activity, Droplets, Database, Users } from 'lucide-react';

interface WelcomeScreenProps {
  onStart: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 text-center space-y-8 animate-fade-in">
      <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 max-w-3xl w-full">
        <div className="w-20 h-20 bg-sky-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <Droplets className="w-10 h-10 text-sky-600" />
        </div>
        
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-800 tracking-tight mb-4">
          Diagnóstico de Madurez Digital
          <span className="block text-sky-600 mt-2 text-3xl md:text-4xl">SEDA Ayacucho</span>
        </h1>
        
        <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-8 leading-relaxed">
          Evalúe el estado actual de la transformación digital en su organización. 
          Identifique brechas, oportunidades y reciba recomendaciones estratégicas impulsadas por Inteligencia Artificial para mejorar la gestión del agua y el saneamiento.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10 text-left">
          <FeatureCard 
            icon={<Activity className="w-6 h-6 text-emerald-500" />}
            title="Estrategia & Operaciones"
            desc="Alineación tecnológica con objetivos operativos."
          />
          <FeatureCard 
            icon={<Database className="w-6 h-6 text-violet-500" />}
            title="Datos & Tecnología"
            desc="Uso de IoT, SCADA y analítica avanzada."
          />
          <FeatureCard 
            icon={<Users className="w-6 h-6 text-amber-500" />}
            title="Cultura & Clientes"
            desc="Capacidades del equipo y experiencia del usuario."
          />
        </div>

        <button
          onClick={onStart}
          className="group inline-flex items-center justify-center gap-3 bg-sky-600 hover:bg-sky-700 text-white font-semibold py-4 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg shadow-sky-200"
        >
          Iniciar Diagnóstico
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
      
      <p className="text-xs text-slate-400">
        Potenciado por Gemini AI &bull; Privacidad y Seguridad Garantizada
      </p>
    </div>
  );
};

const FeatureCard = ({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) => (
  <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 hover:border-sky-200 transition-colors">
    <div className="mb-2">{icon}</div>
    <h3 className="font-bold text-slate-800 mb-1">{title}</h3>
    <p className="text-sm text-slate-500">{desc}</p>
  </div>
);

export default WelcomeScreen;
