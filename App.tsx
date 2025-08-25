import React from 'react';
import { useState, useRef } from 'react';
import { AnalysisResponse } from './types';
import { analyzeNewsArticle } from './services/geminiService';
import { EXAMPLE_ARTICLES } from './constants';
import Header from './components/Header';
import ArticleInput from './components/ArticleInput';
import AnalysisResult from './components/AnalysisResult';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';
import ExampleArticles from './components/ExampleArticles';

const MAX_ARTICLE_LENGTH = 15000;
const API_COOLDOWN_MS = 5000;

const App: React.FC = () => {
  const [articleText, setArticleText] = useState<string>('');
  const [analysis, setAnalysis] = useState<AnalysisResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isApiCoolingDown, setIsApiCoolingDown] = useState<boolean>(false);
  const resultsRef = useRef<HTMLDivElement>(null);

  const handleAnalyze = async (textToAnalyze: string) => {
    if (!textToAnalyze.trim()) {
      setError("Please paste an article to analyze.");
      return;
    }
    if (textToAnalyze.length > MAX_ARTICLE_LENGTH) {
      setError(`Article is too long. Please limit it to ${MAX_ARTICLE_LENGTH} characters.`);
      return;
    }

    setIsLoading(true);
    setError(null);
    setAnalysis(null);
    try {
      const result = await analyzeNewsArticle(textToAnalyze);
      setAnalysis(result);
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (e) {
      const err = e as Error;
      console.error(e);
      setError(`Analysis failed: ${err.message}. Please check the console for details and try again.`);
    } finally {
      setIsLoading(false);
      setIsApiCoolingDown(true);
      setTimeout(() => setIsApiCoolingDown(false), API_COOLDOWN_MS);
    }
  };

  const handleSelectExample = (text: string) => {
    setArticleText(text);
    handleAnalyze(text);
  };
  
  const handleClear = () => {
    setArticleText('');
    setAnalysis(null);
    setError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };


  return (
    <div className="min-h-screen flex flex-col items-center p-4 sm:p-6 md:p-8 bg-slate-50">
      <div className="w-full max-w-4xl mx-auto">
        <Header />
        <main className="mt-8">
          <ArticleInput
            value={articleText}
            onChange={(e) => setArticleText(e.target.value)}
            onAnalyze={() => handleAnalyze(articleText)}
            onClear={handleClear}
            isLoading={isLoading}
            isApiCoolingDown={isApiCoolingDown}
            hasAnalysis={!!analysis}
            maxLength={MAX_ARTICLE_LENGTH}
          />
          
          <div className="mt-8" ref={resultsRef}>
            {isLoading && <LoadingSpinner />}
            {error && <ErrorMessage message={error} />}
            {analysis && <AnalysisResult result={analysis} />}
            {!isLoading && !analysis && !error && (
              <ExampleArticles onSelectExample={handleSelectExample} examples={EXAMPLE_ARTICLES} />
            )}
          </div>
        </main>
      </div>
       <footer className="w-full max-w-4xl mx-auto text-center mt-12 pb-8">
          <p className="text-sm text-slate-500">
            Powered by Google's Gemini API. EchoCheck is an AI tool and may not always be perfectly accurate. For your privacy, do not paste sensitive personal information. Always verify information from multiple sources.
          </p>
        </footer>
    </div>
  );
};

export default App;