
import React from 'react';

interface ExplanationDisplayProps {
  explanation: string;
  isLoading: boolean;
}

const LoadingSkeleton: React.FC = () => (
  <div className="space-y-4 animate-pulse">
    <div className="h-4 bg-gray-600 rounded w-1/4"></div>
    <div className="space-y-2">
      <div className="h-3 bg-gray-700 rounded"></div>
      <div className="h-3 bg-gray-700 rounded w-5/6"></div>
      <div className="h-3 bg-gray-700 rounded w-3/4"></div>
    </div>
    <div className="h-4 bg-gray-600 rounded w-1/3 mt-4"></div>
    <div className="space-y-2">
      <div className="h-3 bg-gray-700 rounded"></div>
      <div className="h-3 bg-gray-700 rounded w-5/6"></div>
    </div>
  </div>
);

const ExplanationDisplay: React.FC<ExplanationDisplayProps> = ({ explanation, isLoading }) => {
  if (isLoading) {
    return (
      <div className="flex-shrink-0 p-4 bg-gray-800 rounded-lg shadow-inner border border-gray-700">
        <h3 className="text-lg font-semibold mb-3 text-gray-400">AI Explanation</h3>
        <LoadingSkeleton />
      </div>
    );
  }

  if (!explanation) {
    return null; // Don't render anything if there's no explanation
  }

  return (
    <div className="flex-shrink-0 p-4 bg-gray-800 rounded-lg shadow-inner border border-gray-700 overflow-y-auto max-h-64">
      <h3 className="text-lg font-semibold mb-2 text-gray-400">AI Explanation</h3>
      <pre className="text-gray-300 text-sm whitespace-pre-wrap font-sans">{explanation}</pre>
    </div>
  );
};

export default ExplanationDisplay;
