import React from 'react';
import { motion } from 'framer-motion';
import { 
  FiCpu, FiTarget, FiBell, FiPieChart, FiAward, FiShield,
  FiTrendingUp, FiDollarSign, FiUsers, FiLock, FiGift, FiZap
} from 'react-icons/fi';

const FeatureCards = () => {
  const features = [
    {
      icon: FiCpu,
      title: "AI-Powered Allocation",
      description: "Smart algorithms that automatically distribute your salary based on your financial goals.",
      color: "from-blue-500 to-purple-500",
      stats: "85% accuracy"
    },
    {
      icon: FiTarget,
      title: "Goal-Based Planning",
      description: "Set and track multiple financial goals simultaneously with personalized roadmaps.",
      color: "from-purple-500 to-pink-500",
      stats: "3x faster"
    },
    {
      icon: FiBell,
      title: "Real-time Alerts",
      description: "Instant notifications for unusual spending, bill reminders, and saving opportunities.",
      color: "from-pink-500 to-red-500",
      stats: "24/7 monitoring"
    },
    {
      icon: FiPieChart,
      title: "Visual Analytics",
      description: "Beautiful, interactive charts that make understanding your finances simple and engaging.",
      color: "from-green-500 to-teal-500",
      stats: "10+ views"
    },
    {
      icon: FiAward,
      title: "Gamification",
      description: "Earn badges, level up, and unlock rewards as you achieve your financial milestones.",
      color: "from-yellow-500 to-orange-500",
      stats: "50+ badges"
    },
    {
      icon: FiShield,
      title: "Bank-Level Security",
      description: "Your financial data is protected with enterprise-grade encryption and security measures.",
      color: "from-indigo-500 to-blue-500",
      stats: "256-bit"
    },
    {
      icon: FiTrendingUp,
      title: "Investment Insights",
      description: "Personalized investment recommendations based on your risk tolerance and goals.",
      color: "from-blue-500 to-cyan-500",
      stats: "15% returns"
    },
    {
      icon: FiUsers,
      title: "Family Sharing",
      description: "Share financial goals and track progress together with family members.",
      color: "from-purple-500 to-indigo-500",
      stats: "5 members"
    },
    {
      icon: FiGift,
      title: "Rewards Program",
      description: "Get cashback, discounts, and exclusive offers from partner brands.",
      color: "from-pink-500 to-rose-500",
      stats: "$100+ saved"
    }
  ];

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="glass-card p-6 hover:border-blue-500/50 transition-all group relative overflow-hidden"
            >
              {/* Background Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-r ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
              
              <div className="relative">
                <div className={`w-14 h-14 rounded-full bg-gradient-to-r ${feature.color} bg-opacity-20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                
                <h3 className="text-xl font-semibold text-white mb-2 group-hover:gradient-text transition-all">
                  {feature.title}
                </h3>
                
                <p className="text-[#999999] text-sm leading-relaxed mb-4">
                  {feature.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <span className="text-xs px-3 py-1 bg-[#2d2d2d] rounded-full text-[#999999]">
                    {feature.stats}
                  </span>
                  
                  <motion.button
                    whileHover={{ x: 5 }}
                    className="text-sm text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    Learn more →
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureCards;