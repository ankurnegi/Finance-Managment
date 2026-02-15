import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiDollarSign, FiTrendingUp, FiShield, FiTarget, 
  FiPieChart, FiCalendar, FiAlertCircle, FiCheckCircle,
  FiLoader, FiSend, FiUser, FiActivity, FiCpu,
  FiHome, FiMapPin, FiUsers, FiKey, FiBuilding,
  FiGlobe, FiCoffee, FiCar, FiShoppingBag
} from 'react-icons/fi';
import { getFinancialAdvice, checkHealth, getCities } from '../../utils/api';

const SalaryAdvisor = () => {
  const [salary, setSalary] = useState('');
  const [age, setAge] = useState('');
  const [riskTolerance, setRiskTolerance] = useState('moderate');
  const [goals, setGoals] = useState('');
  
  // New state for housing and location
  const [housingStatus, setHousingStatus] = useState('rent');
  const [city, setCity] = useState('');
  const [sharedAccommodation, setSharedAccommodation] = useState(false);
  const [cities, setCities] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showCityDropdown, setShowCityDropdown] = useState(false);
  
  const [loading, setLoading] = useState(false);
  const [advice, setAdvice] = useState(null);
  const [budgetBreakdown, setBudgetBreakdown] = useState(null);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('input');
  const [backendStatus, setBackendStatus] = useState('checking');

  useEffect(() => {
    checkBackendStatus();
    fetchCities();
  }, []);

  const checkBackendStatus = async () => {
    try {
      await checkHealth();
      setBackendStatus('connected');
    } catch (error) {
      setBackendStatus('disconnected');
    }
  };

  const fetchCities = async () => {
    try {
      const citiesData = await getCities();
      setCities(citiesData.cities || []);
    } catch (error) {
      console.error('Failed to fetch cities:', error);
    }
  };

  const filteredCities = cities.filter(city => 
    city.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setActiveTab('advice');

    try {
      const data = await getFinancialAdvice({
        salary: parseFloat(salary),
        age: parseInt(age) || 25,
        risk_tolerance: riskTolerance,
        goals: goals || 'save and invest',
        housing_status: housingStatus,
        city: city,
        shared_accommodation: sharedAccommodation
      });
      
      if (data.success) {
        setAdvice(data.advice);
        setBudgetBreakdown(data.budget_breakdown);
      } else {
        setError(data.error || 'Failed to get advice. Please try again.');
      }
    } catch (err) {
      setError('Network error. Please check if the backend server is running on port 5001.');
    } finally {
      setLoading(false);
    }
  };

  const predefinedGoals = [
    'Buy a house', 'Retire early', 'Start a business', 
    'Travel the world', 'Emergency fund', 'Learn investing',
    'Pay off debt', 'Save for wedding', 'Buy a car',
    'Move to new city', 'Renovate home', 'Financial independence'
  ];

  const riskDescriptions = {
    conservative: 'Safety first, lower returns, minimal volatility',
    moderate: 'Balanced growth, moderate risk, diversified',
    aggressive: 'Maximum growth, higher risk, long-term focus'
  };

  const housingOptions = [
    { value: 'rent', label: '🏢 Renting', description: 'Paying rent monthly' },
    { value: 'own', label: '🏠 Own Home', description: 'No mortgage/rent payments' },
    { value: 'living_with_family', label: '👪 Living with Family', description: 'Minimal or no rent' }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-black via-[#0a0a0a] to-[#1a1a1a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Backend Status Indicator */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 flex justify-end"
        >
          <div className={`flex items-center gap-2 px-4 py-2 rounded-full ${
            backendStatus === 'connected' 
              ? 'bg-green-500/10 border border-green-500/30' 
              : backendStatus === 'checking'
              ? 'bg-yellow-500/10 border border-yellow-500/30'
              : 'bg-red-500/10 border border-red-500/30'
          }`}>
            <div className={`w-2 h-2 rounded-full ${
              backendStatus === 'connected' 
                ? 'bg-green-500 animate-pulse' 
                : backendStatus === 'checking'
                ? 'bg-yellow-500 animate-pulse'
                : 'bg-red-500'
            }`} />
            <span className={`text-xs ${
              backendStatus === 'connected' 
                ? 'text-green-500' 
                : backendStatus === 'checking'
                ? 'text-yellow-500'
                : 'text-red-500'
            }`}>
              {backendStatus === 'connected' 
                ? 'AI Advisor Online' 
                : backendStatus === 'checking'
                ? 'Connecting...'
                : 'Backend Offline - Run python app.py'}
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-3 px-4 py-2 bg-[#1a1a1a] rounded-full border border-[#404040] mb-6">
            <FiCpu className="w-5 h-5 text-blue-400" />
            <span className="text-sm gradient-text">Powered by Hugging Face AI</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            AI <span className="gradient-text">Salary Advisor</span>
          </h1>
          <p className="text-xl text-[#999999] max-w-3xl mx-auto leading-relaxed">
            Get personalized financial advice based on your income, housing situation, and location.
            Our AI considers your city's cost of living and whether you rent or own.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-card p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
                <FiHome className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white">Your Financial Profile</h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Salary Input */}
              <div>
                <label className="block text-sm font-medium text-[#999999] mb-2">
                  Monthly Salary (USD)
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <span className="text-[#999999]">$</span>
                  </div>
                  <input
                    type="number"
                    value={salary}
                    onChange={(e) => setSalary(e.target.value)}
                    className="block w-full pl-8 pr-4 py-3 bg-[#2d2d2d] border border-[#404040] rounded-lg text-white placeholder-[#666666] focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                    placeholder="4000"
                    required
                    min="0"
                    step="100"
                  />
                </div>
              </div>

              {/* Age Input */}
              <div>
                <label className="block text-sm font-medium text-[#999999] mb-2">
                  Your Age
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FiUser className="text-[#999999]" />
                  </div>
                  <input
                    type="number"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="block w-full pl-10 pr-4 py-3 bg-[#2d2d2d] border border-[#404040] rounded-lg text-white placeholder-[#666666] focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                    placeholder="25"
                    min="18"
                    max="100"
                  />
                </div>
              </div>

              {/* Housing Status */}
              <div>
                <label className="block text-sm font-medium text-[#999999] mb-3">
                  🏠 Housing Status
                </label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {housingOptions.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setHousingStatus(option.value)}
                      className={`p-4 rounded-lg border transition-all ${
                        housingStatus === option.value
                          ? 'bg-gradient-to-r from-blue-500/20 to-purple-500/20 border-blue-500'
                          : 'bg-[#2d2d2d] border-[#404040] hover:border-[#666666]'
                      }`}
                    >
                      <div className="text-xl mb-1">{option.label.split(' ')[0]}</div>
                      <div className="font-medium text-sm text-white">{option.label.split(' ')[1]}</div>
                      <div className="text-xs text-[#999999] mt-1">{option.description}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Shared Accommodation (only show if renting) */}
              {housingStatus === 'rent' && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="flex items-center gap-3 p-4 bg-[#2d2d2d] rounded-lg"
                >
                  <button
                    type="button"
                    onClick={() => setSharedAccommodation(!sharedAccommodation)}
                    className={`relative w-12 h-6 rounded-full transition-colors ${
                      sharedAccommodation ? 'bg-blue-500' : 'bg-[#404040]'
                    }`}
                  >
                    <span className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                      sharedAccommodation ? 'transform translate-x-6' : ''
                    }`} />
                  </button>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <FiUsers className="text-[#999999]" />
                      <span className="text-white text-sm font-medium">Sharing accommodation</span>
                    </div>
                    <p className="text-xs text-[#999999] mt-1">
                      I split rent and utilities with roommates
                    </p>
                  </div>
                </motion.div>
              )}

              {/* City Selection */}
              <div>
                <label className="block text-sm font-medium text-[#999999] mb-2">
                  📍 City / Location
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FiMapPin className="text-[#999999]" />
                  </div>
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => {
                      setSearchTerm(e.target.value);
                      setShowCityDropdown(true);
                    }}
                    onFocus={() => setShowCityDropdown(true)}
                    placeholder="Search for your city..."
                    className="block w-full pl-10 pr-4 py-3 bg-[#2d2d2d] border border-[#404040] rounded-lg text-white placeholder-[#666666] focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                  />
                  
                  {/* City Dropdown */}
                  {showCityDropdown && searchTerm && (
                    <div className="absolute z-10 w-full mt-1 bg-[#2d2d2d] border border-[#404040] rounded-lg max-h-60 overflow-y-auto">
                      {filteredCities.length > 0 ? (
                        filteredCities.map((cityName) => (
                          <button
                            key={cityName}
                            type="button"
                            onClick={() => {
                              setCity(cityName);
                              setSearchTerm(cityName);
                              setShowCityDropdown(false);
                            }}
                            className="w-full text-left px-4 py-2 hover:bg-[#404040] text-white transition-colors"
                          >
                            {cityName.split('_').map(word => 
                              word.charAt(0).toUpperCase() + word.slice(1)
                            ).join(' ')}
                          </button>
                        ))
                      ) : (
                        <div className="px-4 py-2 text-[#999999]">No cities found</div>
                      )}
                    </div>
                  )}
                </div>
                <p className="text-xs text-[#666666] mt-2">
                  Select your city for accurate cost of living calculations
                </p>
              </div>

              {/* Risk Tolerance */}
              <div>
                <label className="block text-sm font-medium text-[#999999] mb-2">
                  📊 Risk Tolerance
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {['conservative', 'moderate', 'aggressive'].map((risk) => (
                    <button
                      key={risk}
                      type="button"
                      onClick={() => setRiskTolerance(risk)}
                      className={`p-3 rounded-lg capitalize transition-all ${
                        riskTolerance === risk
                          ? risk === 'conservative'
                            ? 'bg-blue-500 text-white'
                            : risk === 'moderate'
                            ? 'bg-purple-500 text-white'
                            : 'bg-pink-500 text-white'
                          : 'bg-[#2d2d2d] text-[#999999] hover:bg-[#404040]'
                      }`}
                    >
                      {risk}
                    </button>
                  ))}
                </div>
                <p className="text-xs text-[#666666] mt-2">
                  {riskDescriptions[riskTolerance]}
                </p>
              </div>

              {/* Goals */}
              <div>
                <label className="block text-sm font-medium text-[#999999] mb-2">
                  🎯 Your Financial Goals
                </label>
                <textarea
                  value={goals}
                  onChange={(e) => setGoals(e.target.value)}
                  className="block w-full px-4 py-3 bg-[#2d2d2d] border border-[#404040] rounded-lg text-white placeholder-[#666666] focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                  placeholder="e.g., Buy a house in 5 years, retire early, start a business..."
                  rows="3"
                />
              </div>

              {/* Quick Goal Tags */}
              <div>
                <label className="block text-sm font-medium text-[#999999] mb-2">
                  Quick Goals
                </label>
                <div className="flex flex-wrap gap-2 max-h-24 overflow-y-auto">
                  {predefinedGoals.map((goal) => (
                    <button
                      key={goal}
                      type="button"
                      onClick={() => setGoals(goal)}
                      className="px-3 py-1 bg-[#2d2d2d] hover:bg-[#404040] rounded-full text-xs text-[#999999] hover:text-white transition-colors"
                    >
                      {goal}
                    </button>
                  ))}
                </div>
              </div>

              <motion.button
                type="submit"
                disabled={loading || !salary}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full py-4 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all ${
                  loading || !salary
                    ? 'bg-[#404040] text-[#999999] cursor-not-allowed'
                    : 'gradient-bg text-white hover:shadow-lg hover:shadow-blue-500/30'
                }`}
              >
                {loading ? (
                  <>
                    <FiLoader className="animate-spin" />
                    Analyzing Your Finances...
                  </>
                ) : (
                  <>
                    <FiSend />
                    Get AI Financial Advice
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>

          {/* AI Advice Output */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-card p-8 overflow-y-auto max-h-[800px]"
          >
            <div className="flex items-center gap-3 mb-6 sticky top-0 bg-[#1a1a1a]/50 backdrop-blur-lg py-2">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
                <FiActivity className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">AI Financial Advisor</h2>
                {city && (
                  <p className="text-sm text-[#999999] flex items-center gap-1">
                    <FiMapPin className="w-3 h-3" />
                    {city.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                    {' • '}
                    {housingStatus === 'own' ? 'Homeowner' : housingStatus === 'living_with_family' ? 'Living with Family' : 'Renter'}
                    {sharedAccommodation && ' (Shared)'}
                  </p>
                )}
              </div>
            </div>

            <AnimatePresence mode="wait">
              {loading ? (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center py-12"
                >
                  <div className="relative">
                    <div className="w-20 h-20 border-4 border-[#404040] border-t-purple-500 rounded-full animate-spin"></div>
                    <div className="absolute inset-0 w-20 h-20 border-4 border-transparent border-r-pink-500 rounded-full animate-spin animate-pulse"></div>
                  </div>
                  <p className="text-[#999999] mt-6 text-center">
                    Our AI is analyzing your financial profile...
                    <br />
                    <span className="text-sm">Considering your housing and location factors</span>
                  </p>
                </motion.div>
              ) : error ? (
                <motion.div
                  key="error"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-red-500/10 border border-red-500/30 rounded-lg p-6 text-center"
                >
                  <FiAlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
                  <h3 className="text-red-500 font-semibold mb-2">Error</h3>
                  <p className="text-[#999999]">{error}</p>
                  <p className="text-sm text-[#666666] mt-4">
                    Make sure the backend server is running on port 5001
                  </p>
                </motion.div>
              ) : advice ? (
                <motion.div
                  key="advice"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="prose prose-invert max-w-none"
                >
                  {/* Budget Breakdown Summary */}
                  {budgetBreakdown && (
                    <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-lg p-6 mb-6">
                      <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                        <FiPieChart className="text-blue-400" />
                        Your Personalized Budget Breakdown
                      </h3>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-[#999999] text-xs">Housing</p>
                          <p className="text-white font-bold text-lg">${budgetBreakdown.housing?.toLocaleString()}</p>
                          <p className="text-[#999999] text-xs">{budgetBreakdown.housing_percentage}%</p>
                        </div>
                        <div>
                          <p className="text-[#999999] text-xs">Savings</p>
                          <p className="text-white font-bold text-lg">${budgetBreakdown.savings?.toLocaleString()}</p>
                          <p className="text-[#999999] text-xs">{budgetBreakdown.savings_percentage}%</p>
                        </div>
                        <div>
                          <p className="text-[#999999] text-xs">Investments</p>
                          <p className="text-white font-bold text-lg">${budgetBreakdown.investments?.toLocaleString()}</p>
                          <p className="text-[#999999] text-xs">{budgetBreakdown.investments_percentage}%</p>
                        </div>
                        <div>
                          <p className="text-[#999999] text-xs">Emergency Fund</p>
                          <p className="text-white font-bold text-lg">${budgetBreakdown.emergency_fund?.toLocaleString()}</p>
                          <p className="text-[#999999] text-xs">{budgetBreakdown.emergency_percentage}%</p>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="advice-content text-[#999999] whitespace-pre-wrap leading-relaxed">
                    {advice.split('\n').map((line, i) => {
                      if (line.startsWith('🏠') || line.startsWith('📍') || line.startsWith('💰') || 
                          line.startsWith('📊') || line.startsWith('🎯') || line.startsWith('🚀') || 
                          line.startsWith('🎮') || line.startsWith('💡')) {
                        return <h3 key={i} className="text-white text-xl font-bold mt-6 mb-3 flex items-center gap-2">{line}</h3>;
                      } else if (line.startsWith('•') || line.startsWith('-')) {
                        return <li key={i} className="ml-4 mb-2 text-[#e0e0e0] list-disc">{line.substring(1)}</li>;
                      } else if (line.includes('$') && line.includes('%')) {
                        return <p key={i} className="text-blue-400 mb-2 font-medium">{line}</p>;
                      } else if (line.includes('✅') || line.includes('🏆')) {
                        return <p key={i} className="text-green-400 mb-2">{line}</p>;
                      } else if (line.trim() === '') {
                        return <br key={i} />;
                      } else if (line.includes('```')) {
                        return <pre key={i} className="bg-[#2d2d2d] p-4 rounded-lg text-sm overflow-x-auto my-4">{line.replace('```', '')}</pre>;
                      } else {
                        return <p key={i} className="mb-3 text-[#e0e0e0]">{line}</p>;
                      }
                    })}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-12"
                >
                  <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 flex items-center justify-center">
                    <FiHome className="w-12 h-12 gradient-text" />
                  </div>
                  <h3 className="text-white text-xl font-semibold mb-3">
                    Ready to get personalized advice?
                  </h3>
                  <p className="text-[#999999] max-w-sm mx-auto">
                    Enter your salary, housing status, and city to receive AI-powered financial advice tailored to your specific situation.
                  </p>
                  <div className="flex flex-wrap justify-center gap-3 mt-6">
                    <span className="px-3 py-1 bg-[#2d2d2d] rounded-full text-xs text-[#999999]">
                      🏠 Homeowner
                    </span>
                    <span className="px-3 py-1 bg-[#2d2d2d] rounded-full text-xs text-[#999999]">
                      🏢 Renter
                    </span>
                    <span className="px-3 py-1 bg-[#2d2d2d] rounded-full text-xs text-[#999999]">
                      👪 Living with Family
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Features Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-20"
        >
          <h2 className="text-3xl font-bold text-center mb-12">
            Housing & Location <span className="gradient-text">Smart Features</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: FiHome,
                title: 'Housing-Optimized',
                description: 'Advice tailored to whether you rent, own, or live with family.',
                color: 'from-blue-500 to-blue-600'
              },
              {
                icon: FiMapPin,
                title: 'City-Specific',
                description: 'Cost of living data for 20+ cities worldwide for accurate budgeting.',
                color: 'from-purple-500 to-purple-600'
              },
              {
                icon: FiTarget,
                title: 'Location Goals',
                description: 'Personalized home buying plans, rent vs buy analysis, and relocation strategies.',
                color: 'from-green-500 to-green-600'
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -5 }}
                className="glass-card p-6 text-center"
              >
                <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r ${feature.color} flex items-center justify-center`}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                <p className="text-[#999999]">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// ✅ FIX: Add default export at the end
export default SalaryAdvisor;