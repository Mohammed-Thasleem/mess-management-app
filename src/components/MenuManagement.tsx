import React, { useState } from 'react';
import { Plus, ChefHat, Search, Filter, Star, Clock, DollarSign, CreditCard as Edit, Trash2 } from 'lucide-react';

export const MenuManagement: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');

  const menuItems = [
    {
      id: 1,
      name: 'Idli Sambar',
      category: 'Breakfast',
      price: 40,
      description: 'Steamed rice cakes served with lentil curry and coconut chutney',
      rating: 4.5,
      orders: 89,
      availability: true,
      prepTime: 15,
      image: 'https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 2,
      name: 'Chicken Biryani',
      category: 'Lunch',
      price: 180,
      description: 'Aromatic basmati rice cooked with tender chicken and spices',
      rating: 4.8,
      orders: 156,
      availability: true,
      prepTime: 45,
      image: 'https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 3,
      name: 'Masala Dosa',
      category: 'Breakfast',
      price: 60,
      description: 'Crispy crepe filled with spiced potato curry, served with sambar and chutney',
      rating: 4.6,
      orders: 134,
      availability: true,
      prepTime: 20,
      image: 'https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 4,
      name: 'Paneer Butter Masala',
      category: 'Dinner',
      price: 140,
      description: 'Cottage cheese cubes in rich tomato and butter gravy',
      rating: 4.4,
      orders: 98,
      availability: false,
      prepTime: 30,
      image: 'https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 5,
      name: 'Samosa Chat',
      category: 'Snacks',
      price: 50,
      description: 'Crispy samosas topped with yogurt, chutneys, and spices',
      rating: 4.2,
      orders: 67,
      availability: true,
      prepTime: 10,
      image: 'https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 6,
      name: 'Dal Tadka',
      category: 'Lunch',
      price: 80,
      description: 'Yellow lentils tempered with cumin, garlic, and spices',
      rating: 4.3,
      orders: 112,
      availability: true,
      prepTime: 25,
      image: 'https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?auto=compress&cs=tinysrgb&w=300'
    }
  ];

  const categories = ['all', 'Breakfast', 'Lunch', 'Dinner', 'Snacks'];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Breakfast':
        return 'bg-yellow-100 text-yellow-800';
      case 'Lunch':
        return 'bg-green-100 text-green-800';
      case 'Dinner':
        return 'bg-purple-100 text-purple-800';
      case 'Snacks':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredItems = menuItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || item.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Menu Management</h1>
          <p className="text-gray-600 mt-1">Manage your mess menu items, pricing, and availability</p>
        </div>
        <button className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
          <Plus className="w-4 h-4" />
          <span>Add Menu Item</span>
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search menu items..."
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

      {/* Menu Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <div key={item.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-200">
            <div className="relative">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-48 object-cover"
              />
              <div className="absolute top-3 left-3">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(item.category)}`}>
                  {item.category}
                </span>
              </div>
              <div className="absolute top-3 right-3">
                <div className={`w-3 h-3 rounded-full ${item.availability ? 'bg-green-500' : 'bg-red-500'}`}></div>
              </div>
            </div>

            <div className="p-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-semibold text-gray-900">{item.name}</h3>
                <div className="flex items-center space-x-1">
                  <button className="p-1 text-gray-400 hover:text-orange-600 hover:bg-orange-50 rounded transition-colors">
                    <Edit className="w-4 h-4" />
                  </button>
                  <button className="p-1 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <p className="text-sm text-gray-600 mb-4 line-clamp-2">{item.description}</p>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1">
                    <DollarSign className="w-4 h-4 text-green-600" />
                    <span className="text-lg font-bold text-gray-900">₹{item.price}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm text-gray-600">{item.rating}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm text-gray-600">
                  <div className="flex items-center space-x-1">
                    <ChefHat className="w-4 h-4" />
                    <span>{item.orders} orders</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>{item.prepTime} min</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className={`text-sm font-medium ${
                    item.availability ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {item.availability ? 'Available' : 'Out of Stock'}
                  </span>
                  <button className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                    item.availability 
                      ? 'bg-orange-50 text-orange-600 hover:bg-orange-100' 
                      : 'bg-gray-50 text-gray-400 cursor-not-allowed'
                  }`}>
                    {item.availability ? 'Edit Item' : 'Restock'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};