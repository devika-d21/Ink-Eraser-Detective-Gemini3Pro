import React from 'react';
import { AnalysisResult } from '../types';

interface ResultCardProps {
  result: AnalysisResult;
}

const ResultCard: React.FC<ResultCardProps> = ({ result }) => {
  const isResidueDetected = result.residue_detected;

  return (
    <div 
      className={`rounded-3xl shadow-xl border-2 overflow-hidden animate-fade-in-up transition-colors duration-500
        ${isResidueDetected 
          ? 'bg-red-600 border-red-700 text-white' 
          : 'bg-green-100 border-green-200 text-green-900'
        }`}
    >
      <div className="p-8 md:p-12">
        
        {/* Header */}
        <h2 className="text-3xl font-black uppercase tracking-widest mb-10 text-center opacity-90">
          Detection Complete
        </h2>

        {/* Main Status Indicator */}
        <div className="flex flex-col items-center justify-center mb-10">
          <div className={`p-6 rounded-full mb-6 shadow-sm flex items-center justify-center
            ${isResidueDetected 
              ? 'bg-white text-red-600' 
              : 'bg-green-200 text-green-700'
            }`}
          >
            {isResidueDetected ? (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-12 h-12">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-12 h-12">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            )}
          </div>
          
          <div className="text-3xl font-bold tracking-tight text-center">
            {isResidueDetected ? "RESIDUE DETECTED" : "CLEAN PAPER"}
          </div>
        </div>

        {/* Analysis Reasoning */}
        <div 
          className={`rounded-2xl p-6 border mb-8 backdrop-blur-sm
            ${isResidueDetected 
              ? 'bg-black/20 border-white/10' 
              : 'bg-white/60 border-green-200'
            }`}
        >
          <h3 
            className={`text-xs font-bold uppercase tracking-widest mb-3
              ${isResidueDetected ? 'text-white/70' : 'text-green-800/60'}`}
          >
            Analysis Reasoning
          </h3>
          <p className="text-lg leading-relaxed font-medium">
            {result.reasoning}
          </p>
        </div>

        {/* Raw JSON */}
        <div>
          <h3 
            className={`text-xs font-bold uppercase tracking-widest mb-3
              ${isResidueDetected ? 'text-white/50' : 'text-green-900/40'}`}
          >
            Raw JSON Output
          </h3>
          <div 
            className={`rounded-xl p-4 overflow-x-auto
              ${isResidueDetected 
                ? 'bg-black/20 text-white/90' 
                : 'bg-slate-900 text-slate-300'
              }`}
          >
            <pre className="font-mono text-xs">
              {JSON.stringify(result, null, 2)}
            </pre>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ResultCard;