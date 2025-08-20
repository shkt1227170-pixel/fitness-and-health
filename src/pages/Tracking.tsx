import React, { useState } from 'react';
import { TrendingUp, Weight, Ruler, Camera, Calendar, Target, Plus, Edit3 } from 'lucide-react';

const Tracking: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const progressData = {
    weight: {
      current: 75.2,
      start: 78.5,
      goal: 72.0,
      unit: 'kg',
      change: -3.3,
      changePercentage: -4.2
    },
    bodyFat: {
      current: 18.5,
      start: 22.1,
      goal: 15.0,
      unit: '%',
      change: -3.6,
      changePercentage: -16.3
    },
    muscleMass: {
      current: 32.8,
      start: 31.2,
      goal: 35.0,
      unit: 'kg',
      change: 1.6,
      changePercentage: 5.1
    }
  };

  const measurements = [
    { name: 'Chest', current: 98, start: 102, change: -4, unit: 'cm' },
    { name: 'Waist', current: 82, start: 88, change: -6, unit: 'cm' },
    { name: 'Arms', current: 35, start: 33, change: 2, unit: 'cm' },
    { name: 'Thighs', current: 58, start: 56, change: 2, unit: 'cm' }
  ];

  const recentEntries = [
    { date: '2025-03-15', weight: 75.2, bodyFat: 18.5, notes: 'Feeling strong today' },
    { date: '2025-03-08', weight: 75.8, bodyFat: 19.1, notes: 'Post-workout measurement' },
    { date: '2025-03-01', weight: 76.5, bodyFat: 19.8, notes: 'Weekly check-in' },
    { date: '2025-02-22', weight: 77.1, bodyFat: 20.4, notes: 'Good progress this week' }
  ];

  const progressPhotos = [
    { date: '2025-03-15', front: 'https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=300', side: 'https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=300' },
    { date: '2025-03-01', front: 'https://images.pexels.com/photos/1547248/pexels-photo-1547248.jpeg?auto=compress&cs=tinysrgb&w=300', side: 'https://images.pexels.com/photos/1552106/pexels-photo-1552106.jpeg?auto=compress&cs=tinysrgb&w=300' },
    { date: '2025-02-15', front: 'https://images.pexels.com/photos/1552249/pexels-photo-1552249.jpeg?auto=compress&cs=tinysrgb&w=300', side: 'https://images.pexels.com/photos/4056723/pexels-photo-4056723.jpeg?auto=compress&cs=tinysrgb&w=300' }
  ];

  const renderOverview = () => (
    <div className="space-y-8">
      {/* Progress Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {Object.entries(progressData).map(([key, data]) => (
          <div key={key} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 capitalize">
                {key === 'bodyFat' ? 'Body Fat' : key === 'muscleMass' ? 'Muscle Mass' : key}
              </h3>
              <div className={`flex items-center text-sm font-medium ${
                data.change > 0 ? 'text-green-600' : 'text-red-600'
              }`}>
                <TrendingUp className={`h-4 w-4 mr-1 ${data.change < 0 ? 'rotate-180' : ''}`} />
                {Math.abs(data.changePercentage)}%
              </div>
            </div>
            <div className="mb-4">
              <div className="text-3xl font-bold text-gray-900 mb-1">
                {data.current}{data.unit}
              </div>
              <div className="text-sm text-gray-500">
                Started at {data.start}{data.unit} • Goal: {data.goal}{data.unit}
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
              <div
                className="bg-gradient-to-r from-orange-500 to-red-500 h-2 rounded-full"
                style={{
                  width: `${Math.abs((data.current - data.start) / (data.goal - data.start)) * 100}%`
                }}
              ></div>
            </div>
            <div className="text-sm text-gray-600">
              {Math.abs(data.change)}{data.unit} {data.change > 0 ? 'gained' : 'lost'} from start
            </div>
          </div>
        ))}
      </div>

      {/* Chart Placeholder */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-gray-900">Progress Chart</h3>
          <div className="flex space-x-2">
            <button className="px-3 py-1 text-sm bg-orange-100 text-orange-700 rounded-lg">Weight</button>
            <button className="px-3 py-1 text-sm text-gray-600 hover:bg-gray-100 rounded-lg">Body Fat</button>
            <button className="px-3 py-1 text-sm text-gray-600 hover:bg-gray-100 rounded-lg">Muscle</button>
          </div>
        </div>
        <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
          <div className="text-center">
            <TrendingUp className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">Progress chart visualization would go here</p>
            <p className="text-sm text-gray-400">Integration with charting library needed</p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <button className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-orange-500 hover:bg-orange-50 transition-colors flex flex-col items-center">
            <Weight className="h-8 w-8 text-gray-400 mb-2" />
            <span className="text-sm font-medium text-gray-600">Log Weight</span>
          </button>
          <button className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-orange-500 hover:bg-orange-50 transition-colors flex flex-col items-center">
            <Ruler className="h-8 w-8 text-gray-400 mb-2" />
            <span className="text-sm font-medium text-gray-600">Take Measurements</span>
          </button>
          <button className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-orange-500 hover:bg-orange-50 transition-colors flex flex-col items-center">
            <Camera className="h-8 w-8 text-gray-400 mb-2" />
            <span className="text-sm font-medium text-gray-600">Progress Photo</span>
          </button>
          <button className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-orange-500 hover:bg-orange-50 transition-colors flex flex-col items-center">
            <Target className="h-8 w-8 text-gray-400 mb-2" />
            <span className="text-sm font-medium text-gray-600">Update Goals</span>
          </button>
        </div>
      </div>
    </div>
  );

  const renderMeasurements = () => (
    <div className="space-y-8">
      {/* Body Measurements */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-gray-900">Body Measurements</h3>
          <button className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors flex items-center">
            <Plus className="h-4 w-4 mr-2" />
            Add Measurement
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {measurements.map((measurement) => (
            <div key={measurement.name} className="p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-gray-900">{measurement.name}</span>
                <button className="text-gray-400 hover:text-orange-600">
                  <Edit3 className="h-4 w-4" />
                </button>
              </div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl font-bold text-gray-900">
                  {measurement.current}{measurement.unit}
                </span>
                <span className={`text-sm font-medium ${
                  measurement.change > 0 ? 'text-green-600' : 'text-red-600'
                }`}>
                  {measurement.change > 0 ? '+' : ''}{measurement.change}{measurement.unit}
                </span>
              </div>
              <div className="text-sm text-gray-500">
                Started at {measurement.start}{measurement.unit}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Measurement History */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Recent Entries</h3>
        <div className="space-y-4">
          {recentEntries.map((entry, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <Calendar className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-600">{entry.date}</span>
                </div>
              </div>
              <div className="flex items-center space-x-6">
                <div className="text-center">
                  <div className="text-sm text-gray-500">Weight</div>
                  <div className="font-semibold text-gray-900">{entry.weight}kg</div>
                </div>
                <div className="text-center">
                  <div className="text-sm text-gray-500">Body Fat</div>
                  <div className="font-semibold text-gray-900">{entry.bodyFat}%</div>
                </div>
                <div className="text-center">
                  <div className="text-sm text-gray-500">Notes</div>
                  <div className="text-sm text-gray-600 max-w-32 truncate">{entry.notes}</div>
                </div>
                <button className="text-orange-600 hover:text-orange-700">
                  <Edit3 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderPhotos = () => (
    <div className="space-y-8">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-gray-900">Progress Photos</h3>
          <button className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors flex items-center">
            <Camera className="h-4 w-4 mr-2" />
            Take Photo
          </button>
        </div>
        
        <div className="space-y-8">
          {progressPhotos.map((session, index) => (
            <div key={index} className="border-b border-gray-200 last:border-b-0 pb-8 last:pb-0">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-lg font-medium text-gray-900">{session.date}</h4>
                <span className="text-sm text-gray-500">
                  {index === 0 ? 'Latest' : `${index + 1} weeks ago`}
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <span className="text-sm font-medium text-gray-700">Front View</span>
                  <img
                    src={session.front}
                    alt="Progress front view"
                    className="w-full h-64 object-cover rounded-lg border border-gray-200"
                  />
                </div>
                <div className="space-y-2">
                  <span className="text-sm font-medium text-gray-700">Side View</span>
                  <img
                    src={session.side}
                    alt="Progress side view"
                    className="w-full h-64 object-cover rounded-lg border border-gray-200"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Progress Tracking</h1>
          <p className="text-gray-600">Monitor your fitness journey with detailed metrics and visual progress</p>
        </div>

        {/* Tabs */}
        <div className="bg-white p-1 rounded-xl shadow-sm border border-gray-100 mb-8 inline-flex">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-6 py-3 rounded-lg font-medium transition-all ${
              activeTab === 'overview'
                ? 'bg-orange-500 text-white shadow-sm'
                : 'text-gray-600 hover:text-orange-600'
            }`}
          >
            <TrendingUp className="h-5 w-5 inline mr-2" />
            Overview
          </button>
          <button
            onClick={() => setActiveTab('measurements')}
            className={`px-6 py-3 rounded-lg font-medium transition-all ${
              activeTab === 'measurements'
                ? 'bg-orange-500 text-white shadow-sm'
                : 'text-gray-600 hover:text-orange-600'
            }`}
          >
            <Ruler className="h-5 w-5 inline mr-2" />
            Measurements
          </button>
          <button
            onClick={() => setActiveTab('photos')}
            className={`px-6 py-3 rounded-lg font-medium transition-all ${
              activeTab === 'photos'
                ? 'bg-orange-500 text-white shadow-sm'
                : 'text-gray-600 hover:text-orange-600'
            }`}
          >
            <Camera className="h-5 w-5 inline mr-2" />
            Progress Photos
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && renderOverview()}
        {activeTab === 'measurements' && renderMeasurements()}
        {activeTab === 'photos' && renderPhotos()}
      </div>
    </div>
  );
};

export default Tracking;