import React, { useState } from 'react';
import { Plus, CreditCard, Users, Calendar, Star, CreditCard as Edit, Trash2, CheckCircle } from 'lucide-react';

export const SubscriptionPlans: React.FC = () => {
  const [activeTab, setActiveTab] = useState('plans');

  const subscriptionPlans = [
    {
      id: 1,
      name: 'Basic Plan',
      price: 120,
      duration: 'per day',
      description: 'Perfect for students with essential meals',
      features: [
        '2 Meals per day (Lunch & Dinner)',
        'Basic menu items',
        'No customization',
        'Standard portion size'
      ],
      subscribers: 156,
      revenue: 18720,
      popular: false,
      color: 'blue'
    },
    {
      id: 2,
      name: 'Premium Plan',
      price: 300,
      duration: 'per day',
      description: 'Most popular choice for working professionals',
      features: [
        '3 Meals per day (Breakfast, Lunch & Dinner)',
        'Premium menu items',
        'Limited customization',
        'Large portion size',
        'Weekend special meals'
      ],
      subscribers: 89,
      revenue: 26700,
      popular: true,
      color: 'orange'
    },
    {
      id: 3,
      name: 'Executive Plan',
      price: 450,
      duration: 'per day',
      description: 'Premium experience with full customization',
      features: [
        '4 Meals per day (includes evening snacks)',
        'Gourmet menu items',
        'Full customization',
        'Extra large portions',
        'Priority service',
        'Special dietary requirements'
      ],
      subscribers: 34,
      revenue: 15300,
      popular: false,
      color: 'purple'
    }
  ];

  const activeSubscriptions = [
    {
      id: 1,
      member: 'Rahul Sharma',
      plan: 'Premium Plan',
      startDate: '2024-01-01',
      endDate: '2024-01-31',
      status: 'active',
      amount: 9000,
      mealsConsumed: 45,
      totalMeals: 93
    },
    {
      id: 2,
      member: 'Priya Patel',
      plan: 'Basic Plan',
      startDate: '2024-01-15',
      endDate: '2024-02-14',
      status: 'active',
      amount: 3600,
      mealsConsumed: 18,
      totalMeals: 62
    },
    {
      id: 3,
      member: 'Amit Kumar',
      plan: 'Executive Plan',
      startDate: '2024-01-10',
      endDate: '2024-02-09',
      status: 'expiring',
      amount: 13500,
      mealsConsumed: 68,
      totalMeals: 124
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'expiring':
        return 'bg-yellow-100 text-yellow-800';
      case 'expired':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getPlanColor = (color: string) => {
    switch (color) {
      case 'blue':
        return 'from-blue-600 to-blue-700';
      case 'orange':
        return 'from-orange-600 to-red-600';
      case 'purple':
        return 'from-purple-600 to-purple-700';
      default:
        return 'from-gray-600 to-gray-700';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Subscription Plans</h1>
          <p className="text-gray-600 mt-1">Manage subscription plans and active memberships</p>
        </div>
        <button className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
          <Plus className="w-4 h-4" />
          <span>Create Plan</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-1">
        <div className="flex space-x-1">
          <button
            onClick={() => setActiveTab('plans')}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'plans'
                ? 'bg-orange-100 text-orange-700'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Subscription Plans
          </button>
          <button
            onClick={() => setActiveTab('active')}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'active'
                ? 'bg-orange-100 text-orange-700'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Active Subscriptions
          </button>
        </div>
      </div>

      {activeTab === 'plans' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {subscriptionPlans.map((plan) => (
            <div key={plan.id} className={`bg-white rounded-xl shadow-sm border-2 overflow-hidden hover:shadow-md transition-shadow duration-200 ${
              plan.popular ? 'border-orange-200 ring-2 ring-orange-100' : 'border-gray-200'
            }`}>
              {plan.popular && (
                <div className="bg-gradient-to-r from-orange-600 to-red-600 text-white text-center py-2">
                  <span className="text-sm font-medium">Most Popular</span>
                </div>
              )}
              
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 bg-gradient-to-br ${getPlanColor(plan.color)} rounded-lg flex items-center justify-center`}>
                    <CreditCard className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex items-center space-x-1">
                    <button className="p-1 text-gray-400 hover:text-orange-600 hover:bg-orange-50 rounded transition-colors">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button className="p-1 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <p className="text-gray-600 text-sm mb-4">{plan.description}</p>

                <div className="mb-6">
                  <div className="flex items-baseline space-x-1">
                    <span className="text-3xl font-bold text-gray-900">₹{plan.price}</span>
                    <span className="text-gray-600 text-sm">{plan.duration}</span>
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  {plan.features.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                      <span className="text-sm text-gray-600">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-gray-200 pt-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-1">
                      <Users className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-600">{plan.subscribers} subscribers</span>
                    </div>
                    <span className="text-sm font-medium text-gray-900">₹{plan.revenue.toLocaleString()}</span>
                  </div>
                  <button className={`w-full py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
                    plan.popular
                      ? 'bg-orange-600 hover:bg-orange-700 text-white'
                      : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                  }`}>
                    Manage Plan
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'active' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left py-3 px-6 font-medium text-gray-900">Member</th>
                  <th className="text-left py-3 px-6 font-medium text-gray-900">Plan</th>
                  <th className="text-left py-3 px-6 font-medium text-gray-900">Duration</th>
                  <th className="text-left py-3 px-6 font-medium text-gray-900">Progress</th>
                  <th className="text-left py-3 px-6 font-medium text-gray-900">Amount</th>
                  <th className="text-left py-3 px-6 font-medium text-gray-900">Status</th>
                  <th className="text-left py-3 px-6 font-medium text-gray-900">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {activeSubscriptions.map((subscription) => (
                  <tr key={subscription.id} className="hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-6">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-gradient-to-br from-orange-600 to-red-600 rounded-full flex items-center justify-center">
                          <Users className="w-4 h-4 text-white" />
                        </div>
                        <span className="font-medium text-gray-900">{subscription.member}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-gray-900">{subscription.plan}</td>
                    <td className="py-4 px-6">
                      <div className="text-sm text-gray-600">
                        <div className="flex items-center space-x-1">
                          <Calendar className="w-4 h-4" />
                          <span>{new Date(subscription.startDate).toLocaleDateString()} - {new Date(subscription.endDate).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Meals consumed</span>
                          <span className="font-medium">{subscription.mealsConsumed}/{subscription.totalMeals}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-orange-600 h-2 rounded-full" 
                            style={{ width: `${(subscription.mealsConsumed / subscription.totalMeals) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className="font-medium text-gray-900">₹{subscription.amount.toLocaleString()}</span>
                    </td>
                    <td className="py-4 px-6">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(subscription.status)}`}>
                        {subscription.status.charAt(0).toUpperCase() + subscription.status.slice(1)}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center space-x-2">
                        <button className="text-orange-600 hover:text-orange-700 text-sm font-medium">
                          View
                        </button>
                        <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                          Extend
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};