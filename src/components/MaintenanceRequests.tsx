import React, { useState } from 'react';
import { 
  Plus, 
  Wrench, 
  Search,
  Filter,
  Calendar,
  User,
  MapPin,
  Clock,
  CheckCircle,
  AlertTriangle,
  Settings
} from 'lucide-react';

export const MaintenanceRequests: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const maintenanceRequests = [
    {
      id: 1,
      title: 'AC Not Working',
      description: 'Air conditioning in Room 204 is not cooling properly',
      room: '204',
      resident: 'John Smith',
      priority: 'high',
      status: 'in-progress',
      category: 'Electrical',
      dateReported: '2024-01-15',
      assignedTo: 'David Brown',
      estimatedCompletion: '2024-01-16'
    },
    {
      id: 2,
      title: 'Leaking Faucet',
      description: 'Bathroom faucet in Room 102 is dripping continuously',
      room: '102',
      resident: 'Sarah Johnson',
      priority: 'medium',
      status: 'pending',
      category: 'Plumbing',
      dateReported: '2024-01-14',
      assignedTo: null,
      estimatedCompletion: null
    },
    {
      id: 3,
      title: 'Broken Window',
      description: 'Window glass cracked in Room 301',
      room: '301',
      resident: 'Emily Brown',
      priority: 'high',
      status: 'completed',
      category: 'General',
      dateReported: '2024-01-10',
      assignedTo: 'David Brown',
      estimatedCompletion: '2024-01-12'
    },
    {
      id: 4,
      title: 'WiFi Issues',
      description: 'Internet connection is slow in the common area',
      room: 'Common Area',
      resident: 'Multiple Residents',
      priority: 'medium',
      status: 'pending',
      category: 'Network',
      dateReported: '2024-01-13',
      assignedTo: null,
      estimatedCompletion: null
    },
    {
      id: 5,
      title: 'Door Lock Malfunction',
      description: 'Electronic lock on Room 205 is not working',
      room: '205',
      resident: 'Mike Wilson',
      priority: 'high',
      status: 'in-progress',
      category: 'Security',
      dateReported: '2024-01-16',
      assignedTo: 'David Brown',
      estimatedCompletion: '2024-01-17'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'in-progress':
        return 'bg-blue-100 text-blue-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'low':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4" />;
      case 'in-progress':
        return <Settings className="w-4 h-4" />;
      case 'pending':
        return <Clock className="w-4 h-4" />;
      case 'cancelled':
        return <AlertTriangle className="w-4 h-4" />;
      default:
        return <AlertTriangle className="w-4 h-4" />;
    }
  };

  const filteredRequests = maintenanceRequests.filter(request => {
    const matchesSearch = request.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.room.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.resident.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || request.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const pendingCount = maintenanceRequests.filter(r => r.status === 'pending').length;
  const inProgressCount = maintenanceRequests.filter(r => r.status === 'in-progress').length;
  const completedCount = maintenanceRequests.filter(r => r.status === 'completed').length;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Maintenance Requests</h1>
          <p className="text-gray-600 mt-1">Track and manage hostel maintenance requests</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
          <Plus className="w-4 h-4" />
          <span>New Request</span>
        </button>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Clock className="w-5 h-5 text-yellow-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Pending</p>
              <p className="text-2xl font-bold text-gray-900">{pendingCount}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Settings className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">In Progress</p>
              <p className="text-2xl font-bold text-gray-900">{inProgressCount}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Completed</p>
              <p className="text-2xl font-bold text-gray-900">{completedCount}</p>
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
                placeholder="Search requests..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-gray-600" />
            <span className="text-sm text-gray-600">{filteredRequests.length} requests found</span>
          </div>
        </div>
      </div>

      {/* Requests Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredRequests.map((request) => (
          <div key={request.id} className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200">
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                    <Wrench className="w-5 h-5 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{request.title}</h3>
                    <p className="text-sm text-gray-600">#{request.id} • {request.category}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <div className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(request.priority)}`}>
                    {request.priority.toUpperCase()}
                  </div>
                  <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(request.status)}`}>
                    {getStatusIcon(request.status)}
                    <span className="capitalize">{request.status.replace('-', ' ')}</span>
                  </div>
                </div>
              </div>

              <p className="text-sm text-gray-600 mb-4">{request.description}</p>

              <div className="space-y-2">
                <div className="flex items-center space-x-3">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-600">Room {request.room}</span>
                </div>
                
                <div className="flex items-center space-x-3">
                  <User className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-600">{request.resident}</span>
                </div>

                <div className="flex items-center space-x-3">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-600">Reported: {new Date(request.dateReported).toLocaleDateString()}</span>
                </div>

                {request.assignedTo && (
                  <div className="flex items-center space-x-3">
                    <Settings className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-600">Assigned to: {request.assignedTo}</span>
                  </div>
                )}

                {request.estimatedCompletion && (
                  <div className="flex items-center space-x-3">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-600">Est. completion: {new Date(request.estimatedCompletion).toLocaleDateString()}</span>
                  </div>
                )}
              </div>

              <div className="mt-4 pt-4 border-t border-gray-200 flex space-x-2">
                <button className="flex-1 bg-blue-50 hover:bg-blue-100 text-blue-600 py-2 px-4 rounded-lg transition-colors text-sm font-medium">
                  View Details
                </button>
                {request.status === 'pending' && (
                  <button className="flex-1 bg-green-50 hover:bg-green-100 text-green-600 py-2 px-4 rounded-lg transition-colors text-sm font-medium">
                    Assign
                  </button>
                )}
                {request.status === 'in-progress' && (
                  <button className="flex-1 bg-green-50 hover:bg-green-100 text-green-600 py-2 px-4 rounded-lg transition-colors text-sm font-medium">
                    Complete
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};