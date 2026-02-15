import React from 'react';
import { motion } from 'framer-motion';
import { FiUserPlus, FiSettings, FiBarChart2 } from 'react-icons/fi';

const HowItWorks = () => {
  const steps = [
    {
      icon: FiUserPlus,
      title: 'Connect Your Account',
      description: 'Securely link your bank account or input your salary details manually in minutes.',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: FiSettings,
      title: 'Set Your Goals',
      description: 'Tell us about your financial goals and we\'ll create a personalized AI-powered plan.',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: FiBarChart2,
      title: 'Track & Grow',
      description: 'Watch your money grow with real-time insights and gamified rewards.',
      color: 'from-green-500 to-green-600',
    },
  ];

  return (
    <section className="py-24 bg-[#1a1a1a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            How It <span className="gradient-text">Works</span>
          </h2>
          <p className="text-xl text-[#999999] max-w-3xl mx-auto">
            Get started in minutes with these three simple steps
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="relative"
            >
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-20 left-[60%] w-full h-0.5 bg-gradient-to-r from-blue-500 to-purple-500" />
              )}
              
              <div className="text-center">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="relative inline-block"
                >
                  <div className={`w-24 h-24 rounded-full bg-gradient-to-r ${step.color} mx-auto mb-6 flex items-center justify-center shadow-lg`}>
                    <step.icon className="w-12 h-12 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-10 h-10 bg-[#2d2d2d] rounded-full flex items-center justify-center border-2 border-[#404040]">
                    <span className="text-lg font-bold gradient-text">{index + 1}</span>
                  </div>
                </motion.div>
                
                <h3 className="text-2xl font-semibold text-white mb-3">{step.title}</h3>
                <p className="text-[#999999] leading-relaxed">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-4 gradient-bg rounded-full text-white font-semibold text-lg hover:shadow-lg hover:shadow-blue-500/30 transition-all"
          >
            Start Your Financial Journey
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;