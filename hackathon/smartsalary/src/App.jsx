import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import LandingPage from './pages/LandingPage';
import FeaturesPage from './pages/FeaturesPage';
import AboutPage from './pages/AboutPage';
import AIAdvisorPage from './pages/AIAdvisorPage';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setIsLoading(false), 1500);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h1 className="text-5xl md:text-6xl font-bold gradient-text mb-6">SmartSalary</h1>
          <div className="relative">
            <div className="w-20 h-20 border-4 border-[#404040] border-t-blue-500 rounded-full animate-spin"></div>
            <div className="absolute inset-0 w-20 h-20 border-4 border-transparent border-r-purple-500 rounded-full animate-spin animate-pulse"></div>
          </div>
          <p className="text-[#999999] mt-6 text-lg">AI-Powered Salary Management</p>
        </motion.div>
      </div>
    );
  }

  const renderPage = () => {
    switch(currentPage) {
      case 'features':
        return <FeaturesPage />;
      case 'about':
        return <AboutPage />;
      case 'ai-advisor':
        return <AIAdvisorPage />;
      default:
        return <LandingPage />;
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar setCurrentPage={setCurrentPage} currentPage={currentPage} />
      <AnimatePresence mode="wait">
        <motion.div
          key={currentPage}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          {renderPage()}
        </motion.div>
      </AnimatePresence>
      <Footer />
    </div>
  );
}

export default App;