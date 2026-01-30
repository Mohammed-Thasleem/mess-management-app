import React from 'react';

export const OccupancyChart: React.FC = () => {
  const data = [
    { month: 'Jan', occupancy: 85 },
    { month: 'Feb', occupancy: 88 },
    { month: 'Mar', occupancy: 92 },
    { month: 'Apr', occupancy: 89 },
    { month: 'May', occupancy: 95 },
    { month: 'Jun', occupancy: 98 },
    { month: 'Jul', occupancy: 96 },
    { month: 'Aug', occupancy: 94 },
    { month: 'Sep', occupancy: 91 },
    { month: 'Oct', occupancy: 93 },
    { month: 'Nov', occupancy: 97 },
    { month: 'Dec', occupancy: 95 }
  ];

  const maxOccupancy = Math.max(...data.map(d => d.occupancy));

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Occupancy Rate</h2>
          <p className="text-sm text-gray-600">Monthly occupancy trends</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
            <span className="text-sm text-gray-600">Occupancy Rate</span>
          </div>
        </div>
      </div>

      <div className="relative h-64">
        <div className="flex items-end justify-between h-full space-x-2">
          {data.map((item, index) => (
            <div key={index} className="flex flex-col items-center flex-1">
              <div className="relative w-full flex items-end h-48">
                <div
                  className="w-full bg-gradient-to-t from-blue-600 to-blue-400 rounded-t-lg relative group cursor-pointer hover:from-blue-700 hover:to-blue-500 transition-all duration-200"
                  style={{ height: `${(item.occupancy / maxOccupancy) * 100}%` }}
                >
                  <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                    {item.occupancy}%
                  </div>
                </div>
              </div>
              <span className="text-xs text-gray-600 mt-2">{item.month}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};