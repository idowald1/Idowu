
import React from 'react';

interface PreviewFrameProps {
  srcDoc: string;
}

const PreviewFrame: React.FC<PreviewFrameProps> = ({ srcDoc }) => {
  return (
    <div className="flex-grow bg-white rounded-lg shadow-lg overflow-hidden border border-gray-700">
      <iframe
        srcDoc={srcDoc}
        title="preview"
        sandbox="allow-scripts allow-modals"
        frameBorder="0"
        width="100%"
        height="100%"
      />
    </div>
  );
};

export default PreviewFrame;
