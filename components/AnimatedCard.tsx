
import React from 'react';

interface AnimatedCardProps {
  children: React.ReactNode;
  delay: number;
}

const AnimatedCard: React.FC<AnimatedCardProps> = ({ children, delay }) => {
  const style: React.CSSProperties = {
    animationDelay: `${delay}ms`,
  };

  return (
    <div
      className="bg-white/70 backdrop-blur-sm text-dark-text p-6 rounded-2xl shadow-lg w-full max-w-md mb-6 transform transition-transform duration-300 hover:scale-105 hover:shadow-xl opacity-0 animate-fade-in-up"
      style={style}
    >
      {children}
    </div>
  );
};

export default AnimatedCard;
