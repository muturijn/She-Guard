import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import PasswordStrength from './components/PasswordStrength';
import PhishingAnalyzer from './components/PhishingAnalyzer';
import DigitalFirstAid from './components/DigitalFirstAid';
import ResourceFinder from './components/ResourceFinder';
import SafetyScoreQuiz from './components/SafetyScoreQuiz';
import { getSafetyAdvice } from './services/geminiService';

function App() {
  const [activePage, setActivePage] = useState('HOME');
  const [dailyTip, setDailyTip] = useState<string>("");

  useEffect(() => {
    // Fetch a quick tip on mount
    const fetchTip = async () => {
        const tip = await getSafetyAdvice("online privacy for women");
        setDailyTip(tip);
    };
    fetchTip();
  }, []);

  const renderContent = () => {
    switch (activePage) {
      case 'HOME':
        return <Home onNavigate={setActivePage} />;
      
      case 'SECURITY':
        return (
          <div className="max-w-4xl mx-auto px-4 py-8 animate-fade-in">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-800">Digital Security & Privacy</h2>
              <p className="text-gray-600 mt-2">Strengthen your digital fortress with these tools.</p>
            </div>
            <div className="grid gap-8">
              <PasswordStrength />
              <PhishingAnalyzer />
            </div>
          </div>
        );

      case 'ACTIVISM':
        return (
          <div className="max-w-4xl mx-auto px-4 py-8 animate-fade-in">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-800">Safe Activism</h2>
              <p className="text-gray-600 mt-2">Tools and knowledge to speak up safely.</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-blue-500 mb-8">
               <h3 className="text-xl font-bold text-gray-800 mb-4">Metadata: The Invisible Footprint</h3>
               <p className="text-gray-700 mb-4">
                 When you take a photo, your phone often records hidden data (metadata) like the GPS location and time. 
                 Sharing raw photos can reveal your exact location to abusers.
               </p>
               <div className="bg-blue-50 p-4 rounded-lg">
                 <h4 className="font-bold text-blue-900 mb-2">How to stay safe:</h4>
                 <ul className="list-disc list-inside text-blue-800 space-y-1 text-sm">
                   <li>Take screenshots of your photos and post the screenshot (this strips metadata).</li>
                   <li>Use signal/messaging apps that strip metadata automatically.</li>
                   <li>Disable location services for your camera app in phone settings.</li>
                 </ul>
               </div>
            </div>

             <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-purple-500 mb-8">
               <h3 className="text-xl font-bold text-gray-800 mb-4">The "What to Share" Checklist</h3>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-green-50 p-4 rounded border border-green-200">
                    <h5 className="font-bold text-green-700 mb-2"><i className="fa-solid fa-check mr-1"></i> Safe to Share</h5>
                    <ul className="text-sm text-green-800">
                      <li>Official campaign hashtags</li>
                      <li>Public event locations (if large)</li>
                      <li>General advocacy statements</li>
                    </ul>
                  </div>
                  <div className="bg-red-50 p-4 rounded border border-red-200">
                    <h5 className="font-bold text-red-700 mb-2"><i className="fa-solid fa-xmark mr-1"></i> Keep Private</h5>
                    <ul className="text-sm text-red-800">
                      <li>Home address / Landmarks near home</li>
                      <li>Real-time location (post after you leave)</li>
                      <li>Family member names/photos</li>
                    </ul>
                  </div>
               </div>
            </div>
          </div>
        );

      case 'RESPONSE':
        return (
          <div className="max-w-4xl mx-auto px-4 py-8 animate-fade-in">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-800">GBV Response</h2>
              <p className="text-gray-600 mt-2">Immediate support and resources for gender-based violence.</p>
            </div>
            <DigitalFirstAid />
            <ResourceFinder />
            
            <div className="mt-8 bg-white p-6 rounded-xl shadow-lg">
               <h3 className="text-xl font-bold text-gray-800 mb-4">Glossary of Terms</h3>
               <div className="space-y-4">
                 <details className="group">
                    <summary className="flex justify-between items-center font-medium cursor-pointer list-none p-4 bg-gray-50 rounded-lg group-open:bg-gray-100">
                       <span>Doxing</span>
                       <span className="transition group-open:rotate-180"><i className="fa-solid fa-chevron-down"></i></span>
                    </summary>
                    <div className="text-gray-600 mt-3 px-4 group-open:animate-fade-in text-sm">
                       Publishing private or identifying information (like address, phone number) about a particular individual on the internet, typically with malicious intent.
                    </div>
                 </details>
                 <details className="group">
                    <summary className="flex justify-between items-center font-medium cursor-pointer list-none p-4 bg-gray-50 rounded-lg group-open:bg-gray-100">
                       <span>Revenge Porn (Image-Based Sexual Abuse)</span>
                       <span className="transition group-open:rotate-180"><i className="fa-solid fa-chevron-down"></i></span>
                    </summary>
                    <div className="text-gray-600 mt-3 px-4 group-open:animate-fade-in text-sm">
                       The distribution of sexually explicit images or video of individuals without their consent. It is a serious violation of privacy and a form of abuse.
                    </div>
                 </details>
                 <details className="group">
                    <summary className="flex justify-between items-center font-medium cursor-pointer list-none p-4 bg-gray-50 rounded-lg group-open:bg-gray-100">
                       <span>Cyberstalking</span>
                       <span className="transition group-open:rotate-180"><i className="fa-solid fa-chevron-down"></i></span>
                    </summary>
                    <div className="text-gray-600 mt-3 px-4 group-open:animate-fade-in text-sm">
                       The use of the Internet or other electronic means to stalk or harass an individual, group, or organization. It may include false accusations, defamation, and threats.
                    </div>
                 </details>
               </div>
            </div>
          </div>
        );

      case 'SCORE':
        return (
            <div className="max-w-4xl mx-auto px-4 py-8 animate-fade-in">
                 <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-gray-800">Digital Safety Score</h2>
                    <p className="text-gray-600 mt-2">Test your knowledge and earn your shield badge.</p>
                 </div>
                 <SafetyScoreQuiz />
            </div>
        )

      default:
        return <Home onNavigate={setActivePage} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-gray-100">
      <Navbar onNavigate={setActivePage} activePage={activePage} />
      
      <main className="flex-grow pt-6">
        {renderContent()}
      </main>

      <footer className="bg-gray-800 text-gray-300 py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
               <h4 className="text-white text-lg font-bold mb-4">She-Shield Digital Hub</h4>
               <p className="text-sm max-w-md">
                 An open-source initiative for the Hackathon. 
                 Dedicated to the safety of women and girls everywhere.
               </p>
            </div>
            <div className="md:text-right">
                <p className="text-sm font-semibold text-gray-400 mb-2">AI Tip of the Day:</p>
                <p className="text-xs italic bg-gray-700 p-3 rounded-lg inline-block max-w-sm">
                    {dailyTip || "Loading safety tip..."}
                </p>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-xs text-gray-500">
            &copy; 2024 She-Shield Project. For educational purposes only. In case of emergency, contact local authorities.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;