import React from 'react';

const DashboardStatCard = ({ label, value, icon, colorClass }) => {
  return (
    <div className="bg-white p-5 rounded-xl shadow-md border border-gray-100">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-500 text-sm font-medium">{label}</p>
          <p className="text-3xl font-bold text-gray-800 mt-1">{value}</p>
        </div>
        <div className={`p-3 rounded-full ${colorClass}`}>{icon}</div>
      </div>
    </div>
  );
};

export default DashboardStatCard;
