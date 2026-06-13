import React from 'react';

const DashboardCard = ({ title, value, icon, color }) => {
  return (
    <div className={`bg-white p-5 rounded-2xl shadow-md border border-gray-200 hover:shadow-lg transition-all duration-300`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-500 text-sm font-semibold uppercase tracking-wide">{title}</p>
          <p className="text-3xl font-bold text-gray-800 mt-1">{value}</p>
        </div>
        <div className={`text-4xl p-3 rounded-xl ${color}`} aria-hidden="true">
          {icon}
        </div>
      </div>
    </div>
  );
};

export default DashboardCard;
