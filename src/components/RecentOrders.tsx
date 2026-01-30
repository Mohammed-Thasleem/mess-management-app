import React from 'react';
import { User, Clock, CheckCircle, AlertCircle } from 'lucide-react';

export const RecentOrders: React.FC = () => {
  const orders = [
    {
      id: 1,
      member: 'Rahul Sharma',
      meal: 'Lunch Combo',
      time: '12:30 PM',
      status: 'completed',
      amount: 120,
      type: 'subscription'
    },
    {
      id: 2,
      member: 'Priya Patel',
      meal: 'Breakfast Special',
      time: '8:15 AM',
      status: 'completed',
      amount: 80,
      type: 'individual'
    },
    {
      id: 3,
      member: 'Tech Team (Bulk)',
      meal: 'Evening Snacks',
      time: '4:45 PM',
      status: 'preparing',
      amount: 1200,
      type: 'bulk'
    },
    {
      id: 4,
      member: 'Amit Kumar',
      meal: 'Dinner Deluxe',
      time: '7:20 PM',
      status: 'pending',
      amount: 150,
      type: 'subscription'
    },
    {
      id: 5,
      member: 'Marketing Team (Bulk)',
      meal: 'Lunch Combo',
      time: '1:00 PM',
      status: 'completed',
      amount: 2400,
      type: 'bulk'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'preparing':
        return 'bg-yellow-100 text-yellow-800';
      case 'pending':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4" />;
      case 'preparing':
        return <Clock className="w-4 h-4" />;
      case 'pending':
        return <AlertCircle className="w-4 h-4" />;
      default:
        return <AlertCircle className="w-4 h-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'bulk':
        return 'bg-purple-100 text-purple-800';
      case 'subscription':
        return 'bg-blue-100 text-blue-800';
      case 'individual':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Orders</h2>
      
      <div className="space-y-4">
        {orders.map((order) => (
          <div key={order.id} className="flex items-center space-x-4 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-600 to-red-600 rounded-full flex items-center justify-center">
              <User className="w-5 h-5 text-white" />
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2 mb-1">
                <p className="text-sm font-medium text-gray-900 truncate">{order.member}</p>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(order.type)}`}>
                  {order.type}
                </span>
              </div>
              <p className="text-sm text-gray-600">{order.meal} • {order.time}</p>
            </div>
            
            <div className="flex items-center space-x-3">
              <span className="text-sm font-medium text-gray-900">₹{order.amount}</span>
              <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                {getStatusIcon(order.status)}
                <span className="capitalize">{order.status}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <button className="w-full mt-4 text-sm text-orange-600 hover:text-orange-700 font-medium">
        View all orders
      </button>
    </div>
  );
};