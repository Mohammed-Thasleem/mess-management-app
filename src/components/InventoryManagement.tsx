import React, { useState } from 'react';
import { Plus, Package, Search, Filter, AlertTriangle, CheckCircle, TrendingDown, CreditCard as Edit, Trash2 } from 'lucide-react';

export const InventoryManagement: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');

  const inventoryItems = [
    {
      id: 1,
      name: 'Basmati Rice',
      category: 'Grains',
      currentStock: 50,
      minStock: 20,
      maxStock: 100,
      unit: 'kg',
      costPerUnit: 80,
      supplier: 'Rice Traders Ltd',
      lastRestocked: '2024-01-10',
      expiryDate: '2024-06-15',
      status: 'in-stock'
    },
    {
      id: 2,
      name: 'Chicken (Fresh)',
      category: 'Meat',
      currentStock: 5,
      minStock: 10,
      maxStock: 30,
      unit: 'kg',
      costPerUnit: 250,
      supplier: 'Fresh Meat Co',
      lastRestocked: '2024-01-15',
      expiryDate: '2024-01-18',
      status: 'low-stock'
    },
    {
      id: 3,
      name: 'Onions',
      category: 'Vegetables',
      currentStock: 25,
      minStock: 15,
      maxStock: 50,
      unit: 'kg',
      costPerUnit: 30,
      supplier: 'Veggie Fresh',
      lastRestocked: '2024-01-14',
      expiryDate: '2024-01-25',
      status: 'in-stock'
    },
    {
      id: 4,
      name: 'Cooking Oil',
      category: 'Oils',
      currentStock: 2,
      minStock: 5,
      maxStock: 20,
      unit: 'liters',
      costPerUnit: 120,
      supplier: 'Oil Suppliers Inc',
      lastRestocked: '2024-01-08',
      expiryDate: '2024-08-20',
      status: 'critical'
    },
    {
      id: 5,
      name: 'Tomatoes',
      category: 'Vegetables',
      currentStock: 15,
      minStock: 10,
      maxStock: 40,
      unit: 'kg',
      costPerUnit: 40,
      supplier: 'Veggie Fresh',
      lastRestocked: '2024-01-16',
      expiryDate: '2024-01-20',
      status: 'in-stock'
    },
    {
      id: 6,
      name: 'Dal (Toor)',
      category: 'Pulses',
      currentStock: 30,
      minStock: 20,
      maxStock: 60,
      unit: 'kg',
      costPerUnit: 90,
      supplier: 'Pulse Traders',
      lastRestocked: '2024-01-12',
      expiryDate: '2024-12-31',
      status: 'in-stock'
    }
  ];

  const categories = ['all', 'Grains', 'Vegetables', 'Meat', 'Pulses', 'Oils', 'Spices'];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'in-stock':
        return 'bg-green-100 text-green-800';
      case 'low-stock':
        return 'bg-yellow-100 text-yellow-800';
      case 'critical':
        return 'bg-red-100 text-red-800';
      case 'out-of-stock':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'in-stock':
        return <CheckCircle className="w-4 h-4" />;
      case 'low-stock':
        return <AlertTriangle className="w-4 h-4" />;
      case 'critical':
        return <TrendingDown className="w-4 h-4" />;
      case 'out-of-stock':
        return <AlertTriangle className="w-4 h-4" />;
      default:
        return <AlertTriangle className="w-4 h-4" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Grains':
        return 'bg-yellow-100 text-yellow-800';
      case 'Vegetables':
        return 'bg-green-100 text-green-800';
      case 'Meat':
        return 'bg-red-100 text-red-800';
      case 'Pulses':
        return 'bg-orange-100 text-orange-800';
      case 'Oils':
        return 'bg-blue-100 text-blue-800';
      case 'Spices':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredItems = inventoryItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.supplier.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || item.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const lowStockItems = inventoryItems.filter(item => item.status === 'low-stock' || item.status === 'critical').length;
  const totalValue = inventoryItems.reduce((sum, item) => sum + (item.currentStock * item.costPerUnit), 0);
  const criticalItems = inventoryItems.filter(item => item.status === 'critical').length;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Inventory Management</h1>
          <p className="text-gray-600 mt-1">Track ingredients, supplies, and stock levels</p>
        </div>
        <button className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
          <Plus className="w-4 h-4" />
          <span>Add Item</span>
        </button>
      </div>

      {/* Inventory Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-yellow-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Low Stock Items</p>
              <p className="text-2xl font-bold text-gray-900">{lowStockItems}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <Package className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Inventory Value</p>
              <p className="text-2xl font-bold text-gray-900">₹{totalValue.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
              <TrendingDown className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Critical Items</p>
              <p className="text-2xl font-bold text-gray-900">{criticalItems}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search inventory items..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === 'all' ? 'All Categories' : category}
                </option>
              ))}
            </select>
          </div>
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-gray-600" />
            <span className="text-sm text-gray-600">{filteredItems.length} items found</span>
          </div>
        </div>
      </div>

      {/* Inventory Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left py-3 px-6 font-medium text-gray-900">Item</th>
                <th className="text-left py-3 px-6 font-medium text-gray-900">Category</th>
                <th className="text-left py-3 px-6 font-medium text-gray-900">Stock Level</th>
                <th className="text-left py-3 px-6 font-medium text-gray-900">Unit Cost</th>
                <th className="text-left py-3 px-6 font-medium text-gray-900">Supplier</th>
                <th className="text-left py-3 px-6 font-medium text-gray-900">Expiry</th>
                <th className="text-left py-3 px-6 font-medium text-gray-900">Status</th>
                <th className="text-left py-3 px-6 font-medium text-gray-900">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredItems.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-gradient-to-br from-orange-600 to-red-600 rounded-lg flex items-center justify-center">
                        <Package className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">{item.name}</div>
                        <div className="text-sm text-gray-500">Last restocked: {new Date(item.lastRestocked).toLocaleDateString()}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(item.category)}`}>
                      {item.category}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span className="font-medium text-gray-900">{item.currentStock} {item.unit}</span>
                        <span className="text-gray-500">Min: {item.minStock}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            item.currentStock <= item.minStock ? 'bg-red-500' : 'bg-green-500'
                          }`}
                          style={{ width: `${Math.min((item.currentStock / item.maxStock) * 100, 100)}%` }}
                        ></div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className="font-medium text-gray-900">₹{item.costPerUnit}</span>
                    <div className="text-sm text-gray-500">per {item.unit}</div>
                  </td>
                  <td className="py-4 px-6 text-gray-900">{item.supplier}</td>
                  <td className="py-4 px-6">
                    <span className={`text-sm ${
                      new Date(item.expiryDate) <= new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
                        ? 'text-red-600 font-medium'
                        : 'text-gray-600'
                    }`}>
                      {new Date(item.expiryDate).toLocaleDateString()}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(item.status)}`}>
                      {getStatusIcon(item.status)}
                      <span className="capitalize">{item.status.replace('-', ' ')}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-2">
                      <button className="p-1 text-gray-400 hover:text-orange-600 hover:bg-orange-50 rounded transition-colors">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="p-1 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                      {(item.status === 'low-stock' || item.status === 'critical') && (
                        <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                          Restock
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};