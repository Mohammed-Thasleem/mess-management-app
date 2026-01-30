import React from 'react';
import { 
  Users, 
  ChefHat, 
  DollarSign, 
  ShoppingCart, 
  TrendingUp,
  Calendar,
  Clock,
  Package
} from 'lucide-react';
import { StatsCard } from './StatsCard';
import { TodaysMeals } from './TodaysMeals';
import { RecentOrders } from './RecentOrders';
import { SubscriptionOverview } from './SubscriptionOverview';

export const Dashboard: React.FC = () => {
  const stats = [
    {
      title: 'Active Members',
      value: '342',
      change: '+18%',
      changeType: 'increase' as const,
      icon: Users,
      color: 'blue'
    },
    {
      title: 'Today\'s Orders',
      value: '156',
      change: '+12',
      changeType: 'increase' as const,
      icon: ShoppingCart,
      color: 'green'
    },
    {
      title: 'Monthly Revenue',
      value: '$28,450',
      change: '+15%',
      changeType: 'increase' as const,
      icon: DollarSign,
      color: 'yellow'
    },
    {
      title: 'Menu Items',
      value: '48',
      change: '+3',
      changeType: 'increase' as const,
      icon: ChefHat,
      color: 'orange'
    }
  ];

  const quickActions = [
    { title: 'Add New Meal', icon: ChefHat, color: 'orange' },
    { title: 'Create Bulk Order', icon: ShoppingCart, color: 'green' },
    { title: 'New Member', icon: Users, color: 'blue' },
    { title: 'Update Inventory', icon: Package, color: 'purple' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Welcome back! Here's what's happening in your mess today.</p>
        </div>
        <div className="flex items-center space-x-2 text-sm text-gray-500">
          <Calendar className="w-4 h-4" />
          <span>{new Date().toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <button
                key={index}
                className="flex items-center space-x-3 p-4 rounded-lg border border-gray-200 hover:border-orange-300 hover:bg-orange-50 transition-all duration-200 group"
              >
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center bg-${action.color}-100 group-hover:bg-${action.color}-200 transition-colors`}>
                  <Icon className={`w-5 h-5 text-${action.color}-600`} />
                </div>
                <span className="font-medium text-gray-700 group-hover:text-gray-900">
                  {action.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <TodaysMeals />
          <RecentOrders />
        </div>
        <div>
          <SubscriptionOverview />
        </div>
      </div>
    </div>
  );
};