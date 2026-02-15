import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight, FiTrendingUp, FiShield, FiAward } from 'react-icons/fi';

const Hero = () => {
  const stats = [
    { icon: FiTrendingUp, label: 'AI-Powered', value: 'Smart Allocation' },
    { icon: FiShield, label: 'Secure', value: 'Bank-Level' },
    { icon: FiAward, label: 'Gamified', value: 'Earn Rewards' },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Gradients */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-purple-600/10 to-green-600/10" />
      
      {/* Animated Circles */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-green-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-block px-4 py-2 bg-[#1a1a1a] rounded-full border border-[#404040] mb-6"
            >
              <span className="text-sm gradient-text">🚀 AI-Powered Finance</span>
            </motion.div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              <span className="gradient-text">Smart Way</span>
              <br />
              to Manage Your Salary
            </h1>
            <p className="text-xl text-[#999999] mb-8 leading-relaxed max-w-lg">
              AI-powered salary management platform that helps young earners automatically divide, track, and grow their money with personalized guidance.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group px-8 py-4 gradient-bg rounded-full text-white font-semibold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-blue-500/30 transition-all"
              >
                Start Your Journey
                <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-[#2d2d2d] rounded-full text-white font-semibold hover:bg-[#404040] transition-all"
              >
                Watch Demo
              </motion.button>
            </div>
            
            <div className="grid grid-cols-3 gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 flex items-center justify-center mx-auto mb-3">
                    <stat.icon className="w-6 h-6 gradient-text" />
                  </div>
                  <div className="text-sm font-semibold text-white">{stat.value}</div>
                  <div className="text-xs text-[#999999] mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="glass-card p-8 transform rotate-3 hover:rotate-0 transition-transform duration-500">
              <div className="flex justify-between items-center mb-6">
                <span className="text-white font-semibold text-lg">Monthly Overview</span>
                <span className="gradient-text text-sm font-medium px-3 py-1 bg-[#2d2d2d] rounded-full">+15.3%</span>
              </div>
              
              {/* Salary Breakdown */}
              <div className="space-y-5 mb-6">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-[#999999]">Expenses</span>
                    <span className="text-white font-semibold">$1,200</span>
                  </div>
                  <div className="h-2.5 bg-[#2d2d2d] rounded-full overflow-hidden">
                    <div className="w-2/3 h-full bg-blue-500 rounded-full" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-[#999999]">Savings</span>
                    <span className="text-white font-semibold">$800</span>
                  </div>
                  <div className="h-2.5 bg-[#2d2d2d] rounded-full overflow-hidden">
                    <div className="w-1/2 h-full bg-purple-500 rounded-full" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-[#999999]">Investments</span>
                    <span className="text-white font-semibold">$500</span>
                  </div>
                  <div className="h-2.5 bg-[#2d2d2d] rounded-full overflow-hidden">
                    <div className="w-1/3 h-full bg-green-500 rounded-full" />
                  </div>
                </div>
              </div>
              
              {/* AI Suggestion */}
              <div className="bg-[#2d2d2d] rounded-xl p-5 border border-[#404040]">
                <p className="text-xs text-[#999999] mb-2">🤖 AI INSIGHT</p>
                <p className="text-white text-sm leading-relaxed">
                  You could save an additional $200 this month by reducing dining out expenses.
                </p>
              </div>
            </div>
            
            {/* Floating Elements */}
            <motion.div
              animate={{ 
                y: [0, -20, 0],
                opacity: [0.5, 0.8, 0.5]
              }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-10 -right-10 w-32 h-32 bg-blue-500/30 rounded-full blur-2xl"
            />
            <motion.div
              animate={{ 
                y: [0, 20, 0],
                opacity: [0.5, 0.8, 0.5]
              }}
              transition={{ duration: 5, repeat: Infinity, delay: 1 }}
              className="absolute -bottom-10 -left-10 w-40 h-40 bg-purple-500/30 rounded-full blur-2xl"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;