import React, { useState } from 'react';
import { Play, Search, Filter, Bookmark, Clock, Target } from 'lucide-react';

const ExerciseLibrary: React.FC = () => {
  const [selectedMuscleGroup, setSelectedMuscleGroup] = useState('All');
  const [selectedEquipment, setSelectedEquipment] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const muscleGroups = ['All', 'Chest', 'Back', 'Shoulders', 'Arms', 'Core', 'Legs', 'Full Body'];
  const equipmentTypes = ['All', 'Bodyweight', 'Dumbbells', 'Barbell', 'Resistance Bands', 'Kettlebell', 'Machine'];

  const exercises = [
    {
      id: 1,
      name: 'Push-ups',
      muscleGroup: 'Chest',
      equipment: 'Bodyweight',
      difficulty: 'Beginner',
      duration: '3 sets x 12 reps',
      calories: 45,
      image: 'https://images.pexels.com/photos/416717/pexels-photo-416717.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'A fundamental upper body exercise that targets chest, shoulders, and triceps.',
      instructions: [
        'Start in a plank position with hands slightly wider than shoulders',
        'Lower your body until chest nearly touches the floor',
        'Push back up to starting position',
        'Keep your body in a straight line throughout'
      ]
    },
    {
      id: 2,
      name: 'Squats',
      muscleGroup: 'Legs',
      equipment: 'Bodyweight',
      difficulty: 'Beginner',
      duration: '3 sets x 15 reps',
      calories: 60,
      image: 'https://images.pexels.com/photos/7662736/pexels-photo-7662736.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Essential lower body compound movement targeting quads, glutes, and hamstrings.',
      instructions: [
        'Stand with feet shoulder-width apart',
        'Lower down as if sitting back into a chair',
        'Keep knees behind toes and chest up',
        'Push through heels to return to start'
      ]
    },
    {
      id: 3,
      name: 'Deadlifts',
      muscleGroup: 'Back',
      equipment: 'Barbell',
      difficulty: 'Intermediate',
      duration: '4 sets x 8 reps',
      calories: 85,
      image: 'https://images.pexels.com/photos/1552249/pexels-photo-1552249.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'King of all exercises, working your entire posterior chain and core.',
      instructions: [
        'Stand with feet hip-width apart, bar over mid-foot',
        'Hinge at hips and knees to grip the bar',
        'Keep spine neutral and chest up',
        'Drive through heels to lift the bar'
      ]
    },
    {
      id: 4,
      name: 'Plank',
      muscleGroup: 'Core',
      equipment: 'Bodyweight',
      difficulty: 'Beginner',
      duration: '3 sets x 30-60 sec',
      calories: 25,
      image: 'https://images.pexels.com/photos/4056723/pexels-photo-4056723.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Isometric core exercise that builds stability and endurance.',
      instructions: [
        'Start in push-up position on forearms',
        'Keep body in straight line from head to heels',
        'Engage core and breathe normally',
        'Hold position for specified time'
      ]
    },
    {
      id: 5,
      name: 'Dumbbell Rows',
      muscleGroup: 'Back',
      equipment: 'Dumbbells',
      difficulty: 'Intermediate',
      duration: '3 sets x 10 reps',
      calories: 55,
      image: 'https://images.pexels.com/photos/3838389/pexels-photo-3838389.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Excellent pulling exercise for building back strength and improving posture.',
      instructions: [
        'Hinge at hips with dumbbell in one hand',
        'Support yourself with opposite hand on bench',
        'Pull elbow back, squeezing shoulder blade',
        'Lower with control to starting position'
      ]
    },
    {
      id: 6,
      name: 'Burpees',
      muscleGroup: 'Full Body',
      equipment: 'Bodyweight',
      difficulty: 'Advanced',
      duration: '3 sets x 8 reps',
      calories: 90,
      image: 'https://images.pexels.com/photos/4162449/pexels-photo-4162449.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'High-intensity full-body exercise combining strength and cardio.',
      instructions: [
        'Start standing, then squat down and place hands on floor',
        'Jump feet back into push-up position',
        'Perform a push-up, then jump feet back to squat',
        'Explode up with arms overhead'
      ]
    }
  ];

  const filteredExercises = exercises.filter(exercise => {
    const matchesMuscleGroup = selectedMuscleGroup === 'All' || exercise.muscleGroup === selectedMuscleGroup;
    const matchesEquipment = selectedEquipment === 'All' || exercise.equipment === selectedEquipment;
    const matchesSearch = exercise.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesMuscleGroup && matchesEquipment && matchesSearch;
  });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-100 text-green-800';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'Advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Exercise Library</h1>
          <p className="text-gray-600">Discover hundreds of exercises with detailed instructions and video demonstrations</p>
        </div>

        {/* Filters */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
          <div className="space-y-4">
            {/* Search */}
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search exercises..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>

            {/* Filter Buttons */}
            <div className="space-y-4">
              {/* Muscle Groups */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Muscle Groups</label>
                <div className="flex flex-wrap gap-2">
                  {muscleGroups.map((group) => (
                    <button
                      key={group}
                      onClick={() => setSelectedMuscleGroup(group)}
                      className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                        selectedMuscleGroup === group
                          ? 'bg-orange-500 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-orange-50 hover:text-orange-600'
                      }`}
                    >
                      {group}
                    </button>
                  ))}
                </div>
              </div>

              {/* Equipment */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Equipment</label>
                <div className="flex flex-wrap gap-2">
                  {equipmentTypes.map((equipment) => (
                    <button
                      key={equipment}
                      onClick={() => setSelectedEquipment(equipment)}
                      className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                        selectedEquipment === equipment
                          ? 'bg-orange-500 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-orange-50 hover:text-orange-600'
                      }`}
                    >
                      {equipment}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Exercise Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {filteredExercises.map((exercise) => (
            <div
              key={exercise.id}
              className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-300 group"
            >
              {/* Image */}
              <div className="relative h-48 bg-gray-200 overflow-hidden">
                <img
                  src={exercise.image}
                  alt={exercise.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button className="bg-white bg-opacity-90 p-3 rounded-full hover:bg-opacity-100 transition-all duration-200">
                    <Play className="h-6 w-6 text-orange-600" />
                  </button>
                </div>
                <div className="absolute top-3 right-3">
                  <button className="bg-white bg-opacity-90 p-2 rounded-full hover:bg-opacity-100 transition-all duration-200">
                    <Bookmark className="h-4 w-4 text-gray-600" />
                  </button>
                </div>
                <span className={`absolute top-3 left-3 px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(exercise.difficulty)}`}>
                  {exercise.difficulty}
                </span>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-orange-600">{exercise.muscleGroup}</span>
                  <span className="text-sm text-gray-500">{exercise.equipment}</span>
                </div>

                <h3 className="text-lg font-semibold text-gray-900 mb-2">{exercise.name}</h3>
                <p className="text-gray-600 text-sm mb-4">{exercise.description}</p>

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4 text-gray-400" />
                      <span className="text-sm text-gray-600">{exercise.duration}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Target className="h-4 w-4 text-gray-400" />
                      <span className="text-sm text-gray-600">{exercise.calories} cal</span>
                    </div>
                  </div>
                </div>

                {/* Instructions Preview */}
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-900 mb-2">Instructions:</h4>
                  <ol className="text-sm text-gray-600 space-y-1">
                    {exercise.instructions.slice(0, 2).map((instruction, index) => (
                      <li key={index} className="flex">
                        <span className="text-orange-500 mr-2">{index + 1}.</span>
                        <span>{instruction}</span>
                      </li>
                    ))}
                    {exercise.instructions.length > 2 && (
                      <li className="text-gray-400">+ {exercise.instructions.length - 2} more steps...</li>
                    )}
                  </ol>
                </div>

                <button className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-2 px-4 rounded-lg text-sm font-medium hover:from-orange-600 hover:to-red-600 transition-all duration-200">
                  View Full Exercise
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredExercises.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Search className="h-12 w-12 mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No exercises found</h3>
            <p className="text-gray-600 mb-4">Try adjusting your search or filter criteria</p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedMuscleGroup('All');
                setSelectedEquipment('All');
              }}
              className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ExerciseLibrary;