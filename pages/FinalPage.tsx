import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';

const FinalPage: React.FC = () => {
  return (
    <Layout>
      <div className="text-center text-dark-text bg-white/60 backdrop-blur-md p-10 rounded-3xl shadow-2xl animate-fade-in-up max-w-lg">
        <h1 className="text-3xl md:text-4xl font-bold mb-8 leading-relaxed">
          I want us to be the same even when things get hard.
          <br />
          I LOVE YOU MUTHEE! 💖
        </h1>
        <Link
          to="/"
          className="bg-white/80 text-dark-text font-bold py-3 px-8 rounded-full shadow-lg transform transition-transform duration-300 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-white/50"
        >
          Start Over?
        </Link>
      </div>
    </Layout>
  );
};

export default FinalPage;
