import React from 'react';

interface Example {
  title: string;
  text: string;
  className: string;
}

interface ExampleArticlesProps {
  onSelectExample: (text: string) => void;
  examples: Example[];
}

const ExampleArticles: React.FC<ExampleArticlesProps> = ({ onSelectExample, examples }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-200" style={{ animation: 'fadeIn 0.5s ease-in-out' }}>
      <h3 className="text-lg font-bold text-slate-800 text-center">
        Don't have an article? Try an example:
      </h3>
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
        {examples.map((example) => (
          <button
            key={example.title}
            onClick={() => onSelectExample(example.text)}
            className={`p-4 rounded-lg font-semibold text-white transition-all duration-200 transform hover:scale-105 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 ${example.className}`}
          >
            {example.title}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ExampleArticles;
