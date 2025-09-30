import React from 'react';

const GemIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-sky-400">
      <path fillRule="evenodd" d="M10.533 2.273a2.25 2.25 0 0 1 2.934 0l6.163 5.005a2.25 2.25 0 0 1 .772 1.885V18a2.25 2.25 0 0 1-2.25 2.25h-3.375a2.25 2.25 0 0 1-2.25-2.25V13.5h-1.5v4.5a2.25 2.25 0 0 1-2.25 2.25H4.5A2.25 2.25 0 0 1 2.25 18v-8.837a2.25 2.25 0 0 1 .772-1.885l6.163-5.005ZM12 12.75a.75.75 0 0 0-1.085.67L12 18.255l1.085-4.835a.75.75 0 0 0-1.085-.67Z" clipRule="evenodd" />
    </svg>
);

export const Header: React.FC = () => {
  return (
    <header className="flex-shrink-0 bg-slate-900/70 backdrop-blur-sm border-b border-slate-800 p-4 flex items-center shadow-lg">
        <GemIcon />
        <div className="ml-4">
            <h1 className="text-xl font-bold text-slate-100">
            Mirror Toolkit Code Explainer
            </h1>
            <p className="text-sm text-slate-400">
            An AI-powered breakdown of the Fedora Mirror Toolkit.
            </p>
        </div>
    </header>
  );
};
