import React, { useState } from 'react';
import { MessageSquare, Users, Heart, Share2, Search, Filter, Plus, Send, Image, Paperclip } from 'lucide-react';

const Community: React.FC = () => {
  const [activeTab, setActiveTab] = useState('feed');
  const [newPostText, setNewPostText] = useState('');

  const forumPosts = [
    {
      id: 1,
      author: 'Sarah Johnson',
      authorImage: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100',
      time: '2 hours ago',
      category: 'Progress',
      title: 'Finally hit my goal weight! 💪',
      content: 'After 6 months of consistent training and nutrition tracking, I\'ve reached my target of 65kg. The journey wasn\'t easy, but this community kept me motivated every single day. Thank you all!',
      image: 'https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=400',
      likes: 127,
      comments: 23,
      shares: 8,
      tags: ['weight-loss', 'motivation', 'success-story']
    },
    {
      id: 2,
      author: 'Mike Chen',
      authorImage: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100',
      time: '4 hours ago',
      category: 'Question',
      title: 'Best pre-workout meal timing?',
      content: 'I\'ve been experimenting with different meal timings before my workouts. What works best for you? Currently eating 2 hours before but wondering if I should adjust.',
      likes: 42,
      comments: 18,
      shares: 3,
      tags: ['nutrition', 'pre-workout', 'timing']
    },
    {
      id: 3,
      author: 'Emma Davis',
      authorImage: 'https://images.pexels.com/photos/1065084/pexels-photo-1065084.jpeg?auto=compress&cs=tinysrgb&w=100',
      time: '6 hours ago',
      category: 'Workout',
      title: 'New HIIT routine - who wants to try it?',
      content: 'Just created this amazing 20-minute HIIT workout that targets the whole body. Perfect for busy schedules! Let me know if you want me to share the details.',
      likes: 89,
      comments: 34,
      shares: 15,
      tags: ['hiit', 'workout', 'routine']
    }
  ];

  const challenges = [
    {
      id: 1,
      name: '30-Day Squat Challenge',
      participants: 1247,
      daysLeft: 12,
      difficulty: 'Beginner',
      description: 'Build stronger legs with progressive squat training',
      progress: 60
    },
    {
      id: 2,
      name: 'Hydration Hero March',
      participants: 892,
      daysLeft: 8,
      difficulty: 'Easy',
      description: 'Drink 8 glasses of water daily for the entire month',
      progress: 75
    },
    {
      id: 3,
      name: 'No-Sugar April Prep',
      participants: 634,
      daysLeft: 18,
      difficulty: 'Hard',
      description: 'Eliminate added sugars from your diet',
      progress: 25
    }
  ];

  const activeMembers = [
    { name: 'Alex Thompson', image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100', status: 'online' },
    { name: 'Jessica Brown', image: 'https://images.pexels.com/photos/1065084/pexels-photo-1065084.jpeg?auto=compress&cs=tinysrgb&w=100', status: 'online' },
    { name: 'David Wilson', image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100', status: 'away' },
    { name: 'Maria Garcia', image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100', status: 'online' }
  ];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Progress': return 'bg-green-100 text-green-800';
      case 'Question': return 'bg-blue-100 text-blue-800';
      case 'Workout': return 'bg-orange-100 text-orange-800';
      case 'Nutrition': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-800';
      case 'Beginner': return 'bg-blue-100 text-blue-800';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'Hard': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const renderFeed = () => (
    <div className="space-y-6">
      {/* Create Post */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div className="flex items-start space-x-4">
          <img
            src="https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100"
            alt="Your avatar"
            className="w-12 h-12 rounded-full object-cover"
          />
          <div className="flex-1">
            <textarea
              value={newPostText}
              onChange={(e) => setNewPostText(e.target.value)}
              placeholder="Share your fitness journey, ask questions, or inspire others..."
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none"
              rows={3}
            />
            <div className="flex items-center justify-between mt-4">
              <div className="flex items-center space-x-4">
                <button className="flex items-center space-x-2 text-gray-600 hover:text-orange-600 transition-colors">
                  <Image className="h-5 w-5" />
                  <span className="text-sm">Photo</span>
                </button>
                <button className="flex items-center space-x-2 text-gray-600 hover:text-orange-600 transition-colors">
                  <Paperclip className="h-5 w-5" />
                  <span className="text-sm">Attach</span>
                </button>
              </div>
              <button className="bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition-colors font-medium">
                Post
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Posts */}
      {forumPosts.map((post) => (
        <div key={post.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <img
                  src={post.authorImage}
                  alt={post.author}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h3 className="font-semibold text-gray-900">{post.author}</h3>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-500">{post.time}</span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(post.category)}`}>
                      {post.category}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            
            <h2 className="text-lg font-semibold text-gray-900 mb-3">{post.title}</h2>
            <p className="text-gray-700 mb-4 leading-relaxed">{post.content}</p>
            
            {post.image && (
              <img
                src={post.image}
                alt="Post content"
                className="w-full h-64 object-cover rounded-lg mb-4"
              />
            )}
            
            <div className="flex flex-wrap gap-2 mb-4">
              {post.tags.map((tag) => (
                <span key={tag} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                  #{tag}
                </span>
              ))}
            </div>
            
            <div className="flex items-center justify-between pt-4 border-t border-gray-100">
              <div className="flex items-center space-x-6">
                <button className="flex items-center space-x-2 text-gray-600 hover:text-red-500 transition-colors">
                  <Heart className="h-5 w-5" />
                  <span className="text-sm font-medium">{post.likes}</span>
                </button>
                <button className="flex items-center space-x-2 text-gray-600 hover:text-blue-500 transition-colors">
                  <MessageSquare className="h-5 w-5" />
                  <span className="text-sm font-medium">{post.comments}</span>
                </button>
                <button className="flex items-center space-x-2 text-gray-600 hover:text-orange-500 transition-colors">
                  <Share2 className="h-5 w-5" />
                  <span className="text-sm font-medium">{post.shares}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  const renderChallenges = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Community Challenges</h2>
        <p className="text-gray-600">Join others in fitness challenges and stay motivated together</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {challenges.map((challenge) => (
          <div key={challenge.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">{challenge.name}</h3>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(challenge.difficulty)}`}>
                {challenge.difficulty}
              </span>
            </div>
            
            <p className="text-gray-600 mb-4">{challenge.description}</p>
            
            <div className="space-y-3 mb-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">Progress</span>
                <span className="font-medium text-gray-900">{challenge.progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-orange-500 to-red-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${challenge.progress}%` }}
                ></div>
              </div>
            </div>
            
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <Users className="h-4 w-4 text-gray-400" />
                <span className="text-sm text-gray-600">{challenge.participants.toLocaleString()} joined</span>
              </div>
              <span className="text-sm text-orange-600 font-medium">{challenge.daysLeft} days left</span>
            </div>
            
            <button className="w-full bg-orange-500 text-white py-2 px-4 rounded-lg hover:bg-orange-600 transition-colors font-medium">
              Join Challenge
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">FitForge Community</h1>
          <p className="text-gray-600">Connect with like-minded fitness enthusiasts, share your journey, and stay motivated</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Tabs */}
            <div className="bg-white p-1 rounded-xl shadow-sm border border-gray-100 mb-8 inline-flex">
              <button
                onClick={() => setActiveTab('feed')}
                className={`px-6 py-3 rounded-lg font-medium transition-all ${
                  activeTab === 'feed'
                    ? 'bg-orange-500 text-white shadow-sm'
                    : 'text-gray-600 hover:text-orange-600'
                }`}
              >
                <MessageSquare className="h-5 w-5 inline mr-2" />
                Feed
              </button>
              <button
                onClick={() => setActiveTab('challenges')}
                className={`px-6 py-3 rounded-lg font-medium transition-all ${
                  activeTab === 'challenges'
                    ? 'bg-orange-500 text-white shadow-sm'
                    : 'text-gray-600 hover:text-orange-600'
                }`}
              >
                <Users className="h-5 w-5 inline mr-2" />
                Challenges
              </button>
            </div>

            {/* Tab Content */}
            {activeTab === 'feed' && renderFeed()}
            {activeTab === 'challenges' && renderChallenges()}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Community Stats */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Community Stats</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Total Members</span>
                  <span className="font-semibold text-gray-900">50,247</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Active Today</span>
                  <span className="font-semibold text-green-600">3,892</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Posts This Week</span>
                  <span className="font-semibold text-gray-900">1,247</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Active Challenges</span>
                  <span className="font-semibold text-orange-600">12</span>
                </div>
              </div>
            </div>

            {/* Active Members */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Active Members</h3>
              <div className="space-y-3">
                {activeMembers.map((member, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="relative">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${
                        member.status === 'online' ? 'bg-green-500' : 'bg-yellow-500'
                      }`}></div>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">{member.name}</p>
                      <p className="text-xs text-gray-500 capitalize">{member.status}</p>
                    </div>
                    <button className="text-gray-400 hover:text-orange-600 transition-colors">
                      <MessageSquare className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button className="w-full text-left p-3 bg-gray-50 rounded-lg hover:bg-orange-50 hover:text-orange-600 transition-colors">
                  <Plus className="h-4 w-4 inline mr-2" />
                  Start New Topic
                </button>
                <button className="w-full text-left p-3 bg-gray-50 rounded-lg hover:bg-orange-50 hover:text-orange-600 transition-colors">
                  <Search className="h-4 w-4 inline mr-2" />
                  Find Workout Buddy
                </button>
                <button className="w-full text-left p-3 bg-gray-50 rounded-lg hover:bg-orange-50 hover:text-orange-600 transition-colors">
                  <Users className="h-4 w-4 inline mr-2" />
                  Create Challenge
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Community;