import React, { useState, useCallback } from 'react';
import { type CodeFile } from './types';
import { fileSystemData } from './constants';
import { FileTree } from './components/FileTree';
import { CodeViewer } from './components/CodeViewer';
import { ExplanationViewer } from './components/ExplanationViewer';
import { Header } from './components/Header';
import { Welcome } from './components/Welcome';

const App: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<CodeFile | null>(() => {
    // Find README.md to be the initial selected file
    const readme = fileSystemData.children.find(
      (node) => node.type === 'file' && node.name === 'README.md'
    );
    return readme && readme.type === 'file' ? readme : null;
  });

  const [activeTab, setActiveTab] = useState<'code' | 'explanation'>('explanation');
  const [isExplanationLoading, setIsExplanationLoading] = useState(false);

  const handleFileSelect = useCallback((file: CodeFile) => {
    // Prevent re-triggering load if the same file is selected
    if (file === selectedFile) return;

    setIsExplanationLoading(true);
    setSelectedFile(file);
    // Default to explanation tab when a new file is selected
    setActiveTab('explanation');

    // Simulate loading delay for a better user experience
    setTimeout(() => {
      setIsExplanationLoading(false);
    }, 400);
  }, [selectedFile]);

  const TabButton: React.FC<{
    tabName: 'code' | 'explanation';
    children: React.ReactNode;
  }> = ({ tabName, children }) => {
    const isActive = activeTab === tabName;
    return (
      <button
        onClick={() => setActiveTab(tabName)}
        className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-sky-500 ${
          isActive
            ? 'bg-slate-800 text-sky-400 border-b-2 border-sky-400'
            : 'bg-transparent text-slate-400 hover:bg-slate-700/50'
        }`}
        aria-current={isActive ? 'page' : undefined}
      >
        {children}
      </button>
    );
  };

  return (
    <div className="flex flex-col h-screen font-sans">
      <Header />
      <div className="flex flex-grow overflow-hidden">
        <aside className="w-64 bg-slate-900/70 backdrop-blur-sm border-r border-slate-800 overflow-y-auto p-4 flex-shrink-0">
          <FileTree
            node={fileSystemData}
            onFileSelect={handleFileSelect}
            selectedFile={selectedFile}
          />
        </aside>
        <main className="flex-1 flex flex-col bg-slate-800/50">
          {selectedFile ? (
            <>
              <div className="flex-shrink-0 border-b border-slate-700 px-4">
                <div className="flex items-center" role="tablist" aria-label="File content">
                  <TabButton tabName="explanation">
                    <span role="img" aria-label="AI Sparkles" className="mr-2">✨</span>
                    AI Explanation
                  </TabButton>
                  <TabButton tabName="code">
                    <span role="img" aria-label="Code" className="mr-2">💻</span>
                    Code
                  </TabButton>
                </div>
              </div>
              <div className="flex-1 relative">
                {activeTab === 'code' && (
                  <div className="absolute inset-0">
                    <CodeViewer
                      code={selectedFile.content}
                      language={selectedFile.language}
                    />
                  </div>
                )}
                {activeTab === 'explanation' && (
                  <div className="absolute inset-0">
                    <ExplanationViewer
                      file={selectedFile}
                      isLoading={isExplanationLoading}
                    />
                  </div>
                )}
              </div>
            </>
          ) : (
            <Welcome />
          )}
        </main>
      </div>
    </div>
  );
};

export default App;