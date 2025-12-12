import React, { useState } from 'react';
import FileUpload from './components/FileUpload';
import ResultCard from './components/ResultCard';
import { analyzeImage } from './services/geminiService';
import { AnalysisResult, FileData } from './types';

const App: React.FC = () => {
  const [fileData, setFileData] = useState<FileData | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = async (data: FileData) => {
    setFileData(data);
    setAnalysisResult(null);
    setError(null);
    setLoading(true);

    try {
      const result = await analyzeImage(data.base64, data.mimeType);
      setAnalysisResult(result);
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred during analysis.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFileData(null);
    setAnalysisResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center p-3 bg-white rounded-xl shadow-sm mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-blue-600">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Residue Detective AI</h1>
          <p className="text-slate-500 max-w-lg mx-auto">
            Upload a photo of your paper document. Our AI Quality Control Inspector (Gemini 3 Pro) will check for hidden ink residues and fiber disturbances.
          </p>
        </div>

        {/* Main Content Area */}
        <div className="space-y-8">
          
          {/* Upload Section */}
          {!fileData ? (
            <FileUpload onFileSelect={handleFileSelect} disabled={loading} />
          ) : (
            <div className="flex flex-col gap-8 animate-fade-in">
              
              {/* Preview and Status */}
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col sm:flex-row items-start sm:items-center gap-6">
                <div className="relative group w-full sm:w-32 h-32 flex-shrink-0 bg-slate-100 rounded-lg overflow-hidden border border-slate-200">
                   <img 
                    src={fileData.previewUrl} 
                    alt="Preview" 
                    className="w-full h-full object-cover"
                   />
                </div>
                
                <div className="flex-grow">
                  <h3 className="font-semibold text-slate-900 mb-1">{fileData.file.name}</h3>
                  <p className="text-sm text-slate-500 mb-4">
                    {(fileData.file.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                  
                  {loading ? (
                     <div className="flex items-center gap-2 text-blue-600">
                        <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <span className="font-medium">Analyzing with Gemini 3 Pro...</span>
                     </div>
                  ) : (
                    <button 
                      onClick={handleReset}
                      className="text-sm font-medium text-slate-500 hover:text-blue-600 underline decoration-slate-300 hover:decoration-blue-600 underline-offset-4 transition-colors"
                    >
                      Analyze another image
                    </button>
                  )}
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg">
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <svg className="h-5 w-5 text-red-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div className="ml-3">
                      <p className="text-sm text-red-700">{error}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Results */}
              {!loading && analysisResult && (
                <ResultCard result={analysisResult} />
              )}
              
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
