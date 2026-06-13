import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();

  const navItems = [
    { to: '/', label: 'Home' },
    { to: '/profile', label: 'Profile' },
    { to: '/journal', label: 'Journal' },
    { to: '/mood', label: 'Mood' },
    { to: '/chat', label: 'Chat' },
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/recommendations', label: 'Recommendations' },
    { to: '/support', label: 'Support' },
  ];

  return (
    <nav className="bg-white shadow-md" role="navigation" aria-label="Main navigation">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between py-4">
          <Link to="/" className="text-2xl font-bold text-blue-600 mb-4 md:mb-0">
            MindMate 🧠
          </Link>

          <div className="flex flex-wrap justify-center gap-2 md:gap-4">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  location.pathname === item.to
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-600 hover:bg-blue-100'
                }`}
                aria-current={location.pathname === item.to ? 'page' : undefined}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
