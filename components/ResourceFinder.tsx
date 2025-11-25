import React, { useState } from 'react';
import { findLocalResources } from '../services/geminiService';
import { GroundingChunk } from '../types';

const ResourceFinder: React.FC = () => {
  const [locationStatus, setLocationStatus] = useState<'idle' | 'locating' | 'found' | 'denied' | 'error'>('idle');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<{ text: string, chunks: GroundingChunk[] } | null>(null);

  const handleFindHelp = () => {
    setLocationStatus('locating');
    if (!navigator.geolocation) {
      setLocationStatus('error');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        setLocationStatus('found');
        setLoading(true);
        const loc = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude
        };
        const data = await findLocalResources(loc, "gender based violence support legal aid women shelters");
        setResults(data);
        setLoading(false);
      },
      () => {
        setLocationStatus('denied');
      }
    );
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border border-safe-teal mt-6">
      <div className="bg-teal-50 p-6 border-b border-teal-100">
        <h3 className="text-xl font-bold text-gray-800 flex items-center">
          <i className="fa-solid fa-map-location-dot text-safe-teal mr-2"></i> Find Local Support
        </h3>
        <p className="text-sm text-gray-600 mt-2">
          Use your location to find nearby NGOs, legal aid, and safe spaces.
        </p>
      </div>

      <div className="p-6">
        {locationStatus === 'idle' && (
          <div className="text-center py-8">
            <button
              onClick={handleFindHelp}
              className="bg-safe-teal hover:bg-teal-600 text-white text-lg font-semibold py-3 px-8 rounded-full shadow-md transition-all transform hover:scale-105"
            >
              <i className="fa-solid fa-location-arrow mr-2"></i> Locate Help Near Me
            </button>
            <p className="text-xs text-gray-500 mt-4">
              Requires location permission. Location data is only used for this search and is not stored.
            </p>
          </div>
        )}

        {locationStatus === 'locating' && (
           <div className="text-center py-8 text-gray-500">
              <i className="fa-solid fa-circle-notch fa-spin text-3xl mb-3 text-safe-teal"></i>
              <p>Acquiring location...</p>
           </div>
        )}

        {locationStatus === 'denied' && (
          <div className="text-center py-8 text-red-500">
            <i className="fa-solid fa-location-slash text-3xl mb-3"></i>
            <p>Location access was denied. Unable to find local resources automatically.</p>
          </div>
        )}

        {loading && locationStatus === 'found' && (
          <div className="text-center py-8 text-gray-500 animate-pulse">
             <i className="fa-solid fa-satellite-dish text-3xl mb-3 text-safe-teal"></i>
             <p>Searching for trusted organizations...</p>
          </div>
        )}

        {!loading && results && (
          <div className="space-y-4">
            <div className="prose text-sm text-gray-700 max-w-none">
              {/* Simple markdown render simulation or text display */}
              <p>{results.text}</p>
            </div>

            {results.chunks.length > 0 && (
              <div className="mt-4">
                <h4 className="font-bold text-gray-800 mb-3 text-sm uppercase tracking-wide">Verified Locations:</h4>
                <div className="grid grid-cols-1 gap-3">
                  {results.chunks.map((chunk, idx) => {
                     // Check if it's a map chunk
                     if (chunk.maps) {
                         return (
                             <div key={idx} className="flex flex-col p-3 bg-gray-50 rounded border border-gray-200 hover:border-safe-teal transition-colors">
                                 <a href={chunk.maps.uri} target="_blank" rel="noreferrer" className="font-semibold text-safe-teal hover:underline flex items-center">
                                     <i className="fa-solid fa-location-dot mr-2"></i> {chunk.maps.title}
                                 </a>
                                 {chunk.maps.placeAnswerSources?.[0]?.reviewSnippets?.[0] && (
                                     <p className="text-xs text-gray-500 mt-1 italic">"{chunk.maps.placeAnswerSources[0].reviewSnippets[0].content}"</p>
                                 )}
                             </div>
                         )
                     }
                     // Check if it's a web chunk (fallback)
                     if (chunk.web) {
                         return (
                             <div key={idx} className="p-3 bg-gray-50 rounded border border-gray-200">
                                 <a href={chunk.web.uri} target="_blank" rel="noreferrer" className="font-semibold text-blue-600 hover:underline flex items-center">
                                     <i className="fa-solid fa-link mr-2"></i> {chunk.web.title}
                                 </a>
                             </div>
                         )
                     }
                     return null;
                  })}
                </div>
              </div>
            )}
            
            <button 
                onClick={() => { setLocationStatus('idle'); setResults(null); }}
                className="mt-6 text-sm text-gray-500 hover:text-gray-800 underline"
            >
                Clear Search
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResourceFinder;