import React from 'react';

// A function to parse inline markdown like **bold** and `code`
const parseInline = (text: string): React.ReactNode => {
  // Split by markdown delimiters, keeping the delimiters
  const parts = text.split(/(\*\*.*?\*\*|`.*?`)/g);
  return parts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return <code key={index} className="bg-slate-700 text-sky-300 font-mono rounded px-1.5 py-1 text-xs">{part.slice(1, -1)}</code>;
    }
    return part;
  });
};

export const parseMarkdown = (markdown: string): React.ReactNode => {
  const lines = markdown.split('\n');
  const elements: React.ReactNode[] = [];
  let listItems: string[] = [];

  const renderList = () => {
    if (listItems.length > 0) {
      elements.push(
        <ul key={`ul-${elements.length}`} className="list-disc list-outside pl-5 space-y-1 my-4">
          {listItems.map((item, index) => (
            <li key={index}>{parseInline(item)}</li>
          ))}
        </ul>
      );
      listItems = [];
    }
  };

  lines.forEach((line, index) => {
    if (line.startsWith('### ')) {
      renderList();
      elements.push(<h3 key={index} className="text-xl font-semibold mt-6 mb-3 border-b border-slate-700 pb-2">{parseInline(line.substring(4))}</h3>);
    } else if (line.startsWith('* ') || line.startsWith('- ')) {
      listItems.push(line.substring(2));
    } else if (line.trim() === '') {
      renderList();
      // This represents a paragraph break, handled by wrapping non-list lines in <p>
    } else {
        // If this line is not a list item, but we were in a list, render the list first.
        if(listItems.length > 0) {
            renderList();
        }
        elements.push(<p key={index} className="my-4">{parseInline(line)}</p>);
    }
  });

  renderList(); // Render any remaining list items at the end
  return <>{elements}</>;
};
