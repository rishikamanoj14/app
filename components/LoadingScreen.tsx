
import React from 'react';

const LoadingScreen: React.FC = () => {
  return (
    <div className="flex flex-col justify-center items-center min-h-screen bg-gradient-to-br from-lavender to-blush-pink text-dark-text font-quicksand">
      <div className="text-center animate-pulse">
        <div className="text-5xl mb-4">🦋</div>
        <h1 className="text-2xl font-bold">
          Loading butterflies in my stomach...
        </h1>
      </div>
    </div>
  );
};

export default LoadingScreen;
