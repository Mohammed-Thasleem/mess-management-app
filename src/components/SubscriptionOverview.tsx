import React from 'react';
import { CreditCard, Users, TrendingUp, Calendar } from 'lucide-react';

export const SubscriptionOverview: React.FC = () => {
  const subscriptionStats = [
    {
      plan: 'Basic Plan',
      subscribers: 156,
      revenue: 18720,
      color: 'bg-blue-100 text-blue-800'
    },
    {
      plan: 'Premium Plan',
      subscribers: 89,
      revenue: 26700,
      color: 'bg-purple-100 text-purple-800'
    },
    {
      plan: 'Executive Plan',
      subscribers: 34,
      revenue: 15300,
      color: 'bg-yellow-100 text-yellow-800'
    }
  ];

  const recentSubscriptions = [
    {
      id: 1,
      member: 'Anita Desai',
      plan: 'Premium Plan',
      startDate: '2024-01-15',
      status: 'active'
    },
    {
      id: 2,
      member: 'Vikram Singh',
      plan: 'Basic Plan',
      startDate: '2024-01-14',
      status: 'active'
    },
    {
      id: 3,
      member: 'Sneha Reddy',
      plan: 'Executive Plan',
      startDate: '2024-01-13',
      status: 'pending'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Subscription Stats */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center space-x-2 mb-4">
          <CreditCard className="w-5 h-5 text-orange-600" />
          <h2 className="text-xl font-semibold text-gray-900">Subscription Plans</h2>
        </div>
        
        <div className="space-y-4">
          {subscriptionStats.map((stat, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${stat.color}`}>
                  {stat.plan}
                </span>
                <div className="flex items-center space-x-1">
                  <TrendingUp className="w-4 h-4 text-green-500" />
                  <span className="text-sm text-green-600">+12%</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-1">
                  <Users className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-600">{stat.subscribers} subscribers</span>
                </div>
                <span className="text-sm font-medium text-gray-900">₹{stat.revenue.toLocaleString()}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Subscriptions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Subscriptions</h2>
        
        <div className="space-y-3">
          {recentSubscriptions.map((sub) => (
            <div key={sub.id} className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg">
              <div className="w-8 h-8 bg-gradient-to-br from-orange-600 to-red-600 rounded-full flex items-center justify-center">
                <Users className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">{sub.member}</p>
                <p className="text-xs text-gray-600">{sub.plan}</p>
              </div>
              <div className="text-right">
                <div className="flex items-center space-x-1 mb-1">
                  <Calendar className="w-3 h-3 text-gray-400" />
                  <span className="text-xs text-gray-600">
                    {new Date(sub.startDate).toLocaleDateString()}
                  </span>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  sub.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {sub.status}
                </span>
              </div>
            </div>
          ))}
        </div>
        
        <button className="w-full mt-4 text-sm text-orange-600 hover:text-orange-700 font-medium">
          View all subscriptions
        </button>
      </div>
    </div>
  );
};