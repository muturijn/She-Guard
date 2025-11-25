import React, { useState } from 'react';
import { QuizQuestion } from '../types';

const questions: QuizQuestion[] = [
  {
    id: 1,
    question: "You receive a DM from a 'Human Rights Admin' asking for your password to 'verify' your activist account. You:",
    options: [
      "Give it to them immediately to avoid suspension.",
      "Check their profile, see they have 10 followers, and block them.",
      "Send them a DM back asking for proof."
    ],
    correctIndex: 1,
    explanation: "Admins will NEVER ask for your password. This is a classic phishing attempt."
  },
  {
    id: 2,
    question: "You want to post a photo of a protest. What should you do first?",
    options: [
      "Post it immediately with the location tag.",
      "Blur faces of other activists and remove location metadata.",
      "Tag all your friends who were there."
    ],
    correctIndex: 1,
    explanation: "Protecting the identity of fellow activists is crucial. Removing metadata prevents tracking."
  },
  {
    id: 3,
    question: "What is Two-Factor Authentication (2FA)?",
    options: [
      "Using two different passwords for one account.",
      "A second step (like a code sent to your phone) to verify it's you logging in.",
      "Logging in from two devices at once."
    ],
    correctIndex: 1,
    explanation: "2FA adds a critical layer of security. Even if a hacker has your password, they can't get in."
  },
  {
    id: 4,
    question: "Someone is posting abusive comments on your timeline. You should:",
    options: [
      "Argue back to prove them wrong.",
      "Delete your account immediately.",
      "Screenshot the evidence, report the user, and block them."
    ],
    correctIndex: 2,
    explanation: "Do not engage with trolls. Document the abuse for potential legal action, report, and block."
  }
];

const SafetyScoreQuiz: React.FC = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const handleAnswer = (index: number) => {
    setSelectedOption(index);
    setIsAnswered(true);
    if (index === questions[currentQuestion].correctIndex) {
      setScore(score + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setShowResult(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
    setSelectedOption(null);
    setIsAnswered(false);
  };

  if (showResult) {
    const percentage = (score / questions.length) * 100;
    let badge = "";
    let color = "";

    if (percentage === 100) { badge = "Digital Guardian"; color = "text-green-600"; }
    else if (percentage >= 75) { badge = "Cyber Aware"; color = "text-blue-600"; }
    else { badge = "Safety Learner"; color = "text-orange-600"; }

    return (
      <div className="bg-white p-8 rounded-xl shadow-lg text-center animate-fade-in max-w-2xl mx-auto mt-8">
        <div className="mb-6">
           <i className={`fa-solid fa-trophy text-6xl ${color} mb-4`}></i>
           <h2 className="text-3xl font-bold text-gray-800">Quiz Complete!</h2>
        </div>
        <p className="text-gray-600 mb-2">Your Digital Safety Score:</p>
        <div className="text-4xl font-bold mb-4 text-gray-900">{score} / {questions.length}</div>
        <div className={`text-xl font-bold mb-6 ${color}`}>Rank: {badge}</div>
        
        <p className="text-gray-600 mb-8 max-w-md mx-auto">
          {percentage === 100 
            ? "Excellent work! You are well-prepared to navigate the digital world safely." 
            : "Great start! Review the learning modules to boost your digital defense skills."}
        </p>
        
        <button 
          onClick={resetQuiz}
          className="bg-shield-purple hover:bg-purple-800 text-white font-bold py-3 px-8 rounded-full transition-colors"
        >
          Retake Quiz
        </button>
      </div>
    );
  }

  const q = questions[currentQuestion];

  return (
    <div className="max-w-2xl mx-auto mt-8 bg-white p-6 md:p-8 rounded-xl shadow-lg border-t-4 border-safe-teal">
      <div className="flex justify-between items-center mb-6">
        <span className="text-sm font-bold text-gray-400 uppercase tracking-wide">Question {currentQuestion + 1} of {questions.length}</span>
        <span className="text-sm font-semibold text-safe-teal">Score: {score}</span>
      </div>

      <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-6">{q.question}</h3>

      <div className="space-y-3 mb-6">
        {q.options.map((option, idx) => {
          let btnClass = "w-full text-left p-4 rounded-lg border transition-all ";
          if (isAnswered) {
             if (idx === q.correctIndex) btnClass += "bg-green-100 border-green-500 text-green-800";
             else if (idx === selectedOption) btnClass += "bg-red-100 border-red-500 text-red-800";
             else btnClass += "bg-gray-50 border-gray-200 opacity-50";
          } else {
             btnClass += "bg-white border-gray-200 hover:border-shield-purple hover:bg-purple-50";
          }

          return (
            <button
              key={idx}
              onClick={() => !isAnswered && handleAnswer(idx)}
              className={btnClass}
              disabled={isAnswered}
            >
              {option}
            </button>
          );
        })}
      </div>

      {isAnswered && (
        <div className="animate-fade-in bg-blue-50 p-4 rounded-lg border border-blue-100 mb-6">
          <p className="font-bold text-blue-800 mb-1"><i className="fa-solid fa-circle-info mr-2"></i> Why?</p>
          <p className="text-blue-900 text-sm">{q.explanation}</p>
        </div>
      )}

      {isAnswered && (
        <div className="flex justify-end">
          <button
            onClick={nextQuestion}
            className="bg-shield-purple hover:bg-purple-800 text-white font-bold py-2 px-6 rounded-lg transition-colors flex items-center"
          >
            {currentQuestion < questions.length - 1 ? "Next Question" : "Finish Quiz"} 
            <i className="fa-solid fa-arrow-right ml-2"></i>
          </button>
        </div>
      )}
    </div>
  );
};

export default SafetyScoreQuiz;