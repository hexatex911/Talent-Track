import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Video, MapPin, Plus, Filter } from 'lucide-react';

interface Interview {
  id: string;
  candidate: string;
  position: string;
  date: string;
  time: string;
  type: 'video' | 'phone' | 'in-person';
  interviewer: string;
  status: 'scheduled' | 'completed' | 'cancelled';
  avatar: string;
}

const Interviews: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState('all');
  const [selectedType, setSelectedType] = useState('all');

  const interviews: Interview[] = [
    {
      id: '1',
      candidate: 'Sarah Johnson',
      position: 'Senior Frontend Developer',
      date: '2025-01-15',
      time: '10:00 AM',
      type: 'video',
      interviewer: 'John Smith',
      status: 'scheduled',
      avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
    },
    {
      id: '2',
      candidate: 'Michael Chen',
      position: 'Product Manager',
      date: '2025-01-15',
      time: '2:00 PM',
      type: 'in-person',
      interviewer: 'Jane Doe',
      status: 'scheduled',
      avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
    },
    {
      id: '3',
      candidate: 'Emily Rodriguez',
      position: 'UX Designer',
      date: '2025-01-14',
      time: '11:30 AM',
      type: 'video',
      interviewer: 'Bob Wilson',
      status: 'completed',
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
    },
  ];

  const typeIcons = {
    video: Video,
    phone: Phone,
    'in-person': MapPin,
  };

  const statusColors = {
    scheduled: 'bg-blue-100 text-blue-800',
    completed: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800',
  };

  const filteredInterviews = interviews.filter(interview => {
    const matchesDate = selectedDate === 'all' || interview.date === selectedDate;
    const matchesType = selectedType === 'all' || interview.type === selectedType;
    return matchesDate && matchesType;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Interviews</h1>
          <p className="text-gray-600">Schedule and manage candidate interviews</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors"
        >
          <Plus className="w-4 h-4 mr-2" />
          Schedule Interview
        </motion.button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex items-center space-x-2">
            <Calendar className="w-4 h-4 text-gray-500" />
            <select
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            >
              <option value="all">All Dates</option>
              <option value="2025-01-15">Today</option>
              <option value="2025-01-14">Yesterday</option>
            </select>
          </div>
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-gray-500" />
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            >
              <option value="all">All Types</option>
              <option value="video">Video</option>
              <option value="phone">Phone</option>
              <option value="in-person">In-Person</option>
            </select>
          </div>
        </div>
      </div>

      {/* Interviews List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="divide-y divide-gray-100">
          {filteredInterviews.map((interview, index) => {
            const TypeIcon = typeIcons[interview.type];
            return (
              <motion.div
                key={interview.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="p-6 hover:bg-gray-50 transition-colors cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <img
                      src={interview.avatar}
                      alt={interview.candidate}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{interview.candidate}</h3>
                      <p className="text-sm text-gray-600">{interview.position}</p>
                      <p className="text-xs text-gray-500">Interviewer: {interview.interviewer}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-6">
                    <div className="text-right">
                      <div className="flex items-center text-sm text-gray-600 mb-1">
                        <Calendar className="w-4 h-4 mr-2" />
                        {new Date(interview.date).toLocaleDateString()}
                      </div>
                      <div className="flex items-center text-sm text-gray-600 mb-1">
                        <Clock className="w-4 h-4 mr-2" />
                        {interview.time}
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <TypeIcon className="w-4 h-4 mr-2" />
                        {interview.type.charAt(0).toUpperCase() + interview.type.slice(1)}
                      </div>
                    </div>
                    
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${statusColors[interview.status]}`}>
                      {interview.status.charAt(0).toUpperCase() + interview.status.slice(1)}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {filteredInterviews.length === 0 && (
        <div className="text-center py-12">
          <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No interviews found</h3>
          <p className="text-gray-600">Try adjusting your filter criteria or schedule a new interview.</p>
        </div>
      )}
    </div>
  );
};

export default Interviews;