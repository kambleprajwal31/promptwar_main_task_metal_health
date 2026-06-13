import React from 'react';

const DashboardStatCard = ({ label, value, icon, colorClass, trend }) => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 hover:shadow-lg transition-all duration-300">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-500 text-sm font-semibold uppercase tracking-wide">{label}</p>
          <p className="text-3xl font-bold text-gray-800 mt-2">{value}</p>
          {trend && (
            <p className={`text-sm font-semibold mt-1 ${trend.positive ? 'text-green-600' : 'text-red-600'}`}>
              {trend.positive ? '↑' : '↓'} {trend.value} vs last week
            </p>
          )}
        </div>
        <div className={`p-4 rounded-2xl ${colorClass}`} aria-hidden="true">
          {icon}
        </div>
      </div>
    </div>
  );
};

export default DashboardStatCard;
