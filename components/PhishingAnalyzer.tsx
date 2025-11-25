import React, { useState } from 'react';
import { analyzePhishing } from '../services/geminiService';

const PhishingAnalyzer: React.FC = () => {
  const [text, setText] = useState('');
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!text.trim()) return;
    setLoading(true);
    setAnalysis(null);
    const result = await analyzePhishing(text);
    setAnalysis(result);
    setLoading(false);
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
      <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
        <i className="fa-solid fa-user-secret text-shield-purple mr-2"></i> Phishing & Scam Detector
      </h3>
      <p className="text-sm text-gray-600 mb-4">
        Paste a suspicious email or message below. Our AI will analyze it for red flags.
      </p>
      
      <textarea
        className="w-full p-3 border border-gray-300 rounded-lg h-32 focus:outline-none focus:ring-2 focus:ring-shield-purple resize-none mb-3"
        placeholder="Paste text here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      
      <button
        onClick={handleAnalyze}
        disabled={loading || !text}
        className="bg-shield-purple hover:bg-purple-800 text-white font-semibold py-2 px-6 rounded-full transition-all disabled:opacity-50 w-full sm:w-auto"
      >
        {loading ? <span className="flex items-center"><i className="fa-solid fa-circle-notch fa-spin mr-2"></i> Analyzing...</span> : 'Analyze Risk'}
      </button>

      {analysis && (
        <div className="mt-6 p-4 bg-gray-50 rounded-lg border-l-4 border-shield-purple animate-fade-in">
          <h4 className="font-bold text-gray-800 mb-2">AI Analysis:</h4>
          <p className="text-sm text-gray-700 whitespace-pre-wrap leading-relaxed">{analysis}</p>
        </div>
      )}
    </div>
  );
};

export default PhishingAnalyzer;