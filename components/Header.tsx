
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="p-4 border-b border-gray-700/50 bg-gray-900/80 backdrop-blur-sm">
      <div className="flex items-center space-x-3">
        <div className="p-2 bg-blue-600 rounded-lg shadow-lg">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
          </svg>
        </div>
        <div>
          <h1 className="text-xl font-bold text-gray-100">Gemini Code Previewer</h1>
          <p className="text-sm text-gray-400">Write, Run, and Understand Web Scripts Instantly</p>
        </div>
      </div>
    </header>
  );
};

export default Header;
