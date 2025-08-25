
import React from 'react';
import { FactCheckingAnalysis, FactCheckClaim } from '../types';

interface FactCheckAnalysisProps {
  analysis: FactCheckingAnalysis;
}

const getVerdictColor = (verdict: string) => {
    const lowerVerdict = verdict.toLowerCase();
    if (lowerVerdict.includes('factual') || lowerVerdict.includes('accurate')) {
        return 'border-green-500 bg-green-50 text-green-800';
    }
    if (lowerVerdict.includes('inaccurate') || lowerVerdict.includes('false')) {
        return 'border-red-500 bg-red-50 text-red-800';
    }
    if (lowerVerdict.includes('mixed') || lowerVerdict.includes('context') || lowerVerdict.includes('opinion')) {
        return 'border-yellow-500 bg-yellow-50 text-yellow-800';
    }
    return 'border-slate-500 bg-slate-50 text-slate-800';
}

const Claim: React.FC<{ claim: FactCheckClaim }> = ({ claim }) => {
    const accuracyInfo = claim.is_accurate 
        ? { text: 'Accurate', className: 'bg-green-100 text-green-800' }
        : { text: 'Inaccurate / Needs Context', className: 'bg-red-100 text-red-800' };

    return (
        <div className="py-4 first:pt-0 last:pb-0 border-t border-slate-200 first:border-t-0">
            <blockquote className="border-l-4 border-slate-300 pl-4 italic text-slate-600 my-2">
                "{claim.original_claim}"
            </blockquote>
            <div className="mt-3 flex items-center gap-3">
                 <span className={`px-2.5 py-0.5 text-sm font-semibold rounded-full ${accuracyInfo.className}`}>
                    {accuracyInfo.text}
                 </span>
            </div>
            <p className="mt-2 text-slate-700 leading-relaxed">{claim.explanation}</p>
        </div>
    );
};


const FactCheckAnalysis: React.FC<FactCheckAnalysisProps> = ({ analysis }) => {
  return (
    <div>
      <div className={`p-4 rounded-lg border-l-4 ${getVerdictColor(analysis.verdict)}`}>
        <p className="font-bold text-lg">Overall Verdict: {analysis.verdict}</p>
      </div>
      <div className="mt-4">
        {analysis.claims && analysis.claims.length > 0 ? (
            analysis.claims.map((claim, index) => <Claim key={index} claim={claim} />)
        ) : (
            <p className="text-slate-600 mt-4 text-center py-4">No specific claims were identified for fact-checking in this article.</p>
        )}
      </div>
    </div>
  );
};

export default FactCheckAnalysis;
