import React, { useState } from 'react';

const PasswordStrength: React.FC = () => {
  const [password, setPassword] = useState('');
  
  const calculateStrength = (pwd: string) => {
    let score = 0;
    if (!pwd) return 0;
    if (pwd.length > 8) score += 1;
    if (pwd.length > 12) score += 1;
    if (/[A-Z]/.test(pwd)) score += 1;
    if (/[0-9]/.test(pwd)) score += 1;
    if (/[^A-Za-z0-9]/.test(pwd)) score += 1;
    return score;
  };

  const strength = calculateStrength(password);
  
  const getFeedback = () => {
    switch (strength) {
      case 0: return { label: 'Enter a password', color: 'bg-gray-200', text: 'text-gray-500' };
      case 1: return { label: 'Very Weak', color: 'bg-red-500', text: 'text-red-500' };
      case 2: return { label: 'Weak', color: 'bg-orange-400', text: 'text-orange-400' };
      case 3: return { label: 'Moderate', color: 'bg-yellow-400', text: 'text-yellow-500' };
      case 4: return { label: 'Strong', color: 'bg-green-400', text: 'text-green-500' };
      case 5: return { label: 'Very Strong', color: 'bg-green-600', text: 'text-green-700' };
      default: return { label: '', color: 'bg-gray-200', text: 'text-gray-500' };
    }
  };

  const feedback = getFeedback();

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 mb-6">
      <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
        <i className="fa-solid fa-key text-shield-purple mr-2"></i> Password Hygiene Check
      </h3>
      <p className="text-sm text-gray-600 mb-4">
        Test your password strength locally (your password is never sent to a server).
      </p>
      
      <div className="relative mb-4">
        <input
          type="text"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Type a password..."
          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-shield-purple transition-all"
        />
        <div className={`absolute right-3 top-3.5 font-bold text-sm ${feedback.text}`}>
          {feedback.label}
        </div>
      </div>

      <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden mb-4">
        <div 
          className={`h-full transition-all duration-500 ease-out ${feedback.color}`} 
          style={{ width: `${(strength / 5) * 100}%` }}
        ></div>
      </div>

      <div className="bg-blue-50 p-4 rounded-lg">
        <h4 className="font-semibold text-blue-800 text-sm mb-2">Tips for a Strong Password:</h4>
        <ul className="list-disc list-inside text-xs text-blue-700 space-y-1">
          <li>At least 12 characters long.</li>
          <li>Mix of uppercase, lowercase, numbers, and symbols.</li>
          <li>Avoid personal info (birthdays, names).</li>
          <li>Use a unique password for every account.</li>
        </ul>
      </div>
    </div>
  );
};

export default PasswordStrength;