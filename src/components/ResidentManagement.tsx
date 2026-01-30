import React, { useState } from 'react';
import { Plus, User, CreditCard as Edit, Trash2, Search, Phone, Mail, Calendar, MapPin, CheckCircle, AlertCircle } from 'lucide-react';

export const ResidentManagement: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const residents = [
    {
      id: 1,
      name: 'John Smith',
      email: 'john.smith@email.com',
      phone: '+1 234-567-8901',
      room: '101',
      joinDate: '2024-01-15',
      status: 'active',
      emergencyContact: 'Mary Smith - +1 234-567-8902',
      address: '123 Main St, City, State',
      course: 'Computer Science',
      university: 'Tech University'
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      email: 'sarah.j@email.com',
      phone: '+1 234-567-8903',
      room: '102',
      joinDate: '2024-02-01',
      status: 'active',
      emergencyContact: 'Robert Johnson - +1 234-567-8904',
      address: '456 Oak Ave, City, State',
      course: 'Business Administration',
      university: 'State University'
    },
    {
      id: 3,
      name: 'Mike Davis',
      email: 'mike.davis@email.com',
      phone: '+1 234-567-8905',
      room: 'N/A',
      joinDate: '2024-01-20',
      status: 'checked-out',
      emergencyContact: 'Linda Davis - +1 234-567-8906',
      address: '789 Pine St, City, State',
      course: 'Engineering',
      university: 'Engineering College'
    },
    {
      id: 4,
      name: 'Emily Brown',
      email: 'emily.brown@email.com',
      phone: '+1 234-567-8907',
      room: '201',
      joinDate: '2024-03-01',
      status: 'active',
      emergencyContact: 'Tom Brown - +1 234-567-8908',
      address: '321 Elm St, City, State',
      course: 'Medicine',
      university: 'Medical College'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'checked-out':
        return 'bg-red-100 text-red-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <CheckCircle className="w-4 h-4" />;
      case 'checked-out':
        return <AlertCircle className="w-4 h-4" />;
      case 'pending':
        return <AlertCircle className="w-4 h-4" />;
      default:
        return <AlertCircle className="w-4 h-4" />;
    }
  };

  const filteredResidents = residents.filter(resident =>
    resident.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    resident.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    resident.room.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Resident Management</h1>
          <p className="text-gray-600 mt-1">Manage resident information, check-ins, and assignments</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
          <Plus className="w-4 h-4" />
          <span>Add Resident</span>
        </button>
      </div>

      {/* Search */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search residents by name, email, or room..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Residents Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredResidents.map((resident) => (
          <div key={resident.id} className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full flex items-center justify-center">
                    <User className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{resident.name}</h3>
                    <p className="text-sm text-gray-600">Room {resident.room}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(resident.status)}`}>
                    {getStatusIcon(resident.status)}
                    <span className="capitalize">{resident.status}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Mail className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-600">{resident.email}</span>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Phone className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-600">{resident.phone}</span>
                </div>

                <div className="flex items-center space-x-3">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-600">Joined: {new Date(resident.joinDate).toLocaleDateString()}</span>
                </div>

                <div className="flex items-center space-x-3">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-600">{resident.address}</span>
                </div>

                <div className="pt-2 border-t border-gray-100">
                  <p className="text-sm text-gray-600">
                    <span className="font-medium">Course:</span> {resident.course}
                  </p>
                  <p className="text-sm text-gray-600 mt-1">
                    <span className="font-medium">University:</span> {resident.university}
                  </p>
                  <p className="text-sm text-gray-600 mt-1">
                    <span className="font-medium">Emergency:</span> {resident.emergencyContact}
                  </p>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-gray-200 flex space-x-2">
                <button className="flex-1 bg-blue-50 hover:bg-blue-100 text-blue-600 py-2 px-4 rounded-lg transition-colors text-sm font-medium">
                  View Profile
                </button>
                <button className="flex-1 bg-gray-50 hover:bg-gray-100 text-gray-700 py-2 px-4 rounded-lg transition-colors text-sm font-medium">
                  Payment History
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};