import React from 'react';
import { motion } from 'framer-motion';
import { FiAlertCircle, FiTrendingDown, FiUserX, FiBarChart2 } from 'react-icons/fi';

const Problem = () => {
  const problems = [
    {
      icon: FiAlertCircle,
      title: 'Lack of Financial Planning',
      description: '78% of young earners don\'t have a structured salary management plan.',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: FiTrendingDown,
      title: 'No Savings Discipline',
      description: 'Most spend first and save later, often saving nothing at all.',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: FiUserX,
      title: 'No Personalized Guidance',
      description: 'Generic advice doesn\'t work for individual financial situations.',
      color: 'from-pink-500 to-pink-600'
    },
    {
      icon: FiBarChart2,
      title: 'Complex Tracking Tools',
      description: 'Existing tools are too complicated for beginners to use effectively.',
      color: 'from-green-500 to-green-600'
    },
  ];

  return (
    <section className="py-24 bg-[#1a1a1a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            The <span className="gradient-text">Problem</span>
          </h2>
          <p className="text-xl text-[#999999] max-w-3xl mx-auto">
            Young earners face unique challenges when it comes to managing their salary
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="glass-card p-8 hover:border-blue-500/50 transition-all group"
            >
              <div className={`w-14 h-14 rounded-full bg-gradient-to-r ${problem.color} bg-opacity-20 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                <problem.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">{problem.title}</h3>
              <p className="text-[#999999] leading-relaxed">{problem.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Problem;