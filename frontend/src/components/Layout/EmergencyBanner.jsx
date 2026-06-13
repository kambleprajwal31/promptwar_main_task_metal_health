import React from 'react';
import { EMERGENCY_RESOURCES } from '../../utils/constants';

const EmergencyBanner = () => {
  return (
    <section 
      className="bg-red-600 text-white p-4 rounded-2xl mb-8 border-2 border-red-400"
      role="banner"
      aria-label="Emergency support"
    >
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex items-start gap-3">
          <span className="text-3xl" aria-hidden="true">🆘</span>
          <div>
            <h2 className="text-xl font-bold">Need Help Right Now?</h2>
            <p className="text-red-100 text-sm">You are not alone. Call a professional.</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          {EMERGENCY_RESOURCES.map((resource, i) => (
          <a
            key={i}
            href={`tel:${resource.number}`}
            className="bg-white text-red-600 px-5 py-2 rounded-xl font-bold hover:bg-red-50 transition-all duration-200 flex items-center gap-2"
          >
            {resource.name}: {resource.number}
          </a>
        ))}
        </div>
      </div>
    </section>
  );
};

export default EmergencyBanner;
