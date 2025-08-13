import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const [noButtonIsFleeing, setNoButtonIsFleeing] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleYesClick = () => {
    navigate('/home');
  };

  const moveButton = () => {
    if (!noButtonIsFleeing) {
      setNoButtonIsFleeing(true);
    }

    if (!containerRef.current) return;

    const container = containerRef.current;
    // w-32 is 128px. py-3 and text make it roughly 52px high.
    const buttonWidth = 128;
    const buttonHeight = 52;

    const maxX = container.clientWidth - buttonWidth;
    const maxY = container.clientHeight - buttonHeight;

    const newX = Math.floor(Math.random() * maxX);
    const newY = Math.floor(Math.random() * maxY);

    setNoPosition({ x: newX, y: newY });
  };

  return (
    <div className="flex flex-col justify-center items-center min-h-screen bg-gradient-to-br from-pink-200 via-purple-200 to-indigo-200 text-center p-4 font-quicksand">
      <div className="bg-white/50 backdrop-blur-md p-8 md:p-12 rounded-3xl shadow-2xl max-w-lg w-full">
        <h1 className="text-3xl md:text-5xl font-bold text-dark-text mb-8 leading-tight">
          Do you love me, Koruuu? 🥺👉👈
        </h1>
        <div 
          ref={containerRef} 
          className="relative flex flex-col sm:flex-row justify-center items-center gap-4 h-32"
        >
          <button
            onClick={handleYesClick}
            className="w-32 bg-pink-500 text-white font-bold py-3 px-6 rounded-full shadow-lg transform transition-all duration-300 hover:scale-110 hover:bg-pink-600 focus:outline-none focus:ring-4 focus:ring-pink-300"
          >
            YES 💖
          </button>
          <button
            onMouseEnter={moveButton}
            onClick={moveButton}
            style={noButtonIsFleeing ? { position: 'absolute', top: `${noPosition.y}px`, left: `${noPosition.x}px` } : {}}
            className="w-32 bg-gray-600 text-white font-bold py-3 px-6 rounded-full shadow-lg transform transition-all duration-300 hover:scale-110 hover:bg-gray-700 focus:outline-none focus:ring-4 focus:ring-gray-400"
          >
            NO 💔
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;