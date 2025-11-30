import React, { useEffect, useState, useMemo } from 'react';
import { 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, 
  BarChart, Bar, XAxis, YAxis, Tooltip, Cell 
} from 'recharts';
import { Answer, Dimension, MaturityLevel, MaturityResult, AiRecommendation } from '../types';
import { QUESTIONS } from '../constants';
import { getMaturityAnalysis } from '../services/geminiService';
import { Loader2, Download, RefreshCcw, Share2, AlertTriangle, Lightbulb, TrendingUp, CheckCircle } from 'lucide-react';

interface ResultsDashboardProps {
  answers: Answer[];
  onReset: () => void;
}

const ResultsDashboard: React.FC<ResultsDashboardProps> = ({ answers, onReset }) => {
  const [recommendation, setRecommendation] = useState<AiRecommendation | null>(null);
  const [loading, setLoading] = useState(true);

  // Calculate scores
  const results = useMemo(() => calculateResults(answers), [answers]);
  const chartData = useMemo(() => {
    return Object.entries(results.dimensionScores).map(([key, value]) => ({
      dimension: key.split(' ')[0], // Shorten name for chart
      fullDimension: key,
      value: Number((value as number).toFixed(2)),
      fullMark: 5,
    }));
  }, [results]);

  useEffect(() => {
    const fetchAnalysis = async () => {
      setLoading(true);
      const rec = await getMaturityAnalysis(results.dimensionScores, results.totalScore);
      setRecommendation(rec);
      setLoading(false);
    };
    fetchAnalysis();
  }, [results]);

  const levelColor = getLevelColor(results.level);

  return (
    <div className="max-w-7xl mx-auto w-full px-4 py-8 space-y-8 animate-fade-in">
      
      {/* Header Result */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="bg-gradient-to-r from-slate-900 to-slate-800 p-8 text-white relative overflow-hidden">
          <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <h2 className="text-sm font-medium text-slate-400 uppercase tracking-wider mb-1">Nivel de Madurez Digital</h2>
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">{results.level}</h1>
              <div className="flex items-center gap-2">
                <span className={`text-4xl font-bold ${levelColor.text}`}>{results.totalScore.toFixed(1)}</span>
                <span className="text-slate-400 text-sm self-end mb-2">/ 5.0</span>
              </div>
            </div>
            <div className="flex gap-3">
               <button onClick={onReset} className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm backdrop-blur-sm transition-colors">
                 <RefreshCcw className="w-4 h-4" /> Reiniciar
               </button>
               <button className="flex items-center gap-2 px-4 py-2 bg-sky-600 hover:bg-sky-500 rounded-lg text-sm transition-colors shadow-lg shadow-sky-900/20">
                 <Download className="w-4 h-4" /> Exportar PDF
               </button>
            </div>
          </div>
          {/* Decorative Circle */}
          <div className="absolute -right-20 -top-20 w-64 h-64 bg-sky-500/20 rounded-full blur-3xl pointer-events-none"></div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
          <div className="h-[300px] flex flex-col items-center justify-center">
            <h3 className="text-lg font-semibold text-slate-700 mb-4 self-start">Radar de Dimensiones</h3>
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis dataKey="dimension" tick={{ fill: '#64748b', fontSize: 12 }} />
                <PolarRadiusAxis angle={30} domain={[0, 5]} tick={false} axisLine={false} />
                <Radar
                  name="SEDA Ayacucho"
                  dataKey="value"
                  stroke="#0ea5e9"
                  strokeWidth={3}
                  fill="#0ea5e9"
                  fillOpacity={0.3}
                />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  itemStyle={{ color: '#0f172a', fontWeight: 600 }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          <div className="h-[300px] flex flex-col items-center justify-center">
             <h3 className="text-lg font-semibold text-slate-700 mb-4 self-start">Puntaje por Área</h3>
             <ResponsiveContainer width="100%" height="100%">
               <BarChart data={chartData} layout="vertical" margin={{ left: 40, right: 20 }}>
                  <XAxis type="number" domain={[0, 5]} hide />
                  <YAxis dataKey="dimension" type="category" width={100} tick={{ fill: '#475569', fontSize: 12 }} />
                  <Tooltip 
                    cursor={{fill: '#f1f5f9'}}
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={24}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.value > 3.5 ? '#10b981' : entry.value > 2.5 ? '#f59e0b' : '#ef4444'} />
                    ))}
                  </Bar>
               </BarChart>
             </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* AI Analysis Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Main AI Insights */}
        <div className="md:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
             <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-indigo-50 rounded-lg">
                  <Lightbulb className="w-6 h-6 text-indigo-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-800">Análisis Inteligente Gemini</h3>
             </div>
             
             {loading ? (
               <div className="flex flex-col items-center justify-center py-12 text-slate-400">
                 <Loader2 className="w-8 h-8 animate-spin mb-2 text-sky-500" />
                 <p className="text-sm">Analizando resultados para SEDA Ayacucho...</p>
               </div>
             ) : recommendation ? (
               <div className="space-y-6 animate-fade-in">
                 <div className="prose prose-slate max-w-none">
                   <p className="text-slate-600 leading-relaxed text-lg italic border-l-4 border-indigo-200 pl-4">
                     "{recommendation.summary}"
                   </p>
                 </div>

                 <div>
                   <h4 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
                     <TrendingUp className="w-4 h-4 text-emerald-500" /> Roadmap Estratégico
                   </h4>
                   <ul className="space-y-3">
                      {recommendation.strategicRoadmap.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-slate-600 bg-slate-50 p-3 rounded-lg text-sm">
                          <span className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs">
                            {idx + 1}
                          </span>
                          {item}
                        </li>
                      ))}
                   </ul>
                 </div>
               </div>
             ) : null}
          </div>
        </div>

        {/* Quick Wins & Risks */}
        <div className="space-y-6">
           <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 h-full">
              <h4 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-sky-500" /> Quick Wins
              </h4>
              {loading ? (
                <div className="space-y-3">
                  <div className="h-10 bg-slate-100 rounded animate-pulse"></div>
                  <div className="h-10 bg-slate-100 rounded animate-pulse"></div>
                </div>
              ) : (
                <ul className="space-y-3">
                  {recommendation?.quickWins.map((win, idx) => (
                    <li key={idx} className="text-sm text-slate-600 flex items-start gap-2 border-b border-slate-50 pb-2 last:border-0">
                      <span className="text-sky-500 mt-0.5">•</span> {win}
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-8 pt-6 border-t border-slate-100">
                <h4 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-amber-500" /> Riesgos Potenciales
                </h4>
                 {loading ? (
                  <div className="space-y-3">
                    <div className="h-8 bg-slate-100 rounded animate-pulse"></div>
                  </div>
                ) : (
                  <ul className="space-y-2">
                    {recommendation?.risks.map((risk, idx) => (
                      <li key={idx} className="text-xs text-amber-700 bg-amber-50 p-2 rounded border border-amber-100">
                        {risk}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
           </div>
        </div>

      </div>
    </div>
  );
};

// --- Helpers ---

const calculateResults = (answers: Answer[]): MaturityResult => {
  const dimensionSums: Record<string, { sum: number; count: number }> = {};
  let totalSum = 0;

  // Initialize
  Object.values(Dimension).forEach(d => {
    dimensionSums[d] = { sum: 0, count: 0 };
  });

  // Aggregate
  answers.forEach(a => {
    const q = QUESTIONS.find(q => q.id === a.questionId);
    if (q) {
      dimensionSums[q.dimension].sum += a.value;
      dimensionSums[q.dimension].count += 1;
      totalSum += a.value;
    }
  });

  // Compute Averages
  const dimensionScores = {} as Record<Dimension, number>;
  Object.values(Dimension).forEach(d => {
    const { sum, count } = dimensionSums[d];
    dimensionScores[d as Dimension] = count > 0 ? sum / count : 0;
  });

  const totalAverage = answers.length > 0 ? totalSum / answers.length : 0;

  // Determine Level
  let level = MaturityLevel.INITIAL;
  if (totalAverage >= 4.5) level = MaturityLevel.OPTIMIZED;
  else if (totalAverage >= 3.5) level = MaturityLevel.MANAGED;
  else if (totalAverage >= 2.5) level = MaturityLevel.DEFINED;
  else if (totalAverage >= 1.5) level = MaturityLevel.DEVELOPING;

  return {
    totalScore: totalAverage,
    dimensionScores,
    level
  };
};

const getLevelColor = (level: MaturityLevel) => {
  switch (level) {
    case MaturityLevel.INITIAL: return { text: 'text-red-400', bg: 'bg-red-100' };
    case MaturityLevel.DEVELOPING: return { text: 'text-orange-400', bg: 'bg-orange-100' };
    case MaturityLevel.DEFINED: return { text: 'text-yellow-400', bg: 'bg-yellow-100' };
    case MaturityLevel.MANAGED: return { text: 'text-emerald-400', bg: 'bg-emerald-100' };
    case MaturityLevel.OPTIMIZED: return { text: 'text-sky-400', bg: 'bg-sky-100' };
    default: return { text: 'text-slate-400', bg: 'bg-slate-100' };
  }
};

export default ResultsDashboard;