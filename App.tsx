import React, { useState, useCallback, useEffect } from 'react';
import Header from './components/Header';
import CodeEditor from './components/CodeEditor';
import PreviewFrame from './components/PreviewFrame';
import ExplanationDisplay from './components/ExplanationDisplay';
import GenerateCodeModal from './components/GenerateCodeModal';
import { explainCode, generateCode, improveCode } from './services/geminiService';
import JSZip, { JSZipObject } from 'jszip';


const DEFAULT_SCRIPT = `<!DOCTYPE html>
<html lang="en">
<head>
  <title>Interactive Page</title>
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      display: flex;
      justify-content: center;
      align-items: center;
      flex-direction: column;
      height: 100vh;
      background: linear-gradient(45deg, #111827, #1f2937);
      color: #f3f4f6;
      margin: 0;
      box-sizing: border-box;
    }
    .container {
      text-align: center;
      padding: 2.5rem;
      background-color: rgba(31, 41, 55, 0.8);
      border-radius: 12px;
      box-shadow: 0 10px 25px rgba(0,0,0,0.3);
      border: 1px solid rgba(255, 255, 255, 0.1);
    }
    h1 {
      font-size: 2.5rem;
      color: #e5e7eb;
      margin-bottom: 0.5rem;
    }
    p {
      color: #9ca3af;
      margin-bottom: 1.5rem;
    }
    button {
      background-color: #3b82f6;
      color: white;
      border: none;
      padding: 12px 24px;
      border-radius: 8px;
      cursor: pointer;
      font-size: 1rem;
      font-weight: 500;
      transition: background-color 0.3s ease, transform 0.2s ease;
    }
    button:hover {
      background-color: #2563eb;
      transform: translateY(-2px);
    }
    #time-display {
      margin-top: 1.5rem;
      font-size: 1.25rem;
      color: #a5b4fc;
      min-height: 2rem;
    }
  </style>
</head>
<body>
  <div class="container">
    <h1>Hello, World!</h1>
    <p>Click the button below to display the current time.</p>
    <button onclick="showTime()">Show Time</button>
    <p id="time-display"></p>
  </div>
  <script>
    function showTime() {
      const display = document.getElementById('time-display');
      display.textContent = 'Current time is: ' + new Date().toLocaleTimeString();
    }
  </script>
</body>
</html>`;

