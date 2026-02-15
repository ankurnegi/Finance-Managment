import React from 'react';
import { motion } from 'framer-motion';
import FeatureCards from '../components/features/FeatureCards';
import DashboardMockup from '../components/features/DashboardMockup';

const FeaturesPage = () => {
  return (
    <div className="pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="gradient-text">Powerful Features</span>
          </h1>
          <p className="text-xl text-[#999999] max-w-3xl mx-auto">
            Everything you need to take control of your financial future
          </p>
        </motion.div>
      </div>
      <FeatureCards />
      <DashboardMockup />
    </div>
  );
};

export default FeaturesPage;