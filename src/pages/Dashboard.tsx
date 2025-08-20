import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Activity, 
  Target, 
  TrendingUp, 
  Droplets, 
  Calendar, 
  Award,
  Play,
  Users,
  Book,
  ChevronRight
} from 'lucide-react';

const Dashboard: React.FC = () => {
  const quickStats = [
    { label: 'Calories Burned', value: '2,340', change: '+12%', color: 'text-orange-600' },
    { label: 'Workouts This Week', value: '4', change: '+1', color: 'text-blue-600' },
    { label: 'Water Intake', value: '6.2L', change: '82%', color: 'text-cyan-600' },
    { label: 'Weight Progress', value: '-2.4kg', change: 'This month', color: 'text-green-600' }
  ];

  const todaysWorkout = {
    name: 'Upper Body Strength',
    duration: '45 mins',
    exercises: 8,
    difficulty: 'Intermediate'
  };

  const recentActivities = [
    { activity: 'Completed Morning Cardio', time: '2 hours ago', type: 'workout' },
    { activity: 'Logged breakfast (520 cal)', time: '3 hours ago', type: 'nutrition' },
    { activity: 'Reached water goal', time: '5 hours ago', type: 'hydration' },
    { activity: 'Updated weight measurement', time: '1 day ago', type: 'progress' }
  ];

  const achievements = [
    { title: '7-Day Streak', description: 'Workout consistency', icon: '🔥' },
    { title: 'First 5K', description: 'Running milestone', icon: '🏃' },
    { title: 'Weight Goal', description: 'Lost 5kg this month', icon: '🎯' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome back, Alex!</h1>
          <p className="text-gray-600">Here's your fitness overview for today</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {quickStats.map((stat, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-500">{stat.label}</span>
                <span className={`text-sm font-medium ${stat.color}`}>{stat.change}</span>
              </div>
              <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Today's Workout */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-gray-900">Today's Workout</h2>
                <Link to="/workouts" className="text-orange-600 hover:text-orange-700 text-sm font-medium">
                  View All <ChevronRight className="inline h-4 w-4" />
                </Link>
              </div>
              <div className="bg-gradient-to-r from-orange-50 to-red-50 p-6 rounded-lg border border-orange-100">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{todaysWorkout.name}</h3>
                    <p className="text-gray-600">{todaysWorkout.duration} • {todaysWorkout.exercises} exercises</p>
                  </div>
                  <span className="px-3 py-1 bg-orange-100 text-orange-800 text-sm font-medium rounded-full">
                    {todaysWorkout.difficulty}
                  </span>
                </div>
                <button className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 px-4 rounded-lg font-medium hover:from-orange-600 hover:to-red-600 transition-all duration-200 flex items-center justify-center">
                  <Play className="mr-2 h-5 w-5" />
                  Start Workout
                </button>
              </div>
            </div>

            {/* Progress Chart */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-gray-900">Weekly Progress</h2>
                <Link to="/tracking" className="text-orange-600 hover:text-orange-700 text-sm font-medium">
                  View Details <ChevronRight className="inline h-4 w-4" />
                </Link>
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
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Link to="/exercises" className="p-4 text-center bg-gray-50 rounded-lg hover:bg-orange-50 hover:border-orange-200 border border-transparent transition-all">
                  <Book className="h-6 w-6 text-orange-600 mx-auto mb-2" />
                  <span className="text-sm font-medium text-gray-700">Browse Exercises</span>
                </Link>
                <Link to="/nutrition" className="p-4 text-center bg-gray-50 rounded-lg hover:bg-orange-50 hover:border-orange-200 border border-transparent transition-all">
                  <Target className="h-6 w-6 text-orange-600 mx-auto mb-2" />
                  <span className="text-sm font-medium text-gray-700">Log Meal</span>
                </Link>
                <Link to="/tracking" className="p-4 text-center bg-gray-50 rounded-lg hover:bg-orange-50 hover:border-orange-200 border border-transparent transition-all">
                  <Droplets className="h-6 w-6 text-orange-600 mx-auto mb-2" />
                  <span className="text-sm font-medium text-gray-700">Track Water</span>
                </Link>
                <Link to="/community" className="p-4 text-center bg-gray-50 rounded-lg hover:bg-orange-50 hover:border-orange-200 border border-transparent transition-all">
                  <Users className="h-6 w-6 text-orange-600 mx-auto mb-2" />
                  <span className="text-sm font-medium text-gray-700">Community</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Recent Activity */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Activity</h2>
              <div className="space-y-4">
                {recentActivities.map((item, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{item.activity}</p>
                      <p className="text-xs text-gray-500">{item.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Achievements</h2>
              <div className="space-y-4">
                {achievements.map((achievement, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    <span className="text-2xl">{achievement.icon}</span>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{achievement.title}</p>
                      <p className="text-xs text-gray-500">{achievement.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Water Intake */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Water Intake Today</h2>
              <div className="text-center">
                <div className="relative w-24 h-24 mx-auto mb-4">
                  <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="40" stroke="#E5E7EB" strokeWidth="8" fill="none" />
                    <circle cx="50" cy="50" r="40" stroke="#06B6D4" strokeWidth="8" fill="none" strokeDasharray="251.2" strokeDashoffset="45" strokeLinecap="round" />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Droplets className="h-8 w-8 text-cyan-600" />
                  </div>
                </div>
                <p className="text-2xl font-bold text-cyan-600 mb-1">6.2L</p>
                <p className="text-sm text-gray-500">of 8L goal</p>
                <button className="w-full mt-4 bg-cyan-100 text-cyan-700 py-2 px-4 rounded-lg text-sm font-medium hover:bg-cyan-200 transition-colors">
                  Add Glass
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;