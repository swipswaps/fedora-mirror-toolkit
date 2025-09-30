import React, { useState } from 'react';
import { GoogleGenAI } from '@google/genai';
import { type CodeFile } from '../types';
import { parseMarkdown } from '../utils/markdownParser';

interface AskAIProps {
  file: CodeFile;
}

const LoadingSpinner: React.FC = () => (
  <div className="flex justify-center items-center p-4">
    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-sky-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
    <span>Thinking...</span>
  </div>
);

export const AskAI: React.FC<AskAIProps> = ({ file }) => {
  const [question, setQuestion] = useState(`Explain the primary purpose of the \`${file.name}\` file and its role within the project.`);
  const [answer, setAnswer] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim() || isLoading) return;

    setIsLoading(true);
    setAnswer(null);
    setError(null);

    try {
      if (!process.env.API_KEY) {
        throw new Error("API_KEY environment variable not set.");
      }
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `You are an expert software engineer and code reviewer.
      Analyze the following code from the file named "${file.name}".
      Do not repeat the code in your answer.
      Focus on explaining the provided code in the context of the user's question.
      Format your answer using markdown.

      FILE CONTENT:
      \`\`\`${file.language}
      ${file.content}
      \`\`\`

      USER QUESTION:
      ${question}
      `;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });
      
      setAnswer(response.text);

    } catch (e: any) {
      const errorMessage = e.message || 'An unknown error occurred.';
      setError(`Failed to get explanation from AI. ${errorMessage}`);
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 space-y-4">
      <form onSubmit={handleAsk}>
        <label htmlFor="ai-question" className="block text-sm font-medium text-slate-300 mb-2">
          Your Question
        </label>
        <textarea
          id="ai-question"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          rows={3}
          className="block w-full bg-slate-900 border border-slate-600 rounded-md shadow-sm p-2 text-sm text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
          placeholder="e.g., How does the exponential backoff work in this script?"
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={isLoading || !question.trim()}
          className="mt-3 w-full inline-flex justify-center items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-sky-600 hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-sky-500 disabled:bg-slate-500 disabled:cursor-not-allowed"
        >
          {isLoading ? 'Getting Answer...' : 'Ask Gemini'}
        </button>
      </form>

      {isLoading && <LoadingSpinner />}
      
      {error && (
         <div className="bg-red-500/10 border border-red-500/30 text-red-300 text-sm rounded-md p-3">
            <p className="font-semibold">Error</p>
            <p>{error}</p>
         </div>
      )}

      {answer && (
        <div className="border-t border-slate-700 pt-4">
            <h4 className="text-sm font-semibold text-slate-300 mb-2">AI Answer:</h4>
            <div className="prose prose-sm prose-slate max-w-none prose-headings:font-semibold prose-headings:text-slate-100 prose-strong:text-slate-100">
              {parseMarkdown(answer)}
            </div>
        </div>
      )}
    </div>
  );
};
