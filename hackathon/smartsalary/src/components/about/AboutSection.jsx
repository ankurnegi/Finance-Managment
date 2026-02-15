import React from 'react';
import { motion } from 'framer-motion';
import { FiTarget, FiHeart, FiUsers, FiGlobe, FiStar, FiZap } from 'react-icons/fi';

const AboutSection = () => {
  const stats = [
    { value: '$10M+', label: 'Salary Managed', icon: FiZap },
    { value: '50K+', label: 'Active Users', icon: FiUsers },
    { value: '95%', label: 'User Satisfaction', icon: FiStar },
    { value: '30+', label: 'Countries', icon: FiGlobe },
  ];

  const values = [
    {
      icon: FiTarget,
      title: 'Our Mission',
      description: 'To empower young earners with AI-driven tools that make financial management simple, engaging, and effective.',
      color: 'from-blue-500 to-purple-500'
    },
    {
      icon: FiHeart,
      title: 'Our Vision',
      description: 'A world where every young professional has the knowledge and tools to achieve financial independence.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: FiUsers,
      title: 'Our Community',
      description: 'Building a generation of financially savvy earners through education, gamification, and smart technology.',
      color: 'from-pink-500 to-red-500'
    },
  ];

  const team = [
    {
      name: 'Alex Chen',
      role: 'Founder & CEO',
      bio: 'Former fintech executive passionate about financial literacy for Gen Z.',
      emoji: '👨‍💻',
      color: 'blue'
    },
    {
      name: 'Sarah Johnson',
      role: 'Head of AI',
      bio: 'AI researcher focused on personalized financial recommendations.',
      emoji: '👩‍🔬',
      color: 'purple'
    },
    {
      name: 'Mike Williams',
      role: 'Product Lead',
      bio: 'Designer creating beautiful, intuitive financial experiences.',
      emoji: '👨‍🎨',
      color: 'green'
    },
  ];

  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            About <span className="gradient-text">SmartSalary</span>
          </h1>
          <p className="text-xl text-[#999999] max-w-3xl mx-auto leading-relaxed">
            We're on a mission to revolutionize how young earners manage their money, 
            making financial success accessible and engaging for everyone.
          </p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-6 text-center hover:border-blue-500/50 transition-all group"
            >
              <stat.icon className="w-8 h-8 mx-auto mb-3 gradient-text group-hover:scale-110 transition-transform" />
              <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-sm text-[#999999]">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {values.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-8 hover:border-blue-500/50 transition-all group"
            >
              <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${value.color} bg-opacity-20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <value.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-semibold text-white mb-4">{value.title}</h3>
              <p className="text-[#999999] leading-relaxed">{value.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Team */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Meet Our <span className="gradient-text">Team</span>
          </h2>
          <p className="text-xl text-[#999999] max-w-3xl mx-auto">
            Passionate experts dedicated to your financial success
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {team.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-8 text-center hover:border-blue-500/50 transition-all group"
            >
              <div className="text-6xl mb-4 group-hover:scale-110 transition-transform">
                {member.emoji}
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">{member.name}</h3>
              <p className={`text-${member.color}-400 font-medium mb-3`}>{member.role}</p>
              <p className="text-[#999999] text-sm">{member.bio}</p>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-20"
        >
          <div className="glass-card p-12 max-w-4xl mx-auto">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to take control of your <span className="gradient-text">financial future?</span>
            </h3>
            <p className="text-[#999999] text-lg mb-8">
              Join thousands of young earners who are already saving smarter with SmartSalary.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 gradient-bg rounded-full text-white font-semibold text-lg hover:shadow-lg hover:shadow-blue-500/30 transition-all"
            >
              Get Started for Free
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;