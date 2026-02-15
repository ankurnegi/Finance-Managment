import React from 'react';
import { motion } from 'framer-motion';
import { 
  PieChart, Pie, Cell, 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line
} from 'recharts';
import { FiAward, FiStar, FiTrendingUp, FiClock } from 'react-icons/fi';

const DashboardMockup = () => {
  const salaryData = [
    { name: 'Expenses', value: 1200, color: '#3b82f6' },
    { name: 'Savings', value: 800, color: '#8b5cf6' },
    { name: 'Investments', value: 500, color: '#10b981' },
  ];

  const monthlySpending = [
    { month: 'Jan', amount: 1100 },
    { month: 'Feb', amount: 1150 },
    { month: 'Mar', amount: 1200 },
    { month: 'Apr', amount: 1180 },
    { month: 'May', amount: 1220 },
    { month: 'Jun', amount: 1200 },
  ];

  const weeklySpending = [
    { day: 'Mon', amount: 45 },
    { day: 'Tue', amount: 52 },
    { day: 'Wed', amount: 38 },
    { day: 'Thu', amount: 65 },
    { day: 'Fri', amount: 85 },
    { day: 'Sat', amount: 120 },
    { day: 'Sun', amount: 55 },
  ];

  const expenses = [
    { category: 'Rent', amount: 600, icon: '🏠', color: 'blue', percentage: 50 },
    { category: 'Food', amount: 300, icon: '🍔', color: 'purple', percentage: 25 },
    { category: 'Transport', amount: 150, icon: '🚗', color: 'green', percentage: 12.5 },
    { category: 'Entertainment', amount: 150, icon: '🎮', color: 'pink', percentage: 12.5 },
  ];

  const badges = [
    { name: 'Saver', icon: FiAward, progress: 80, color: 'blue', current: 800, target: 1000 },
    { name: 'Investor', icon: FiTrendingUp, progress: 45, color: 'purple', current: 450, target: 1000 },
    { name: 'Budget Master', icon: FiStar, progress: 60, color: 'green', current: 6, target: 10 },
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-[#1a1a1a] border border-[#404040] rounded-lg p-3 shadow-xl">
          <p className="text-white text-sm font-medium">{label || payload[0].name}</p>
          <p className="text-blue-400 text-sm">${payload[0].value}</p>
        </div>
      );
    }
    return null;
  };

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
            Interactive <span className="gradient-text">Dashboard</span>
          </h2>
          <p className="text-xl text-[#999999] max-w-3xl mx-auto">
            Visualize your financial health with beautiful, real-time insights
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Salary Breakdown Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-6 lg:col-span-1 hover:border-blue-500/50 transition-all"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-white">Salary Breakdown</h3>
              <span className="text-sm text-[#999999]">This Month</span>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={salaryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {salaryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-3 mt-6">
              {salaryData.map((item, index) => (
                <div key={index} className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-[#999999]">{item.name}</span>
                  </div>
                  <span className="text-white font-semibold">${item.value}</span>
                </div>
              ))}
              <div className="pt-3 mt-3 border-t border-[#404040]">
                <div className="flex justify-between items-center">
                  <span className="text-[#999999]">Total Income</span>
                  <span className="text-white font-bold text-lg">$2,500</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Monthly Report Preview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="glass-card p-6 lg:col-span-2 hover:border-purple-500/50 transition-all"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-white">Monthly Spending</h3>
              <div className="flex gap-2">
                <span className="text-sm text-[#999999]">vs last month</span>
                <span className="text-sm text-green-400">+4.5%</span>
              </div>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlySpending}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#404040" />
                  <XAxis dataKey="month" stroke="#999999" />
                  <YAxis stroke="#999999" />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="amount" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="bg-[#2d2d2d] rounded-lg p-4">
                <p className="text-[#999999] text-sm mb-1">Average Daily</p>
                <p className="text-white text-2xl font-bold">$40</p>
              </div>
              <div className="bg-[#2d2d2d] rounded-lg p-4">
                <p className="text-[#999999] text-sm mb-1">Monthly Total</p>
                <p className="text-white text-2xl font-bold">$1,200</p>
              </div>
            </div>
          </motion.div>

          {/* Expense Tracker Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="glass-card p-6 lg:col-span-1 hover:border-green-500/50 transition-all"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-white">Recent Expenses</h3>
              <span className="text-sm text-blue-400">View All</span>
            </div>
            <div className="space-y-4">
              {expenses.map((expense, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full bg-${expense.color}-500/20 flex items-center justify-center`}>
                      <span className="text-xl">{expense.icon}</span>
                    </div>
                    <div>
                      <p className="text-white font-medium">{expense.category}</p>
                      <p className="text-xs text-[#999999]">{expense.percentage}% of budget</p>
                    </div>
                  </div>
                  <span className="text-white font-semibold">${expense.amount}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 pt-6 border-t border-[#404040]">
              <button className="w-full py-3 bg-[#2d2d2d] hover:bg-[#404040] rounded-lg text-white font-medium transition-colors">
                + Add Expense
              </button>
            </div>
          </motion.div>

          {/* Weekly Overview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="glass-card p-6 lg:col-span-1 hover:border-pink-500/50 transition-all"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-white">Weekly Overview</h3>
              <FiClock className="text-[#999999]" />
            </div>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={weeklySpending}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#404040" />
                  <XAxis dataKey="day" stroke="#999999" />
                  <YAxis stroke="#999999" />
                  <Tooltip content={<CustomTooltip />} />
                  <Line type="monotone" dataKey="amount" stroke="#3b82f6" strokeWidth={2} dot={{ fill: '#3b82f6' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Gamification Progress */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="glass-card p-6 lg:col-span-1 hover:border-yellow-500/50 transition-all"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-white">Your Badges</h3>
              <span className="text-sm gradient-text">Level 5</span>
            </div>
            <div className="space-y-6">
              {badges.map((badge, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <badge.icon className={`w-5 h-5 text-${badge.color}-400`} />
                      <span className="text-white text-sm">{badge.name}</span>
                    </div>
                    <span className="text-[#999999] text-xs">
                      {badge.current}/{badge.target}
                    </span>
                  </div>
                  <div className="h-2 bg-[#2d2d2d] rounded-full overflow-hidden">
                    <div 
                      className={`h-full bg-${badge.color}-500 rounded-full transition-all duration-500`}
                      style={{ width: `${badge.progress}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 pt-6 border-t border-[#404040]">
              <div className="flex justify-between items-center">
                <span className="text-[#999999]">Next Reward</span>
                <span className="text-white font-medium">💰 $50 Bonus</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default DashboardMockup;