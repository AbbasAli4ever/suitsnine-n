// components/InstantFundReleaseAssessment.js

import React from 'react';

const AssessmentSection = () => {
  return (
    // Outer container for padding and light background color (matching the image's background)
    <section className="flex items-center justify-center min-h-screen p-4 sm:p-8 bg-gray-50  bg-[url(/Rectangle14.png)] dark:bg-gray-900">
    
      <div 
        className="relative w-full max-w-[990px] p-8 py-40 text-center text-white rounded-xl shadow-2xl"
        style={{ 
          background: 'linear-gradient(135deg, #0a1147 0%, #1a0033 100%)', // Custom dark/blue-purple gradient
        }}
      >
        
        {/* --- Title Section --- */}
        <div className="mb-6">
          <p className="text-2xl italic font-serif opacity-90 mb-1">
            Instant Fund Release
          </p>
          
          {/* Main Title - Larger and Centered */}
          {/* 'text-5xl' for large screens, 'sm:text-6xl' for mobile, 'font-extrabold' for weight.
            The purple underline is simulated by the 'border-b-4' with a margin.
          */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold pb-2 mx-auto border-b-4 border-purple-600 inline-block px-4">
            Assessment
          </h1>
        </div>
        
        {/* --- Subtext/Description --- */}
        <p className="text-base sm:text-lg opacity-80 mb-10 mt-4 px-2">
          Find out how your frozen money can be unlocked under 30 seconds.
        </p>
        
        
        <button
          type="button"
          className="inline-flex items-center justify-center px-8 py-3 text-base font-semibold leading-6 text-gray-900 transition duration-150 ease-in-out bg-amber-500 rounded-full hover:bg-amber-600 focus:outline-none focus:ring-4 focus:ring-amber-500 focus:ring-opacity-50"
        >
          Let Us Help You
          <svg className="ml-2 h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
          </svg>
        </button>
        
      </div>
    </section>
  );
};

export default AssessmentSection;

// Note: Ensure Tailwind CSS is configured in your Next.js project.