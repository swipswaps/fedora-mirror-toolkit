import React, { useState, useEffect, useRef } from 'react';

declare global {
  interface Window {
    Prism: any;
  }
}

interface CodeViewerProps {
  code: string;
  language: string;
}

export const CodeViewer: React.FC<CodeViewerProps> = ({ code, language }) => {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied'>('idle');
  const preRef = useRef<HTMLPreElement>(null);

  useEffect(() => {
    // Reset scroll to top when code changes
    if (preRef.current) {
      preRef.current.scrollTop = 0;
    }
    
    if (window.Prism) {
      // Use a short timeout to allow React to render the new code before highlighting
      const timeoutId = setTimeout(() => window.Prism.highlightAll(), 0);
      return () => clearTimeout(timeoutId);
    }
  }, [code, language]);

  const handleCopy = () => {
    navigator.clipboard.writeText(code).then(() => {
      setCopyStatus('copied');
    });
  };

  useEffect(() => {
    if (copyStatus === 'copied') {
      const timer = setTimeout(() => setCopyStatus('idle'), 2000);
      return () => clearTimeout(timer);
    }
  }, [copyStatus]);

  return (
    <div className="relative h-full bg-[#272822] font-mono text-sm group">
      <div className="absolute top-3 right-3 z-10">
        <button
          onClick={handleCopy}
          className="px-3 py-1 bg-slate-600/50 text-slate-300 rounded-md text-xs font-sans hover:bg-slate-500/50 transition-all opacity-0 group-hover:opacity-100 focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
        >
          {copyStatus === 'copied' ? 'Copied!' : 'Copy'}
        </button>
      </div>
      <pre ref={preRef} className="p-6 overflow-auto h-full !bg-[#272822] text-slate-300">
        <code className={`language-${language}`}>{code}</code>
      </pre>
    </div>
  );
};