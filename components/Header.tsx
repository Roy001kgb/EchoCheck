
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-center">
      <div className="inline-flex items-center gap-3 bg-slate-200/60 py-2 px-4 rounded-full">
        <div className="w-3 h-3 bg-indigo-500 rounded-full"></div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 tracking-tight">
          EchoCheck
        </h1>
      </div>
      <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-600">
        Your impartial AI news analyst. Uncover media bias, check facts, and break your echo chamber.
      </p>
    </header>
  );
};

export default Header;
