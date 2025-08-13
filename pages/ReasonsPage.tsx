import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import AnimatedCard from '../components/AnimatedCard';
import { REASONS } from '../constants';

const ReasonsPage: React.FC = () => {
  return (
    <Layout>
      <div className="flex flex-col items-center w-full max-w-2xl text-center">
        <div className="mb-10 animate-fade-in-up">
            <h1 className="text-3xl md:text-5xl font-bold text-dark-text mb-2">
                7 Reasons Why You’re My Favorite Person
            </h1>
            <span className="text-3xl">😭💗</span>
        </div>
        
        <div className="w-full flex flex-col items-center">
            {REASONS.map((reason, index) => (
                <AnimatedCard key={index} delay={index * 200 + 300}>
                    <p className="text-lg md:text-xl font-medium text-center">{reason.text}</p>
                </AnimatedCard>
            ))}
        </div>

        <Link
          to="/final"
          className="mt-8 bg-pink-500 text-white font-bold py-3 px-8 rounded-full shadow-lg transform transition-transform duration-300 hover:scale-110 hover:bg-pink-600 focus:outline-none focus:ring-4 focus:ring-pink-300 opacity-0 animate-fade-in-up"
          style={{ animationDelay: `${REASONS.length * 200 + 500}ms` }}
        >
          One last thing...
        </Link>
      </div>
    </Layout>
  );
};

export default ReasonsPage;