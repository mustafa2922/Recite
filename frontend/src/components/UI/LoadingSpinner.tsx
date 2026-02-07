import React from 'react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center">
        {/* Animated spinner */}
        <div className="spinner mx-auto mb-4"></div>
        <p className="text-mushaf-gold dark:text-mushaf-gold-dark text-lg">
          Loading...
        </p>
      </div>
    </div>
  );
};

export default LoadingSpinner;