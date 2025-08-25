
import React from 'react';
import { AnalysisResponse } from '../types';
import BiasMeter from './BiasMeter';
import FactCheckAnalysis from './FactCheckAnalysis';

interface AnalysisResultProps {
  result: AnalysisResponse;
}

const SectionCard: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-200 mb-6">
        <h3 className="text-xl font-bold text-slate-800 tracking-tight border-b border-slate-200 pb-3 mb-4">{title}</h3>
        {children}
    </div>
);


const AnalysisResult: React.FC<AnalysisResultProps> = ({ result }) => {
  const { summary, bias_analysis, fact_checking_analysis, alternative_perspectives } = result;

  return (
    <div className="space-y-8" style={{ animation: 'fadeIn 0.5s ease-in-out' }}>
      <SectionCard title="Summary">
        <p className="text-slate-600 leading-relaxed">{summary}</p>
      </SectionCard>

      <SectionCard title="Fact-Checking Analysis">
        <FactCheckAnalysis analysis={fact_checking_analysis} />
      </SectionCard>

      <SectionCard title="Bias Analysis">
        <BiasMeter score={bias_analysis.score} label={bias_analysis.label} />
        <div className="mt-6">
          <h4 className="font-semibold text-slate-700 mb-2">Reasoning:</h4>
          <ul className="space-y-2 list-disc list-inside text-slate-600">
            {bias_analysis.reasoning.map((reason, index) => (
              <li key={index}>{reason}</li>
            ))}
          </ul>
        </div>
      </SectionCard>

      <SectionCard title={alternative_perspectives.prompt_title}>
        <div className="space-y-3">
          {alternative_perspectives.search_queries.map((query, index) => (
            <a
              key={index}
              href={`https://www.google.com/search?q=${encodeURIComponent(query)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 p-3 bg-slate-100 hover:bg-indigo-100 rounded-lg transition-colors duration-200 group"
            >
              <div className="flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-indigo-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <span className="text-indigo-800 group-hover:text-indigo-900 font-medium">{query}</span>
              </div>
               <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-400 group-hover:text-indigo-600 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          ))}
        </div>
      </SectionCard>
    </div>
  );
};

export default AnalysisResult;
