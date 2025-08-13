import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';

const HomePage: React.FC = () => {
  return (
    <Layout>
      <div className="text-center text-dark-text bg-white/60 backdrop-blur-md p-10 rounded-3xl shadow-2xl animate-fade-in-up">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Koruuu! 🫶
        </h1>
        <p className="text-xl md:text-2xl mb-8">
          This site is made just for you ✨
        </p>
        <Link
          to="/reasons"
          className="bg-pink-500 text-white font-bold py-3 px-8 rounded-full shadow-lg transform transition-transform duration-300 hover:scale-110 hover:bg-pink-600 focus:outline-none focus:ring-4 focus:ring-pink-300"
        >
          Click Me!
        </Link>
      </div>
    </Layout>
  );
};

export default HomePage;