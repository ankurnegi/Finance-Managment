import React from 'react';
import Hero from '../components/home/Hero';
import Problem from '../components/home/Problem';
import Features from '../components/home/Features';
import HowItWorks from '../components/home/HowItWorks';

const LandingPage = () => {
  return (
    <div>
      <Hero />
      <Problem />
      <Features />
      <HowItWorks />
    </div>
  );
};

export default LandingPage;