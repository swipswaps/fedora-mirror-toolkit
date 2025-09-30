export interface CodeFile {
  type: 'file';
  name: string;
  language: string;
  content: string;
  explanation: string;
}

export interface Directory {
  type: 'directory';
  name: string;
  children: (CodeFile | Directory)[];
}

export type FileSystemNode = CodeFile | Directory;
