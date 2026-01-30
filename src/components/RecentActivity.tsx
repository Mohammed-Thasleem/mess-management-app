import React from 'react';
import { 
  UserPlus, 
  CreditCard, 
  Wrench, 
  LogOut,
  Clock
} from 'lucide-react';

export const RecentActivity: React.FC = () => {
  const activities = [
    {
      id: 1,
      type: 'checkin',
      message: 'John Smith checked into Room 204',
      time: '2 hours ago',
      icon: UserPlus,
      color: 'text-green-600 bg-green-100'
    },
    {
      id: 2,
      type: 'payment',
      message: 'Payment received from Sarah Johnson',
      time: '4 hours ago',
      icon: CreditCard,
      color: 'text-blue-600 bg-blue-100'
    },
    {
      id: 3,
      type: 'maintenance',
      message: 'AC repair completed in Room 301',
      time: '6 hours ago',
      icon: Wrench,
      color: 'text-yellow-600 bg-yellow-100'
    },
    {
      id: 4,
      type: 'checkout',
      message: 'Mike Davis checked out of Room 105',
      time: '8 hours ago',
      icon: LogOut,
      color: 'text-red-600 bg-red-100'
    },
    {
      id: 5,
      type: 'payment',
      message: 'Late fee applied to Room 208',
      time: '1 day ago',
      icon: Clock,
      color: 'text-orange-600 bg-orange-100'
    }
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Activity</h2>
      
      <div className="space-y-4">
        {activities.map((activity) => {
          const Icon = activity.icon;
          return (
            <div key={activity.id} className="flex items-center space-x-3">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${activity.color}`}>
                <Icon className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {activity.message}
                </p>
                <p className="text-xs text-gray-500">{activity.time}</p>
              </div>
            </div>
          );
        })}
      </div>
      
      <button className="w-full mt-4 text-sm text-blue-600 hover:text-blue-700 font-medium">
        View all activity
      </button>
    </div>
  );
};