const App: React.FC = () => {
  const [code, setCode] = useState<string>(DEFAULT_SCRIPT);
  const [previewSrcDoc, setPreviewSrcDoc] = useState<string>(DEFAULT_SCRIPT);
  const [explanation, setExplanation] = useState<string>('');
  const [isExplaining, setIsExplaining] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const [isGenerateModalOpen, setIsGenerateModalOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isImproving, setIsImproving] = useState(false);
  const [modalError, setModalError] = useState<string | null>(null);

  useEffect(() => {
    const handler = setTimeout(() => {
      setPreviewSrcDoc(code);
    }, 500);

    return () => {
      clearTimeout(handler);
    };
  }, [code]);


  const handleClearCode = useCallback(() => {
    setCode('');
    setPreviewSrcDoc('');
    setExplanation('');
    setError('');
  }, []);

  const handleExplainCode = useCallback(async () => {
    if (!code.trim()) {
      setError("Cannot explain empty code.");
      return;
    }
    setIsExplaining(true);
    setError('');
    setExplanation('');
    try {
      const result = await explainCode(code);
      setExplanation(result);
    } catch (err) {
      setError('Failed to get explanation from AI. Please check your API key and try again.');
      console.error(err);
    } finally {
      setIsExplaining(false);
    }
  }, [code]);

  const handleGenerateCode = useCallback(async (description: string) => {
    setIsGenerating(true);
    setModalError(null);
    setError('');
    try {
      const generatedCode = await generateCode(description);
      setCode(generatedCode);
      setExplanation('');
      setIsGenerateModalOpen(false);
    } catch (err) {
      setModalError('Failed to generate code from AI. Please try again.');
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  }, []);

  const handleImproveCode = useCallback(async () => {
    if (!code.trim()) {
        setError("Cannot improve empty code.");
        return;
    }
    setIsImproving(true);
    setError('');
    setExplanation('');
    try {
      const improvedCode = await improveCode(code);
      setCode(improvedCode);
    } catch (err) {
      setError('Failed to improve code. Please try again.');
      console.error(err);
    } finally {
      setIsImproving(false);
    }
  }, [code]);
  
  const processAndSetCode = (newCode: string) => {
    setCode(newCode);
    setPreviewSrcDoc(newCode); // Immediately update preview for uploads
    setExplanation('');
    setError('');
  };

  const handleFileSelect = useCallback(async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setError('');

    if (file.name.endsWith('.zip')) {
      try {
        const zip = await JSZip.loadAsync(file);
        const htmlFile = Object.values(zip.files).find(
          (f: JSZipObject) => !f.dir && (f.name.toLowerCase().endsWith('index.html') || f.name.toLowerCase().endsWith('.html'))
        );

        if (htmlFile) {
          const content = await htmlFile.async('string');
          processAndSetCode(content);
        } else {
          setError('No HTML file found in the zip archive.');
        }
      } catch (err) {
        setError('Failed to read the zip file. It might be corrupted.');
        console.error(err);
      }
    } else if (file.name.endsWith('.html') || file.name.endsWith('.htm')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const content = e.target?.result as string;
        processAndSetCode(content);
      };
      reader.onerror = () => {
        setError('Failed to read the HTML file.');
      };
      reader.readAsText(file);
    } else {
        setError('Unsupported file type. Please upload an HTML or ZIP file.');
    }
    
    // Reset file input value to allow re-uploading the same file
    event.target.value = '';
  }, []);

  const handleFolderSelect = useCallback(async (event: React.ChangeEvent<HTMLInputElement>) => {
      const files = event.target.files;
      if (!files || files.length === 0) return;

      setError('');

      const fileList = Array.from(files);
      const htmlFile = fileList.find(
        (f: File) => f.name.toLowerCase() === 'index.html'
      ) || fileList.find(
        (f: File) => f.name.toLowerCase().endsWith('.html')
      );

      if (htmlFile) {
        const reader = new FileReader();
        reader.onload = (e) => {
          const content = e.target?.result as string;
          processAndSetCode(content);
        };
        reader.onerror = () => {
            setError('Failed to read the HTML file from the folder.');
        };
        reader.readAsText(htmlFile);
      } else {
        setError('No index.html or other HTML file found in the selected folder.');
      }
      // Reset file input value
      event.target.value = '';
  }, []);


  return (
    <>
      <div className="flex flex-col h-screen bg-gray-900 text-gray-100">
        <Header />
        <main className="flex-grow grid grid-cols-1 lg:grid-cols-2 gap-4 p-4 overflow-hidden">
          <div className="flex flex-col gap-4 h-full overflow-hidden">
            <CodeEditor
              code={code}
              setCode={setCode}
              onExplain={handleExplainCode}
              onClear={handleClearCode}
              isExplaining={isExplaining}
              onGenerate={() => { setModalError(null); setIsGenerateModalOpen(true); }}
              onImprove={handleImproveCode}
              isImproving={isImproving}
              onFileSelect={handleFileSelect}
              onFolderSelect={handleFolderSelect}
            />
            {error && <div className="p-3 bg-red-800/50 text-red-300 border border-red-700 rounded-md">{error}</div>}
            <ExplanationDisplay explanation={explanation} isLoading={isExplaining} />
          </div>
          <div className="h-full flex flex-col">
            <h2 className="text-lg font-semibold mb-2 px-2 text-gray-400">Live Preview</h2>
            <PreviewFrame srcDoc={previewSrcDoc} />
          </div>
        </main>
      </div>
       <GenerateCodeModal
        isOpen={isGenerateModalOpen}
        onClose={() => setIsGenerateModalOpen(false)}
        onGenerate={handleGenerateCode}
        isLoading={isGenerating}
        error={modalError}
      />
    </>
  );
};

export default App;