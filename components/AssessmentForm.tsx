import React, { useState } from 'react';
import { QUESTIONS } from '../constants';
import { Answer, Question } from '../types';
import { ChevronRight, ChevronLeft, CheckCircle2 } from 'lucide-react';

interface AssessmentFormProps {
  onComplete: (answers: Answer[]) => void;
}

const AssessmentForm: React.FC<AssessmentFormProps> = ({ onComplete }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isAnimating, setIsAnimating] = useState(false);

  const question = QUESTIONS[currentQuestionIndex];
  const totalQuestions = QUESTIONS.length;
  const progress = ((currentQuestionIndex + 1) / totalQuestions) * 100;

  const handleAnswer = (value: number) => {
    setAnswers(prev => ({ ...prev, [question.id]: value }));
  };

  const handleNext = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentQuestionIndex(prev => prev + 1);
        setIsAnimating(false);
      }, 300);
    } else {
      const answersArray = Object.entries(answers).map(([id, value]) => ({
        questionId: id,
        value,
      }));
      onComplete(answersArray);
    }
  };

  const handlePrev = () => {
    if (currentQuestionIndex > 0) {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentQuestionIndex(prev => prev - 1);
        setIsAnimating(false);
      }, 300);
    }
  };

  const currentAnswer = answers[question.id];
  const isAnswered = currentAnswer !== undefined;

  return (
    <div className="max-w-2xl mx-auto w-full px-4 min-h-[70vh] flex flex-col justify-center">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between text-sm font-medium text-slate-500 mb-2">
          <span>Progreso</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
          <div 
            className="h-full bg-sky-500 transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Card */}
      <div className={`bg-white rounded-2xl shadow-lg border border-slate-100 p-8 transition-opacity duration-300 ${isAnimating ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
        <div className="mb-6">
          <span className="inline-block px-3 py-1 rounded-full bg-sky-50 text-sky-700 text-xs font-bold uppercase tracking-wide mb-3">
            {question.dimension}
          </span>
          <h2 className="text-2xl font-bold text-slate-800 mb-2 leading-tight">
            {question.text}
          </h2>
          {question.description && (
            <p className="text-slate-500 text-sm">{question.description}</p>
          )}
        </div>

        {/* Options */}
        <div className="space-y-3 mb-8">
          {[1, 2, 3, 4, 5].map((val) => (
            <button
              key={val}
              onClick={() => handleAnswer(val)}
              className={`w-full text-left px-5 py-4 rounded-xl border-2 transition-all duration-200 flex items-center justify-between group
                ${currentAnswer === val 
                  ? 'border-sky-500 bg-sky-50 text-sky-900 shadow-sm' 
                  : 'border-slate-100 hover:border-sky-200 hover:bg-slate-50 text-slate-700'
                }`}
            >
              <div className="flex items-center gap-3">
                <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors
                  ${currentAnswer === val ? 'bg-sky-500 text-white' : 'bg-slate-200 text-slate-600 group-hover:bg-slate-300'}`}>
                  {val}
                </span>
                <span className="font-medium">
                  {getLabelForScore(val)}
                </span>
              </div>
              {currentAnswer === val && <CheckCircle2 className="w-5 h-5 text-sky-500" />}
            </button>
          ))}
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
          <button
            onClick={handlePrev}
            disabled={currentQuestionIndex === 0}
            className={`flex items-center gap-2 text-sm font-medium transition-colors
              ${currentQuestionIndex === 0 ? 'text-slate-300 cursor-not-allowed' : 'text-slate-500 hover:text-slate-800'}`}
          >
            <ChevronLeft className="w-4 h-4" />
            Anterior
          </button>

          <button
            onClick={handleNext}
            disabled={!isAnswered}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-full font-semibold text-white transition-all shadow-md
              ${!isAnswered 
                ? 'bg-slate-300 cursor-not-allowed shadow-none' 
                : 'bg-sky-600 hover:bg-sky-700 hover:shadow-lg hover:-translate-y-0.5'}`}
          >
            {currentQuestionIndex === totalQuestions - 1 ? 'Finalizar' : 'Siguiente'}
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

function getLabelForScore(val: number): string {
  switch (val) {
    case 1: return "Nunca / Inexistente";
    case 2: return "Ocasional / Inicial";
    case 3: return "Regular / Definido";
    case 4: return "Frecuente / Gestionado";
    case 5: return "Siempre / Optimizado";
    default: return "";
  }
}

export default AssessmentForm;
