import React from 'react';
import { Clock, Users, Star } from 'lucide-react';

export const TodaysMeals: React.FC = () => {
  const meals = [
    {
      id: 1,
      name: 'Breakfast Special',
      time: '7:00 AM - 10:00 AM',
      items: ['Idli Sambar', 'Upma', 'Coffee/Tea', 'Fruits'],
      orders: 89,
      rating: 4.5,
      status: 'active'
    },
    {
      id: 2,
      name: 'Lunch Combo',
      time: '12:00 PM - 3:00 PM',
      items: ['Rice', 'Dal', 'Vegetable Curry', 'Chapati', 'Pickle'],
      orders: 156,
      rating: 4.7,
      status: 'active'
    },
    {
      id: 3,
      name: 'Evening Snacks',
      time: '4:00 PM - 6:00 PM',
      items: ['Samosa', 'Tea/Coffee', 'Biscuits'],
      orders: 67,
      rating: 4.2,
      status: 'upcoming'
    },
    {
      id: 4,
      name: 'Dinner Deluxe',
      time: '7:00 PM - 10:00 PM',
      items: ['Rice', 'Chicken Curry', 'Vegetable', 'Chapati', 'Dessert'],
      orders: 134,
      rating: 4.6,
      status: 'upcoming'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'upcoming':
        return 'bg-blue-100 text-blue-800';
      case 'completed':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Today's Meals</h2>
      
      <div className="space-y-4">
        {meals.map((meal) => (
          <div key={meal.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-sm transition-shadow">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{meal.name}</h3>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Clock className="w-4 h-4" />
                  <span>{meal.time}</span>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(meal.status)}`}>
                  {meal.status.charAt(0).toUpperCase() + meal.status.slice(1)}
                </div>
              </div>
            </div>

            <div className="mb-3">
              <p className="text-sm text-gray-600 mb-1">Menu Items:</p>
              <div className="flex flex-wrap gap-1">
                {meal.items.map((item, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-orange-50 text-orange-700 text-xs rounded-full"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-1">
                  <Users className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-600">{meal.orders} orders</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                  <span className="text-sm text-gray-600">{meal.rating}</span>
                </div>
              </div>
              <button className="text-orange-600 hover:text-orange-700 text-sm font-medium">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};