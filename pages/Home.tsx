import React from 'react';

interface HomeProps {
  onNavigate: (page: string) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-12 pb-12">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-shield-purple to-purple-900 text-white py-20 px-4 rounded-3xl shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 opacity-20">
            <i className="fa-solid fa-shield-halved text-9xl"></i>
        </div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
            Advocate Safely. <br/> Stay Secure Online.
          </h1>
          <p className="text-lg md:text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
            The She-Shield Digital Hub empowers women and girls with the essential skills to navigate the digital world, protect their privacy, and fight against Gender-Based Violence.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
             <button 
               onClick={() => onNavigate('SCORE')}
               className="bg-safe-teal hover:bg-teal-600 text-white font-bold py-3 px-8 rounded-full transition-all transform hover:scale-105 shadow-lg flex items-center justify-center"
             >
               <i className="fa-solid fa-star mr-2"></i> Check Safety Score
             </button>
             <button 
               onClick={() => onNavigate('SECURITY')}
               className="bg-white text-shield-purple hover:bg-gray-100 font-bold py-3 px-8 rounded-full transition-all shadow-lg"
             >
               Start Learning
             </button>
          </div>
        </div>
      </section>

      {/* Modules Grid */}
      <section className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Core Modules</h2>
        <div className="grid md:grid-cols-3 gap-8">
          
          {/* Module 1 */}
          <div onClick={() => onNavigate('SECURITY')} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all cursor-pointer group border-t-4 border-shield-purple">
            <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <i className="fa-solid fa-lock text-2xl text-shield-purple"></i>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Digital Security & Privacy</h3>
            <p className="text-gray-600 mb-4 text-sm">
              Master password hygiene, audit your social media privacy settings, and learn to spot phishing scams before they bite.
            </p>
            <span className="text-shield-purple font-semibold text-sm flex items-center">
              Explore Module <i className="fa-solid fa-arrow-right ml-2 group-hover:translate-x-1 transition-transform"></i>
            </span>
          </div>

          {/* Module 2 */}
          <div onClick={() => onNavigate('ACTIVISM')} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all cursor-pointer group border-t-4 border-blue-500">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <i className="fa-solid fa-bullhorn text-2xl text-blue-600"></i>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Safe Activism</h3>
            <p className="text-gray-600 mb-4 text-sm">
              Learn how to share your voice without compromising your identity. Metadata removal, anonymity 101, and safe reporting.
            </p>
            <span className="text-blue-600 font-semibold text-sm flex items-center">
              Explore Module <i className="fa-solid fa-arrow-right ml-2 group-hover:translate-x-1 transition-transform"></i>
            </span>
          </div>

          {/* Module 3 */}
          <div onClick={() => onNavigate('RESPONSE')} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all cursor-pointer group border-t-4 border-alert-red">
            <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <i className="fa-solid fa-hand-holding-heart text-2xl text-alert-red"></i>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">GBV Response</h3>
            <p className="text-gray-600 mb-4 text-sm">
              Understand digital GBV terminology. Access the "Digital First Aid Kit" and find local support resources immediately.
            </p>
            <span className="text-alert-red font-semibold text-sm flex items-center">
              Explore Module <i className="fa-solid fa-arrow-right ml-2 group-hover:translate-x-1 transition-transform"></i>
            </span>
          </div>

        </div>
      </section>

      {/* Stats/Info Section */}
      <section className="bg-white py-16">
         <div className="max-w-7xl mx-auto px-4 text-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-12">Why Digital Literacy Matters</h2>
            <div className="grid md:grid-cols-3 gap-8">
               <div className="p-4">
                  <div className="text-4xl font-extrabold text-shield-purple mb-2">73%</div>
                  <p className="text-gray-600">of women have experienced some form of online violence.</p>
               </div>
               <div className="p-4">
                  <div className="text-4xl font-extrabold text-shield-purple mb-2">1 in 3</div>
                  <p className="text-gray-600">women rethink posting content due to fear of harassment.</p>
               </div>
               <div className="p-4">
                  <div className="text-4xl font-extrabold text-shield-purple mb-2">100%</div>
                  <p className="text-gray-600">Empowerment when you know your rights and tools.</p>
               </div>
            </div>
         </div>
      </section>
    </div>
  );
};

export default Home;