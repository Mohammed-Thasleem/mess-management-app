import React, { useState } from 'react';
import { Plus, UserCog, CreditCard as Edit, Trash2, Search, Phone, Mail, Calendar, Shield, Clock } from 'lucide-react';

export const StaffManagement: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const staff = [
    {
      id: 1,
      name: 'Robert Wilson',
      email: 'robert.wilson@hostelpro.com',
      phone: '+1 234-567-8910',
      role: 'Hostel Manager',
      department: 'Administration',
      joinDate: '2023-01-15',
      status: 'active',
      shift: 'Day Shift',
      salary: 45000,
      permissions: ['All Access']
    },
    {
      id: 2,
      name: 'Lisa Chen',
      email: 'lisa.chen@hostelpro.com',
      phone: '+1 234-567-8911',
      role: 'Receptionist',
      department: 'Front Desk',
      joinDate: '2023-03-20',
      status: 'active',
      shift: 'Morning Shift',
      salary: 28000,
      permissions: ['Check-in/out', 'Payments']
    },
    {
      id: 3,
      name: 'David Brown',
      email: 'david.brown@hostelpro.com',
      phone: '+1 234-567-8912',
      role: 'Maintenance Supervisor',
      department: 'Maintenance',
      joinDate: '2023-02-10',
      status: 'active',
      shift: 'Day Shift',
      salary: 35000,
      permissions: ['Maintenance', 'Room Management']
    },
    {
      id: 4,
      name: 'Maria Garcia',
      email: 'maria.garcia@hostelpro.com',
      phone: '+1 234-567-8913',
      role: 'Security Guard',
      department: 'Security',
      joinDate: '2023-04-05',
      status: 'active',
      shift: 'Night Shift',
      salary: 32000,
      permissions: ['Security Access']
    },
    {
      id: 5,
      name: 'James Thompson',
      email: 'james.thompson@hostelpro.com',
      phone: '+1 234-567-8914',
      role: 'Accountant',
      department: 'Finance',
      joinDate: '2023-01-30',
      status: 'on-leave',
      shift: 'Day Shift',
      salary: 40000,
      permissions: ['Financial Records', 'Payments']
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'on-leave':
        return 'bg-yellow-100 text-yellow-800';
      case 'inactive':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'Hostel Manager':
        return 'bg-purple-100 text-purple-800';
      case 'Receptionist':
        return 'bg-blue-100 text-blue-800';
      case 'Maintenance Supervisor':
        return 'bg-orange-100 text-orange-800';
      case 'Security Guard':
        return 'bg-red-100 text-red-800';
      case 'Accountant':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredStaff = staff.filter(member =>
    member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Staff Management</h1>
          <p className="text-gray-600 mt-1">Manage hostel staff, roles, and permissions</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
          <Plus className="w-4 h-4" />
          <span>Add Staff</span>
        </button>
      </div>

      {/* Search */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search staff by name, role, or department..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Staff Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredStaff.map((member) => (
          <div key={member.id} className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-purple-700 rounded-full flex items-center justify-center">
                    <UserCog className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{member.name}</h3>
                    <p className="text-sm text-gray-600">{member.department}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <div className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(member.status)}`}>
                    {member.status === 'on-leave' ? 'On Leave' : member.status.charAt(0).toUpperCase() + member.status.slice(1)}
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
                <div className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${getRoleColor(member.role)}`}>
                  <Shield className="w-3 h-3" />
                  <span>{member.role}</span>
                </div>

                <div className="flex items-center space-x-3">
                  <Mail className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-600">{member.email}</span>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Phone className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-600">{member.phone}</span>
                </div>

                <div className="flex items-center space-x-3">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-600">Joined: {new Date(member.joinDate).toLocaleDateString()}</span>
                </div>

                <div className="flex items-center space-x-3">
                  <Clock className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-600">{member.shift}</span>
                </div>

                <div className="pt-2 border-t border-gray-100">
                  <p className="text-sm text-gray-600">
                    <span className="font-medium">Salary:</span> ${member.salary.toLocaleString()}/year
                  </p>
                  <div className="mt-2">
                    <p className="text-sm text-gray-600 font-medium mb-1">Permissions:</p>
                    <div className="flex flex-wrap gap-1">
                      {member.permissions.map((permission, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                        >
                          {permission}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-gray-200 flex space-x-2">
                <button className="flex-1 bg-blue-50 hover:bg-blue-100 text-blue-600 py-2 px-4 rounded-lg transition-colors text-sm font-medium">
                  View Profile
                </button>
                <button className="flex-1 bg-gray-50 hover:bg-gray-100 text-gray-700 py-2 px-4 rounded-lg transition-colors text-sm font-medium">
                  Edit Permissions
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};