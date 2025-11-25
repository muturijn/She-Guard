import React from 'react';

interface NavbarProps {
  onNavigate: (page: string) => void;
  activePage: string;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, activePage }) => {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center cursor-pointer" onClick={() => onNavigate('HOME')}>
            <i className="fa-solid fa-shield-heart text-shield-purple text-3xl mr-2"></i>
            <span className="font-bold text-xl text-gray-800 tracking-tight">She-Shield <span className="text-shield-purple">Hub</span></span>
          </div>
          <div className="hidden md:flex items-center space-x-4">
             <button 
                onClick={() => onNavigate('SECURITY')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${activePage === 'SECURITY' ? 'bg-shield-purple text-white' : 'text-gray-600 hover:text-shield-purple'}`}
             >
                Digital Security
             </button>
             <button 
                onClick={() => onNavigate('ACTIVISM')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${activePage === 'ACTIVISM' ? 'bg-shield-purple text-white' : 'text-gray-600 hover:text-shield-purple'}`}
             >
                Safe Activism
             </button>
             <button 
                onClick={() => onNavigate('RESPONSE')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${activePage === 'RESPONSE' ? 'bg-shield-purple text-white' : 'text-gray-600 hover:text-shield-purple'}`}
             >
                GBV Response
             </button>
             <button 
                onClick={() => onNavigate('SCORE')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${activePage === 'SCORE' ? 'bg-safe-teal text-white' : 'text-gray-600 hover:text-safe-teal'}`}
             >
                Safety Score
             </button>
          </div>
          {/* Mobile menu button placeholder (simplified) */}
          <div className="md:hidden flex items-center">
            <button className="text-gray-600 hover:text-gray-900 focus:outline-none">
              <i className="fa-solid fa-bars text-xl"></i>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;