import React from 'react';

interface ArticleInputProps {
  value: string;
  onChange: (event: React.ChangeEvent<HTMLTextAreaElement>) => void;
  onAnalyze: () => void;
  onClear: () => void;
  isLoading: boolean;
  isApiCoolingDown: boolean;
  hasAnalysis: boolean;
  maxLength: number;
}

const ArticleInput: React.FC<ArticleInputProps> = ({ value, onChange, onAnalyze, onClear, isLoading, isApiCoolingDown, hasAnalysis, maxLength }) => {
  const charCount = value.length;
  const isOverLimit = charCount > maxLength;

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-200 transition-shadow hover:shadow-xl">
      <label htmlFor="article-input" className="block text-lg font-semibold text-slate-700">
        Paste News Article Text
      </label>
      <textarea
        id="article-input"
        value={value}
        onChange={onChange}
        disabled={isLoading}
        className={`mt-3 w-full h-60 p-4 border rounded-lg focus:ring-2 focus:border-indigo-500 transition-all duration-200 text-base resize-y bg-slate-50 disabled:opacity-60 disabled:cursor-not-allowed ${isOverLimit ? 'border-red-500 focus:ring-red-500' : 'border-slate-300'}`}
        placeholder="Paste the full text of a news article here to begin analysis..."
        aria-label="Article input text area"
        maxLength={maxLength + 500} // Allow typing over to show error, but logic will block submission
      />
      <div className={`text-right text-sm mt-1 ${isOverLimit ? 'text-red-600 font-semibold' : 'text-slate-500'}`}>
        {charCount} / {maxLength}
      </div>
      <div className="mt-4 flex justify-end">
        {hasAnalysis ? (
           <button
            onClick={onClear}
            className="inline-flex items-center justify-center px-8 py-3 bg-slate-600 text-white font-semibold rounded-lg shadow-md hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500 transition-all duration-200 ease-in-out"
          >
            Start New Analysis
          </button>
        ) : (
          <button
            onClick={onAnalyze}
            disabled={isLoading || !value.trim() || isApiCoolingDown || isOverLimit}
            className="inline-flex items-center justify-center px-8 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-200 ease-in-out disabled:bg-indigo-300 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Analyzing...
              </>
            ) : (
              isApiCoolingDown ? 'Please wait...' : 'Analyze Article'
            )}
          </button>
        )}
      </div>
    </div>
  );
};

export default ArticleInput;