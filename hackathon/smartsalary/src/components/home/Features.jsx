import React from 'react';
import { motion } from 'framer-motion';
import { 
  FiDivideCircle, 
  FiTrendingUp, 
  FiBell, 
  FiPieChart, 
  FiAward, 
  FiShield 
} from 'react-icons/fi';

const Features = () => {
  const features = [
    {
      icon: FiDivideCircle,
      title: 'AI Salary Allocation',
      description: 'Automatically split salary into savings, expenses, and investments based on your goals.',
      color: 'from-blue-500 to-purple-500'
    },
    {
      icon: FiTrendingUp,
      title: 'Personalized Suggestions',
      description: 'Get custom financial advice tailored to your spending patterns and goals.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: FiBell,
      title: 'Smart Overspending Alerts',
      description: 'Real-time notifications when you\'re about to exceed your budget.',
      color: 'from-pink-500 to-red-500'
    },
    {
      icon: FiPieChart,
      title: 'Interactive Reports',
      description: 'Beautiful monthly reports that help you understand your financial health.',
      color: 'from-green-500 to-teal-500'
    },
    {
      icon: FiAward,
      title: 'Gamification System',
      description: 'Earn badges, level up, and get rewards for hitting financial goals.',
      color: 'from-yellow-500 to-orange-500'
    },
    {
      icon: FiShield,
      title: 'Beginner Friendly',
      description: 'Simple, intuitive interface designed specifically for first-time earners.',
      color: 'from-indigo-500 to-blue-500'
    },
  ];

  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Powerful <span className="gradient-text">Features</span>
          </h2>
          <p className="text-xl text-[#999999] max-w-3xl mx-auto">
            Everything you need to take control of your salary in one beautiful platform
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className="glass-card p-8 hover:border-blue-500/50 transition-all group"
            >
              <div className={`w-14 h-14 rounded-full bg-gradient-to-r ${feature.color} bg-opacity-20 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                <feature.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
              <p className="text-[#999999] leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;