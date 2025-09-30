import React, { useState } from 'react';
import { type FileSystemNode, type CodeFile, type Directory } from '../types';

interface FileTreeProps {
  node: Directory;
  onFileSelect: (file: CodeFile) => void;
  selectedFile: CodeFile | null;
}

interface NodeItemProps {
  node: FileSystemNode;
  onFileSelect: (file: CodeFile) => void;
  selectedFile: CodeFile | null;
  level: number;
}

const FolderIcon: React.FC<{ isOpen: boolean }> = ({ isOpen }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={`w-5 h-5 mr-2 flex-shrink-0 transition-colors ${isOpen ? 'text-sky-400' : 'text-slate-500'}`}>
        {isOpen ? (
            <path fillRule="evenodd" d="M1.75 4.5a.25.25 0 0 0-.25.25v10.5c0 .138.112.25.25.25h16.5a.25.25 0 0 0 .25-.25V6.25a.25.25 0 0 0-.25-.25h-7.69a.75.75 0 0 1-.53-.22L8.28 4.5H1.75Z" clipRule="evenodd" />
        ) : (
            <path d="M3.75 3A1.75 1.75 0 0 0 2 4.75v10.5c0 .966.784 1.75 1.75 1.75h12.5A1.75 1.75 0 0 0 18 15.25v-8.5A1.75 1.75 0 0 0 16.25 5h-6.53a.75.75 0 0 1-.53-.22L7.72 3.28a.75.75 0 0 0-.53-.22H3.75Z" />
        )}
    </svg>
);

const FileIcon: React.FC<{ language: string }> = ({ language }) => {
  const color = language === 'python' ? 'text-green-400' : language === 'bash' ? 'text-amber-400' : 'text-slate-500';
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={`w-5 h-5 mr-2 flex-shrink-0 ${color}`}>
        <path fillRule="evenodd" d="M4.5 2A1.5 1.5 0 0 0 3 3.5v13A1.5 1.5 0 0 0 4.5 18h11a1.5 1.5 0 0 0 1.5-1.5V7.621a1.5 1.5 0 0 0-.44-1.06l-4.12-4.122A1.5 1.5 0 0 0 11.378 2H4.5Zm2.25 8.5a.75.75 0 0 0 0 1.5h6.5a.75.75 0 0 0 0-1.5h-6.5Zm0 3a.75.75 0 0 0 0 1.5h4.5a.75.75 0 0 0 0-1.5h-4.5Z" clipRule="evenodd" />
    </svg>
  );
};


const NodeItem: React.FC<NodeItemProps> = ({ node, onFileSelect, selectedFile, level }) => {
  const [isOpen, setIsOpen] = useState(true);

  if (node.type === 'directory') {
    return (
      <div>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center w-full text-left py-1.5 px-2 rounded-md hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500"
          style={{ paddingLeft: `${level * 1.25}rem` }}
        >
          <FolderIcon isOpen={isOpen} />
          <span className="truncate text-slate-300 font-medium text-sm">{node.name}</span>
        </button>
        {isOpen && (
          <div>
            {node.children.map((child) => (
              <NodeItem
                key={child.name}
                node={child}
                onFileSelect={onFileSelect}
                selectedFile={selectedFile}
                level={level + 1}
              />
            ))}
          </div>
        )}
      </div>
    );
  }

  const isSelected = selectedFile?.name === node.name && selectedFile?.content === node.content;
  
  return (
    <button
      onClick={() => onFileSelect(node)}
      className={`flex items-center w-full text-left py-1.5 px-2 my-0.5 rounded-md transition-colors ${
        isSelected ? 'bg-sky-500/20 text-sky-300' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
      } focus:outline-none focus:ring-2 focus:ring-sky-500`}
      style={{ paddingLeft: `${level * 1.25}rem` }}
    >
      <FileIcon language={node.language} />
      <span className="truncate text-sm">{node.name}</span>
    </button>
  );
};

export const FileTree: React.FC<FileTreeProps> = ({ node, onFileSelect, selectedFile }) => {
  return (
    <nav className="space-y-1">
      {node.children.map((childNode) => (
        <NodeItem
          key={childNode.name}
          node={childNode}
          onFileSelect={onFileSelect}
          selectedFile={selectedFile}
          level={0}
        />
      ))}
    </nav>
  );
};
