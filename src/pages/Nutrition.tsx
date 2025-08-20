import React, { useState } from 'react';
import { Plus, Search, Camera, Utensils, Target, TrendingUp, Book, Calculator } from 'lucide-react';

const Nutrition: React.FC = () => {
  const [activeTab, setActiveTab] = useState('tracker');

  const todayStats = {
    calories: { consumed: 1650, target: 2200, remaining: 550 },
    protein: { consumed: 85, target: 140, unit: 'g' },
    carbs: { consumed: 180, target: 220, unit: 'g' },
    fat: { consumed: 65, target: 75, unit: 'g' },
    water: { consumed: 6, target: 8, unit: 'glasses' }
  };

  const recentMeals = [
    {
      name: 'Greek Yogurt Bowl',
      time: 'Breakfast - 8:30 AM',
      calories: 350,
      protein: 20,
      carbs: 45,
      fat: 8,
      image: 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      name: 'Chicken Salad',
      time: 'Lunch - 12:45 PM',
      calories: 480,
      protein: 35,
      carbs: 25,
      fat: 22,
      image: 'https://images.pexels.com/photos/1059905/pexels-photo-1059905.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      name: 'Protein Shake',
      time: 'Snack - 3:30 PM',
      calories: 280,
      protein: 25,
      carbs: 15,
      fat: 8,
      image: 'https://images.pexels.com/photos/1346347/pexels-photo-1346347.jpeg?auto=compress&cs=tinysrgb&w=300'
    }
  ];

  const mealPlans = [
    {
      name: 'High Protein Power',
      duration: '7 days',
      calories: '2200 kcal/day',
      protein: '150g/day',
      image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Perfect for muscle building and athletic performance'
    },
    {
      name: 'Mediterranean Lifestyle',
      duration: '14 days',
      calories: '1800 kcal/day',
      protein: '120g/day',
      image: 'https://images.pexels.com/photos/1640772/pexels-photo-1640772.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Heart-healthy eating with fresh, whole foods'
    },
    {
      name: 'Plant-Based Energy',
      duration: '10 days',
      calories: '2000 kcal/day',
      protein: '100g/day',
      image: 'https://images.pexels.com/photos/1640771/pexels-photo-1640771.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Nutrient-rich plant foods for sustained energy'
    }
  ];

  const nutritionTips = [
    {
      title: 'Meal Prep Success',
      excerpt: 'Prepare your meals in advance to stay on track with your nutrition goals...',
      readTime: '5 min read',
      image: 'https://images.pexels.com/photos/1640773/pexels-photo-1640773.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      title: 'Hydration Importance',
      excerpt: 'Why drinking enough water is crucial for your fitness and health...',
      readTime: '3 min read',
      image: 'https://images.pexels.com/photos/416778/pexels-photo-416778.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      title: 'Post-Workout Nutrition',
      excerpt: 'What to eat after your workout for optimal recovery and results...',
      readTime: '4 min read',
      image: 'https://images.pexels.com/photos/1640774/pexels-photo-1640774.jpeg?auto=compress&cs=tinysrgb&w=300'
    }
  ];

  const getProgressColor = (percentage: number) => {
    if (percentage >= 90) return 'bg-green-500';
    if (percentage >= 70) return 'bg-yellow-500';
    return 'bg-orange-500';
  };

  const renderTracker = () => (
    <div className="space-y-8">
      {/* Daily Overview */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Today's Nutrition</h2>
          <span className="text-sm text-gray-500">March 15, 2025</span>
        </div>

        {/* Calorie Overview */}
        <div className="bg-gradient-to-r from-orange-50 to-red-50 p-6 rounded-lg border border-orange-100 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Calories</h3>
              <p className="text-gray-600">{todayStats.calories.remaining} remaining</p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-orange-600">
                {todayStats.calories.consumed}
              </div>
              <div className="text-sm text-gray-500">of {todayStats.calories.target}</div>
            </div>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-orange-500 to-red-500 h-2 rounded-full"
              style={{ width: `${(todayStats.calories.consumed / todayStats.calories.target) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Macros */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {['protein', 'carbs', 'fat'].map((macro) => {
            const data = todayStats[macro as keyof typeof todayStats] as any;
            const percentage = (data.consumed / data.target) * 100;
            return (
              <div key={macro} className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700 capitalize">{macro}</span>
                  <span className="text-sm text-gray-500">{data.unit}</span>
                </div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-lg font-semibold text-gray-900">{data.consumed}</span>
                  <span className="text-sm text-gray-500">of {data.target}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-1.5">
                  <div
                    className={`h-1.5 rounded-full ${getProgressColor(percentage)}`}
                    style={{ width: `${Math.min(percentage, 100)}%` }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Add Food */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Log Food</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-orange-500 hover:bg-orange-50 transition-colors flex items-center justify-center space-x-2">
            <Search className="h-5 w-5 text-gray-400" />
            <span className="text-gray-600">Search Food</span>
          </button>
          <button className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-orange-500 hover:bg-orange-50 transition-colors flex items-center justify-center space-x-2">
            <Camera className="h-5 w-5 text-gray-400" />
            <span className="text-gray-600">Scan Barcode</span>
          </button>
          <button className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-orange-500 hover:bg-orange-50 transition-colors flex items-center justify-center space-x-2">
            <Plus className="h-5 w-5 text-gray-400" />
            <span className="text-gray-600">Quick Add</span>
          </button>
        </div>
      </div>

      {/* Recent Meals */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Meals</h2>
        <div className="space-y-4">
          {recentMeals.map((meal, index) => (
            <div key={index} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <img
                src={meal.image}
                alt={meal.name}
                className="w-16 h-16 object-cover rounded-lg"
              />
              <div className="flex-1">
                <h3 className="font-medium text-gray-900">{meal.name}</h3>
                <p className="text-sm text-gray-500">{meal.time}</p>
              </div>
              <div className="text-right">
                <div className="font-semibold text-gray-900">{meal.calories} cal</div>
                <div className="text-sm text-gray-500">
                  P:{meal.protein}g C:{meal.carbs}g F:{meal.fat}g
                </div>
              </div>
              <button className="text-orange-600 hover:text-orange-700 p-2">
                <Plus className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderMealPlans = () => (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Meal Plans</h2>
        <p className="text-gray-600">Expert-designed meal plans tailored to your goals</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {mealPlans.map((plan, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
            <img
              src={plan.image}
              alt={plan.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{plan.name}</h3>
              <p className="text-gray-600 text-sm mb-4">{plan.description}</p>
              <div className="space-y-2 mb-4">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500">Duration:</span>
                  <span className="text-sm font-medium">{plan.duration}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500">Daily Calories:</span>
                  <span className="text-sm font-medium">{plan.calories}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500">Daily Protein:</span>
                  <span className="text-sm font-medium">{plan.protein}</span>
                </div>
              </div>
              <button className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-2 px-4 rounded-lg hover:from-orange-600 hover:to-red-600 transition-all">
                Start Plan
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderNutritionGuides = () => (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Nutrition Guides</h2>
        <p className="text-gray-600">Learn the fundamentals of healthy eating and nutrition</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {nutritionTips.map((tip, index) => (
          <article key={index} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
            <img
              src={tip.image}
              alt={tip.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{tip.title}</h3>
              <p className="text-gray-600 text-sm mb-4">{tip.excerpt}</p>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">{tip.readTime}</span>
                <button className="text-orange-600 hover:text-orange-700 font-medium text-sm">
                  Read More
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Nutrition Center</h1>
          <p className="text-gray-600">Track your nutrition, discover meal plans, and learn healthy eating habits</p>
        </div>

        {/* Tabs */}
        <div className="bg-white p-1 rounded-xl shadow-sm border border-gray-100 mb-8 inline-flex">
          <button
            onClick={() => setActiveTab('tracker')}
            className={`px-6 py-3 rounded-lg font-medium transition-all ${
              activeTab === 'tracker'
                ? 'bg-orange-500 text-white shadow-sm'
                : 'text-gray-600 hover:text-orange-600'
            }`}
          >
            <Calculator className="h-5 w-5 inline mr-2" />
            Food Tracker
          </button>
          <button
            onClick={() => setActiveTab('plans')}
            className={`px-6 py-3 rounded-lg font-medium transition-all ${
              activeTab === 'plans'
                ? 'bg-orange-500 text-white shadow-sm'
                : 'text-gray-600 hover:text-orange-600'
            }`}
          >
            <Utensils className="h-5 w-5 inline mr-2" />
            Meal Plans
          </button>
          <button
            onClick={() => setActiveTab('guides')}
            className={`px-6 py-3 rounded-lg font-medium transition-all ${
              activeTab === 'guides'
                ? 'bg-orange-500 text-white shadow-sm'
                : 'text-gray-600 hover:text-orange-600'
            }`}
          >
            <Book className="h-5 w-5 inline mr-2" />
            Nutrition Guides
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === 'tracker' && renderTracker()}
        {activeTab === 'plans' && renderMealPlans()}
        {activeTab === 'guides' && renderNutritionGuides()}
      </div>
    </div>
  );
};

export default Nutrition;