import React, { useState } from 'react';

const steps = [
  {
    title: "1. Ensure Physical Safety",
    icon: "fa-person-shelter",
    content: "If you are in immediate physical danger, contact local emergency services or go to a safe location (friend's house, public space). Your physical safety is the priority."
  },
  {
    title: "2. Do Not Delete Evidence",
    icon: "fa-camera",
    content: "Resist the urge to delete messages or posts immediately. Take screenshots of everything. Include dates, times, URLs, and profile information of the perpetrator."
  },
  {
    title: "3. Secure Your Accounts",
    icon: "fa-lock",
    content: "Change passwords immediately. Log out of all sessions (check settings -> security -> active sessions). Enable Two-Factor Authentication (2FA)."
  },
  {
    title: "4. Block & Report",
    icon: "fa-ban",
    content: "Use the platform's reporting tools. After gathering evidence, block the user to prevent further harassment."
  },
  {
    title: "5. Seek Support",
    icon: "fa-hand-holding-heart",
    content: "Digital violence is real violence. Reach out to a trusted friend, family member, or a specialized NGO. You do not have to face this alone."
  }
];

const DigitalFirstAid: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number | null>(null);

  return (
    <div className="bg-white rounded-xl shadow-lg border border-red-100 overflow-hidden">
        <div className="bg-red-50 p-6 border-b border-red-100">
            <h3 className="text-2xl font-bold text-gray-800 flex items-center">
                <i className="fa-solid fa-suitcase-medical text-alert-red mr-3"></i> Digital First Aid Kit
            </h3>
            <p className="text-gray-600 mt-2">Immediate steps to take if you are experiencing digital violence or harassment.</p>
        </div>
        
        <div className="p-6">
            <div className="space-y-4">
                {steps.map((step, index) => (
                    <div 
                        key={index} 
                        className={`border rounded-lg transition-all duration-200 ${activeStep === index ? 'border-shield-purple ring-1 ring-shield-purple bg-purple-50' : 'border-gray-200 hover:border-purple-300'}`}
                    >
                        <button 
                            className="w-full text-left p-4 flex items-center justify-between focus:outline-none"
                            onClick={() => setActiveStep(activeStep === index ? null : index)}
                        >
                            <span className="font-semibold text-gray-800 flex items-center">
                                <span className="bg-white w-8 h-8 rounded-full flex items-center justify-center border border-gray-200 mr-3 text-shield-purple shadow-sm">
                                    <i className={`fa-solid ${step.icon}`}></i>
                                </span>
                                {step.title}
                            </span>
                            <i className={`fa-solid fa-chevron-down transition-transform text-gray-400 ${activeStep === index ? 'transform rotate-180' : ''}`}></i>
                        </button>
                        
                        {activeStep === index && (
                            <div className="px-4 pb-4 pl-14 text-gray-600 text-sm leading-relaxed">
                                {step.content}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    </div>
  );
};

export default DigitalFirstAid;