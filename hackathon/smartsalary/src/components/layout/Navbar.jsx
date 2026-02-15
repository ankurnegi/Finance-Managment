import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiMenu, FiX, FiCpu } from 'react-icons/fi';

const Navbar = ({ setCurrentPage, currentPage }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', page: 'home' },
    { name: 'Features', page: 'features' },
    { name: 'AI Advisor', page: 'ai-advisor', icon: FiCpu },
    { name: 'About', page: 'about' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-black/90 backdrop-blur-lg border-b border-[#404040]' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center cursor-pointer"
            onClick={() => setCurrentPage('home')}
          >
            <span className="text-2xl font-bold gradient-text">SmartSalary</span>
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <motion.button
                key={item.page}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setCurrentPage(item.page)}
                className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                  currentPage === item.page
                    ? 'gradient-text'
                    : 'text-[#999999] hover:text-white'
                }`}
              >
                {item.icon && <item.icon className="w-4 h-4" />}
                {item.name}
              </motion.button>
            ))}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setCurrentPage('ai-advisor')}
              className="px-6 py-2.5 gradient-bg rounded-full text-white font-medium hover:shadow-lg hover:shadow-blue-500/30 transition-all flex items-center gap-2"
            >
              <FiCpu className="w-4 h-4" />
              Try AI Advisor
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-white p-2">
              {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden py-6 border-t border-[#404040] bg-black/95 backdrop-blur-lg"
          >
            {navItems.map((item) => (
              <button
                key={item.page}
                onClick={() => {
                  setCurrentPage(item.page);
                  setIsOpen(false);
                }}
                className={`flex items-center gap-2 w-full text-left py-3 px-4 text-base font-medium ${
                  currentPage === item.page
                    ? 'gradient-text'
                    : 'text-[#999999] hover:text-white'
                }`}
              >
                {item.icon && <item.icon className="w-4 h-4" />}
                {item.name}
              </button>
            ))}
            <button 
              onClick={() => {
                setCurrentPage('ai-advisor');
                setIsOpen(false);
              }}
              className="w-full mt-4 mx-4 px-6 py-3 gradient-bg rounded-full text-white font-medium flex items-center justify-center gap-2"
            >
              <FiCpu className="w-4 h-4" />
              Try AI Advisor
            </button>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
};

export default Navbar;