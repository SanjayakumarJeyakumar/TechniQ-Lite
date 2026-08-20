import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-4">
      <h1 className="text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">
        Welcome to <span className="text-blue-600">TechnIQ Lite</span>
      </h1>
      <p className="text-xl text-gray-600 max-w-2xl mb-10">
        The simplest way for students to share skills, learn from each other, and grow together. Connect with peers at your university today.
      </p>
      <div className="flex space-x-4">
        <Link to="/register" className="bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition">
          Get Started
        </Link>
        <Link to="/login" className="bg-white text-gray-800 border border-gray-300 px-8 py-3 rounded-lg font-medium hover:bg-gray-50 transition">
          Log In
        </Link>
      </div>
    </div>
  );
};

export default Home;
