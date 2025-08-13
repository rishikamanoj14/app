
import React from 'react';

interface FloatingElementProps {
  type: 'heart';
  count: number;
}

const FloatingElement: React.FC<FloatingElementProps> = ({ type, count }) => {
  const elements = Array.from({ length: count }).map((_, i) => {
    const style: React.CSSProperties = {
      left: `${Math.random() * 100}%`,
      animationDuration: `${10 + Math.random() * 15}s`,
      animationDelay: `${Math.random() * 10}s`,
      transform: `scale(${0.5 + Math.random() * 0.8})`,
    };
    const emoji = '💖';

    return (
      <div
        key={i}
        className="absolute bottom-0 text-2xl animate-float"
        style={style}
      >
        {emoji}
      </div>
    );
  });

  return <div className="absolute top-0 left-0 w-full h-full pointer-events-none">{elements}</div>;
};

export default FloatingElement;
