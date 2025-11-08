import React, { useRef } from 'react';
import {
  SparklesIcon,
  ClearIcon,
  QuestionMarkCircleIcon,
  MagicWandIcon,
  Spinner,
  UploadIcon,
  FolderUploadIcon,
} from './Icons';

interface CodeEditorProps {
  code: string;
  setCode: (code: string) => void;
  onExplain: () => void;
  onClear: () => void;
  onGenerate: () => void;
  onImprove: () => void;
  onFileSelect: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onFolderSelect: (event: React.ChangeEvent<HTMLInputElement>) => void;
  isExplaining: boolean;
  isImproving: boolean;
}

const CodeEditor: React.FC<CodeEditorProps> = ({
  code,
  setCode,
  onExplain,
  onClear,
  onGenerate,
  onImprove,
  onFileSelect,
  onFolderSelect,
  isExplaining,
  isImproving
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const folderInputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="flex-grow flex flex-col bg-gray-800 rounded-lg shadow-inner overflow-hidden border border-gray-700">
      <div className="flex items-center justify-between p-2 bg-gray-800/70 border-b border-gray-700 flex-wrap gap-2">
        <h2 className="text-lg font-semibold px-2 text-gray-400">Script Editor</h2>
        <div className="flex space-x-2 flex-wrap justify-end">
          <button
            onClick={() => fileInputRef.current?.click()}
            title="Upload an HTML or ZIP file"
            className="flex items-center space-x-2 px-3 py-2 text-sm font-medium text-white bg-gray-600 rounded-md hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-gray-500 transition-all duration-200"
          >
            <UploadIcon className="h-5 w-5" />
            <span>Upload File</span>
          </button>
          <button
            onClick={() => folderInputRef.current?.click()}
            title="Upload a project folder"
            className="flex items-center space-x-2 px-3 py-2 text-sm font-medium text-white bg-gray-600 rounded-md hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-gray-500 transition-all duration-200"
          >
            <FolderUploadIcon className="h-5 w-5" />
            <span>Upload Folder</span>
          </button>

          <div className="h-6 w-px bg-gray-600"></div>

           <button
            onClick={onGenerate}
            title="Generate code from a description using AI"
            className="flex items-center space-x-2 px-3 py-2 text-sm font-medium text-white bg-purple-600 rounded-md hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-purple-500 transition-all duration-200"
          >
            <MagicWandIcon className="h-5 w-5" />
            <span>Generate</span>
          </button>
           <button
            onClick={onImprove}
            disabled={isImproving || !code.trim()}
            title="Refactor and improve the current code using AI"
            className="flex items-center space-x-2 px-3 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-indigo-500 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isImproving ? <Spinner /> : <SparklesIcon className="h-5 w-5" />}
            <span>{isImproving ? 'Improving...' : 'Improve'}</span>
          </button>

          <div className="h-6 w-px bg-gray-600"></div>

          <button
            onClick={onExplain}
            disabled={isExplaining || !code.trim()}
            title="Get an AI-powered explanation of the code"
            className="flex items-center space-x-2 px-3 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-blue-500 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isExplaining ? <Spinner /> : <QuestionMarkCircleIcon className="h-5 w-5" />}
            <span>{isExplaining ? 'Explaining...' : 'Explain'}</span>
          </button>
          <button
            onClick={onClear}
            title="Clear the editor and the preview"
            className="flex items-center space-x-2 px-3 py-2 text-sm font-medium text-gray-300 bg-gray-700 rounded-md hover:bg-red-600 hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-red-500 transition-all duration-200"
          >
            <ClearIcon className="h-5 w-5" />
            <span>Clear</span>
          </button>
        </div>
      </div>
       <input
          type="file"
          ref={fileInputRef}
          onChange={onFileSelect}
          accept=".html,.htm,.zip"
          className="hidden"
          aria-hidden="true"
        />
        <input
          type="file"
          ref={folderInputRef}
          onChange={onFolderSelect}
          webkitdirectory=""
          mozdirectory=""
          className="hidden"
          aria-hidden="true"
        />
      <textarea
        value={code}
        onChange={(e) => setCode(e.target.value)}
        className="w-full h-full p-4 bg-gray-900 text-gray-200 font-mono text-sm resize-none focus:outline-none"
        placeholder="Enter your HTML, CSS, and JavaScript here..."
        aria-label="Code Editor"
      />
    </div>
  );
};

export default CodeEditor;