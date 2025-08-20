import React, { useState } from 'react';
import { CheckCircle2, Plus, Target, Calendar, Zap, Droplets, Moon, Apple, Trophy, Edit, Trash2 } from 'lucide-react';

const Habits: React.FC = () => {
  const [showAddForm, setShowAddForm] = useState(false);

  const todaysHabits = [
    {
      id: 1,
      name: 'Drink 8 glasses of water',
      icon: Droplets,
      category: 'Health',
      progress: 6,
      target: 8,
      unit: 'glasses',
      completed: false,
      streak: 12,
      color: 'text-blue-500'
    },
    {
      id: 2,
      name: 'Workout for 30 minutes',
      icon: Zap,
      category: 'Fitness',
      progress: 1,
      target: 1,
      unit: 'session',
      completed: true,
      streak: 8,
      color: 'text-orange-500'
    },
    {
      id: 3,
      name: 'Get 8 hours of sleep',
      icon: Moon,
      category: 'Recovery',
      progress: 0,
      target: 1,
      unit: 'night',
      completed: false,
      streak: 5,
      color: 'text-purple-500'
    },
    {
      id: 4,
      name: 'Eat 5 servings of vegetables',
      icon: Apple,
      category: 'Nutrition',
      progress: 3,
      target: 5,
      unit: 'servings',
      completed: false,
      streak: 15,
      color: 'text-green-500'
    },
    {
      id: 5,
      name: '10,000 steps',
      icon: Target,
      category: 'Activity',
      progress: 7842,
      target: 10000,
      unit: 'steps',
      completed: false,
      streak: 22,
      color: 'text-red-500'
    }
  ];

  const goals = [
    {
      id: 1,
      title: 'Lose 5kg in 3 months',
      category: 'Weight Loss',
      progress: 60,
      deadline: '2025-06-15',
      status: 'on-track'
    },
    {
      id: 2,
      title: 'Run a 5K under 25 minutes',
      category: 'Cardio',
      progress: 35,
      deadline: '2025-05-01',
      status: 'behind'
    },
    {
      id: 3,
      title: 'Bench press bodyweight',
      category: 'Strength',
      progress: 80,
      deadline: '2025-04-30',
      status: 'ahead'
    },
    {
      id: 4,
      title: 'Complete 30-day yoga challenge',
      category: 'Flexibility',
      progress: 43,
      deadline: '2025-04-15',
      status: 'on-track'
    }
  ];

  const streakData = [
    { habit: 'Daily Workout', current: 22, best: 45 },
    { habit: 'Water Intake', current: 12, best: 67 },
    { habit: 'Healthy Sleep', current: 5, best: 28 },
    { habit: 'Meditation', current: 8, best: 15 }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ahead': return 'text-green-600 bg-green-100';
      case 'on-track': return 'text-blue-600 bg-blue-100';
      case 'behind': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getProgressPercentage = (progress: number, target: number) => {
    return Math.min((progress / target) * 100, 100);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Habits & Goals</h1>
          <p className="text-gray-600">Build lasting habits and achieve your fitness goals with consistent tracking</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Today's Habits */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Today's Habits</h2>
                <button
                  onClick={() => setShowAddForm(!showAddForm)}
                  className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors flex items-center"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Habit
                </button>
              </div>

              {/* Add Habit Form */}
              {showAddForm && (
                <div className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Create New Habit</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Habit name"
                      className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                    <select className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>Health</option>
                      <option>Fitness</option>
                      <option>Nutrition</option>
                      <option>Recovery</option>
                      <option>Mindfulness</option>
                    </select>
                    <input
                      type="number"
                      placeholder="Target (e.g., 8)"
                      className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                    <input
                      type="text"
                      placeholder="Unit (e.g., glasses, minutes)"
                      className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  <div className="mt-4 flex space-x-3">
                    <button className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors">
                      Create Habit
                    </button>
                    <button
                      onClick={() => setShowAddForm(false)}
                      className="bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}

              {/* Habits List */}
              <div className="space-y-4">
                {todaysHabits.map((habit) => {
                  const IconComponent = habit.icon;
                  const progressPercentage = getProgressPercentage(habit.progress, habit.target);
                  
                  return (
                    <div key={habit.id} className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <div className={`p-2 rounded-lg bg-white ${habit.color}`}>
                            <IconComponent className="h-5 w-5" />
                          </div>
                          <div>
                            <h3 className="font-medium text-gray-900">{habit.name}</h3>
                            <p className="text-sm text-gray-500">{habit.category} • {habit.streak} day streak</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          {habit.completed ? (
                            <div className="flex items-center space-x-2">
                              <CheckCircle2 className="h-6 w-6 text-green-500" />
                              <span className="text-sm font-medium text-green-600">Complete!</span>
                            </div>
                          ) : (
                            <button className="p-2 rounded-full border-2 border-gray-300 hover:border-orange-500 transition-colors">
                              <CheckCircle2 className="h-5 w-5 text-gray-400" />
                            </button>
                          )}
                          <button className="text-gray-400 hover:text-orange-600 p-1">
                            <Edit className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-600">
                          Progress: {habit.progress} / {habit.target} {habit.unit}
                        </span>
                        <span className="text-sm font-medium text-gray-900">{Math.round(progressPercentage)}%</span>
                      </div>
                      
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full transition-all duration-300 ${
                            habit.completed ? 'bg-green-500' : 'bg-gradient-to-r from-orange-500 to-red-500'
                          }`}
                          style={{ width: `${progressPercentage}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Goals Section */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Current Goals</h2>
                <button className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors flex items-center">
                  <Plus className="h-4 w-4 mr-2" />
                  New Goal
                </button>
              </div>
              
              <div className="space-y-4">
                {goals.map((goal) => (
                  <div key={goal.id} className="p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h3 className="font-medium text-gray-900">{goal.title}</h3>
                        <p className="text-sm text-gray-500">{goal.category} • Due {goal.deadline}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(goal.status)}`}>
                          {goal.status.replace('-', ' ')}
                        </span>
                        <button className="text-gray-400 hover:text-orange-600 p-1">
                          <Edit className="h-4 w-4" />
                        </button>
                        <button className="text-gray-400 hover:text-red-600 p-1">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">Progress</span>
                      <span className="text-sm font-medium text-gray-900">{goal.progress}%</span>
                    </div>
                    
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-orange-500 to-red-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${goal.progress}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Streak Tracker */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <Trophy className="h-5 w-5 text-orange-500 mr-2" />
                Streaks
              </h3>
              <div className="space-y-4">
                {streakData.map((streak, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900">{streak.habit}</p>
                      <p className="text-sm text-gray-500">Best: {streak.best} days</p>
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-bold text-orange-600">{streak.current}</div>
                      <div className="text-xs text-gray-500">days</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Weekly Summary */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">This Week</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Habits completed</span>
                  <span className="font-semibold text-gray-900">18/25</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Success rate</span>
                  <span className="font-semibold text-green-600">72%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Current streaks</span>
                  <span className="font-semibold text-gray-900">4 active</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Goals progress</span>
                  <span className="font-semibold text-orange-600">+12%</span>
                </div>
              </div>
            </div>

            {/* Motivation */}
            <div className="bg-gradient-to-r from-orange-500 to-red-500 p-6 rounded-xl text-white">
              <div className="text-center">
                <Trophy className="h-12 w-12 mx-auto mb-4 text-orange-100" />
                <h3 className="text-lg font-semibold mb-2">Keep It Up!</h3>
                <p className="text-orange-100 text-sm mb-4">
                  You're building amazing habits. Consistency is key to reaching your goals.
                </p>
                <div className="bg-white bg-opacity-20 rounded-lg p-3">
                  <p className="text-sm font-medium">"Success is the sum of small efforts repeated day in and day out."</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Habits;