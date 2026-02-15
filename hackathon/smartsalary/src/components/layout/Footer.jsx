import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiTwitter, FiLinkedin, FiMail } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="bg-[#1a1a1a] border-t border-[#404040] py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold gradient-text mb-4">SmartSalary</h3>
            <p className="text-[#999999] mb-6 max-w-md leading-relaxed">
              Empowering young earners to take control of their financial future with AI-powered salary management.
            </p>
            <div className="flex space-x-5">
              {[FiGithub, FiTwitter, FiLinkedin, FiMail].map((Icon, index) => (
                <motion.a
                  key={index}
                  whileHover={{ scale: 1.2, y: -3 }}
                  href="#"
                  className="text-[#999999] hover:text-white transition-colors"
                >
                  <Icon size={22} />
                </motion.a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4 text-lg">Product</h4>
            <ul className="space-y-3">
              {['Features', 'Pricing', 'Dashboard', 'API'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-[#999999] hover:text-white transition-colors text-sm">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4 text-lg">Company</h4>
            <ul className="space-y-3">
              {['About', 'Blog', 'Careers', 'Contact'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-[#999999] hover:text-white transition-colors text-sm">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="mt-16 pt-8 border-t border-[#404040] text-center text-[#999999] text-sm">
          <p>&copy; 2024 SmartSalary. All rights reserved. Made with 🚀 for Hackathon</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;