import React from 'react';
import { motion } from 'framer-motion';
import { BarChart3, TrendingUp, Users, Calendar, Download } from 'lucide-react';

const Reports: React.FC = () => {
  const metrics = [
    {
      title: 'Hiring Funnel',
      description: 'Track candidates through each stage',
      data: [
        { stage: 'Applications', count: 847, percentage: 100 },
        { stage: 'Screening', count: 423, percentage: 50 },
        { stage: 'Interviews', count: 127, percentage: 15 },
        { stage: 'Offers', count: 38, percentage: 4.5 },
        { stage: 'Hired', count: 24, percentage: 2.8 },
      ],
    },
  ];

  const timeToHire = [
    { position: 'Frontend Developer', days: 18, trend: 'down' },
    { position: 'Product Manager', days: 25, trend: 'up' },
    { position: 'UX Designer', days: 22, trend: 'down' },
    { position: 'Backend Developer', days: 20, trend: 'stable' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Reports & Analytics</h1>
          <p className="text-gray-600">Track your recruitment performance and insights</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors"
        >
          <Download className="w-4 h-4 mr-2" />
          Export Report
        </motion.button>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
        >
          <div className="flex items-center">
            <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Applications</p>
              <p className="text-2xl font-bold text-gray-900">847</p>
              <p className="text-sm text-green-600">+12% from last month</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
        >
          <div className="flex items-center">
            <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Hire Rate</p>
              <p className="text-2xl font-bold text-gray-900">68%</p>
              <p className="text-sm text-green-600">+5% from last month</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
        >
          <div className="flex items-center">
            <div className="w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center">
              <Calendar className="w-6 h-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Avg. Time to Hire</p>
              <p className="text-2xl font-bold text-gray-900">18 days</p>
              <p className="text-sm text-green-600">-2 days from last month</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Hiring Funnel */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Hiring Funnel</h2>
            <p className="text-sm text-gray-600">Candidate progression through recruitment stages</p>
          </div>
          <BarChart3 className="w-5 h-5 text-gray-400" />
        </div>
        
        <div className="space-y-4">
          {metrics[0].data.map((stage, index) => (
            <div key={stage.stage} className="flex items-center">
              <div className="w-24 text-sm font-medium text-gray-700">
                {stage.stage}
              </div>
              <div className="flex-1 mx-4">
                <div className="bg-gray-200 rounded-full h-3">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${stage.percentage}%` }}
                    transition={{ duration: 1, delay: index * 0.1 }}
                    className="bg-indigo-600 h-3 rounded-full"
                  />
                </div>
              </div>
              <div className="w-16 text-right">
                <span className="text-sm font-semibold text-gray-900">{stage.count}</span>
                <span className="text-xs text-gray-500 ml-1">({stage.percentage}%)</span>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Time to Hire by Position */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Time to Hire by Position</h2>
            <p className="text-sm text-gray-600">Average days from application to offer</p>
          </div>
          <Clock className="w-5 h-5 text-gray-400" />
        </div>
        
        <div className="space-y-4">
          {timeToHire.map((item, index) => (
            <motion.div
              key={item.position}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
            >
              <div>
                <p className="font-medium text-gray-900">{item.position}</p>
                <p className="text-sm text-gray-600">{item.days} days average</p>
              </div>
              <div className={`flex items-center text-sm ${
                item.trend === 'down' ? 'text-green-600' :
                item.trend === 'up' ? 'text-red-600' :
                'text-gray-600'
              }`}>
                <TrendingUp className={`w-4 h-4 mr-1 ${
                  item.trend === 'down' ? 'rotate-180' : 
                  item.trend === 'stable' ? 'rotate-90' : ''
                }`} />
                {item.trend === 'stable' ? 'Stable' : 
                 item.trend === 'down' ? 'Improving' : 'Increasing'}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Reports;