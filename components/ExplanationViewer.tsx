import React, { useState, useEffect, useRef } from 'react';
import { type CodeFile } from '../types';
import { parseMarkdown } from '../utils/markdownParser';
import { AskAI } from './AskAI';
import { ExplanationSkeleton } from './ExplanationSkeleton';

interface ExplanationViewerProps {
  file: CodeFile;
  isLoading: boolean;
}

const AIBurstIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
        <path d="M10.5 5.5a1.5 1.5 0 0 0-3 0V8.25a.75.75 0 0 1-1.5 0V5.5a3 3 0 0 1 6 0v2.75a.75.75 0 0 1-1.5 0V5.5Z" />
        <path d="M4.162 9.332a.75.75 0 0 1 .588.058 12.01 12.01 0 0 0 10.5 0 .75.75 0 0 1 .646-.993 13.5 13.5 0 0 1-11.792 0A.75.75 0 0 1 4.162 9.332Z" />
        <path fillRule="evenodd" d="M5 11a.75.75 0 0 1 .75.75 5.25 5.25 0 0 0 8.5 3.013.75.75 0 0 1 .986.857A6.75 6.75 0 0 1 3.5 11.75a.75.75 0 0 1 1.5 0Zm10 0a.75.75 0 0 1 .75.75 6.75 6.75 0 0 1-11.486 4.643.75.75 0 0 1 .986-.857 5.25 5.25 0 0 0 8.5-3.013A.75.75 0 0 1 15 11Z" clipRule="evenodd" />
    </svg>
);

export const ExplanationViewer: React.FC<ExplanationViewerProps> = ({ file, isLoading }) => {
  const [isAiPanelOpen, setIsAiPanelOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // When a new file is selected, close the AI panel for a cleaner transition.
  useEffect(() => {
    if (isLoading) {
      setIsAiPanelOpen(false);
    }
    // Reset scroll to top when file changes
    if (containerRef.current) {
        containerRef.current.scrollTop = 0;
    }
  }, [isLoading, file]);
  
  if (isLoading) {
    return (
        <div ref={containerRef} className="h-full overflow-y-auto">
            <ExplanationSkeleton />
        </div>
    );
  }

  return (
    <div ref={containerRef} className="h-full overflow-y-auto p-6 md:p-8 text-slate-300 max-w-none prose-invert">
      <div className="prose prose-sm md:prose-base prose-slate max-w-none prose-headings:font-semibold prose-headings:text-slate-100 prose-strong:text-slate-100">
        {parseMarkdown(file.explanation)}
      </div>

      <div className="mt-8 border-t border-slate-700/50 pt-6">
        <button
          onClick={() => setIsAiPanelOpen(!isAiPanelOpen)}
          aria-expanded={isAiPanelOpen}
          aria-controls="ai-panel"
          className="flex items-center justify-center w-full px-4 py-3 text-sm font-semibold bg-sky-500/10 text-sky-300 rounded-lg hover:bg-sky-500/20 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-sky-500"
        >
          <AIBurstIcon />
          <span className="ml-2">{isAiPanelOpen ? 'Close AI Assistant' : 'Ask AI about this file'}</span>
        </button>
        {isAiPanelOpen && (
          <div id="ai-panel" className="mt-4">
            <AskAI file={file} />
          </div>
        )}
      </div>
    </div>
  );
};