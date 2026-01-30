import React, { useState } from 'react';
import { Plus, ShoppingCart, Users, Calendar, Clock, CheckCircle, AlertTriangle, Package } from 'lucide-react';

export const BulkOrders: React.FC = () => {
  const [activeTab, setActiveTab] = useState('orders');

  const bulkOrders = [
    {
      id: 1,
      organization: 'Tech Solutions Pvt Ltd',
      contact: 'Rajesh Kumar',
      phone: '+91 98765 43210',
      email: 'rajesh@techsolutions.com',
      orderDate: '2024-01-16',
      deliveryDate: '2024-01-17',
      deliveryTime: '12:30 PM',
      quantity: 50,
      items: [
        { name: 'Lunch Combo', quantity: 50, price: 120 },
        { name: 'Beverages', quantity: 50, price: 30 }
      ],
      totalAmount: 7500,
      status: 'confirmed',
      specialRequests: 'Vegetarian meals only, no onion/garlic'
    },
    {
      id: 2,
      organization: 'Marketing Agency',
      contact: 'Priya Sharma',
      phone: '+91 87654 32109',
      email: 'priya@marketingagency.com',
      orderDate: '2024-01-15',
      deliveryDate: '2024-01-16',
      deliveryTime: '1:00 PM',
      quantity: 25,
      items: [
        { name: 'Executive Lunch', quantity: 25, price: 180 },
        { name: 'Dessert', quantity: 25, price: 50 }
      ],
      totalAmount: 5750,
      status: 'preparing',
      specialRequests: 'Include extra desserts'
    },
    {
      id: 3,
      organization: 'University Event',
      contact: 'Dr. Amit Patel',
      phone: '+91 76543 21098',
      email: 'amit@university.edu',
      orderDate: '2024-01-14',
      deliveryDate: '2024-01-18',
      deliveryTime: '11:00 AM',
      quantity: 200,
      items: [
        { name: 'Breakfast Package', quantity: 200, price: 80 },
        { name: 'Tea/Coffee', quantity: 200, price: 20 }
      ],
      totalAmount: 20000,
      status: 'pending',
      specialRequests: 'Setup required at venue'
    }
  ];

  const bulkTemplates = [
    {
      id: 1,
      name: 'Corporate Lunch Package',
      description: 'Perfect for office meetings and corporate events',
      minQuantity: 20,
      items: [
        { name: 'Rice/Chapati', included: true },
        { name: 'Dal/Curry', included: true },
        { name: 'Vegetable', included: true },
        { name: 'Salad', included: true },
        { name: 'Dessert', included: false },
        { name: 'Beverages', included: false }
      ],
      basePrice: 150,
      popular: true
    },
    {
      id: 2,
      name: 'Event Breakfast Special',
      description: 'Ideal for morning events and conferences',
      minQuantity: 30,
      items: [
        { name: 'Idli/Dosa', included: true },
        { name: 'Sambar/Chutney', included: true },
        { name: 'Tea/Coffee', included: true },
        { name: 'Fruits', included: true },
        { name: 'Juice', included: false }
      ],
      basePrice: 100,
      popular: false
    },
    {
      id: 3,
      name: 'Party Snacks Combo',
      description: 'Great for evening parties and celebrations',
      minQuantity: 15,
      items: [
        { name: 'Samosa/Pakora', included: true },
        { name: 'Sandwich', included: true },
        { name: 'Tea/Coffee', included: true },
        { name: 'Sweets', included: false },
        { name: 'Cold Drinks', included: false }
      ],
      basePrice: 80,
      popular: false
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800';
      case 'preparing':
        return 'bg-blue-100 text-blue-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'delivered':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <CheckCircle className="w-4 h-4" />;
      case 'preparing':
        return <Clock className="w-4 h-4" />;
      case 'pending':
        return <AlertTriangle className="w-4 h-4" />;
      case 'delivered':
        return <Package className="w-4 h-4" />;
      default:
        return <AlertTriangle className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Bulk Orders</h1>
          <p className="text-gray-600 mt-1">Manage bulk orders for organizations and events</p>
        </div>
        <button className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
          <Plus className="w-4 h-4" />
          <span>New Bulk Order</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-1">
        <div className="flex space-x-1">
          <button
            onClick={() => setActiveTab('orders')}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'orders'
                ? 'bg-orange-100 text-orange-700'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Active Orders
          </button>
          <button
            onClick={() => setActiveTab('templates')}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'templates'
                ? 'bg-orange-100 text-orange-700'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Bulk Templates
          </button>
        </div>
      </div>

      {activeTab === 'orders' && (
        <div className="space-y-6">
          {bulkOrders.map((order) => (
            <div key={order.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-purple-700 rounded-lg flex items-center justify-center">
                    <ShoppingCart className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{order.organization}</h3>
                    <p className="text-sm text-gray-600">Order #{order.id} • {order.contact}</p>
                  </div>
                </div>
                <div className={`flex items-center space-x-1 px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
                  {getStatusIcon(order.status)}
                  <span className="capitalize">{order.status}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500">Delivery Date</p>
                    <p className="text-sm font-medium text-gray-900">{new Date(order.deliveryDate).toLocaleDateString()}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4 text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500">Delivery Time</p>
                    <p className="text-sm font-medium text-gray-900">{order.deliveryTime}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="w-4 h-4 text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500">Quantity</p>
                    <p className="text-sm font-medium text-gray-900">{order.quantity} people</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Package className="w-4 h-4 text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500">Total Amount</p>
                    <p className="text-sm font-medium text-gray-900">₹{order.totalAmount.toLocaleString()}</p>
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="text-sm font-medium text-gray-900 mb-2">Order Items</h4>
                    <div className="space-y-1">
                      {order.items.map((item, index) => (
                        <div key={index} className="flex justify-between text-sm">
                          <span className="text-gray-600">{item.name} x {item.quantity}</span>
                          <span className="font-medium text-gray-900">₹{(item.quantity * item.price).toLocaleString()}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-gray-900 mb-2">Contact Information</h4>
                    <div className="space-y-1 text-sm text-gray-600">
                      <p>📞 {order.phone}</p>
                      <p>✉️ {order.email}</p>
                      {order.specialRequests && (
                        <div className="mt-2">
                          <p className="font-medium text-gray-900">Special Requests:</p>
                          <p className="text-gray-600">{order.specialRequests}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-gray-200 flex space-x-2">
                <button className="flex-1 bg-orange-50 hover:bg-orange-100 text-orange-600 py-2 px-4 rounded-lg transition-colors text-sm font-medium">
                  View Details
                </button>
                {order.status === 'pending' && (
                  <button className="flex-1 bg-green-50 hover:bg-green-100 text-green-600 py-2 px-4 rounded-lg transition-colors text-sm font-medium">
                    Confirm Order
                  </button>
                )}
                {order.status === 'confirmed' && (
                  <button className="flex-1 bg-blue-50 hover:bg-blue-100 text-blue-600 py-2 px-4 rounded-lg transition-colors text-sm font-medium">
                    Start Preparation
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'templates' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {bulkTemplates.map((template) => (
            <div key={template.id} className={`bg-white rounded-xl shadow-sm border-2 overflow-hidden hover:shadow-md transition-shadow duration-200 ${
              template.popular ? 'border-orange-200 ring-2 ring-orange-100' : 'border-gray-200'
            }`}>
              {template.popular && (
                <div className="bg-gradient-to-r from-orange-600 to-red-600 text-white text-center py-2">
                  <span className="text-sm font-medium">Most Popular</span>
                </div>
              )}
              
              <div className="p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-green-600 to-green-700 rounded-lg flex items-center justify-center">
                    <Package className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{template.name}</h3>
                    <p className="text-sm text-gray-600">Min. {template.minQuantity} orders</p>
                  </div>
                </div>

                <p className="text-sm text-gray-600 mb-4">{template.description}</p>

                <div className="space-y-2 mb-4">
                  <h4 className="text-sm font-medium text-gray-900">Included Items:</h4>
                  {template.items.map((item, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <CheckCircle className={`w-4 h-4 ${item.included ? 'text-green-500' : 'text-gray-300'}`} />
                      <span className={`text-sm ${item.included ? 'text-gray-900' : 'text-gray-500'}`}>
                        {item.name} {!item.included && '(Optional)'}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-gray-200 pt-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-gray-600">Base Price per person</span>
                    <span className="text-lg font-bold text-gray-900">₹{template.basePrice}</span>
                  </div>
                  <button className={`w-full py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
                    template.popular
                      ? 'bg-orange-600 hover:bg-orange-700 text-white'
                      : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                  }`}>
                    Use Template
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};