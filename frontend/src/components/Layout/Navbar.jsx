import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import PrimaryButton from '../Buttons/PrimaryButton';

const Navbar = () => {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mobileMenuRef = useRef(null);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target)) {
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50" role="navigation" aria-label="Main navigation">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link 
          to={isAuthenticated ? '/dashboard' : '/'} 
          className="text-2xl font-bold text-blue-700 flex items-center gap-2"
          aria-label="Mental Wellness Tracker Home"
        >
          <span aria-hidden="true">🧠</span> Wellness Tracker
        </Link>

        {/* Desktop Menu */}
        {isAuthenticated && (
          <div className="hidden md:flex items-center gap-6" role="menubar">
            <Link 
              to="/dashboard" 
              className="text-gray-700 hover:text-blue-600 font-semibold px-3 py-2 rounded-lg hover:bg-blue-50 transition"
              role="menuitem"
              aria-label="Dashboard"
            >
              Dashboard
            </Link>
            <Link 
              to="/journal" 
              className="text-gray-700 hover:text-blue-600 font-semibold px-3 py-2 rounded-lg hover:bg-blue-50 transition"
              role="menuitem"
              aria-label="Journal"
            >
              Journal
            </Link>
            <Link 
              to="/mood" 
              className="text-gray-700 hover:text-blue-600 font-semibold px-3 py-2 rounded-lg hover:bg-blue-50 transition"
              role="menuitem"
              aria-label="Mood tracker"
            >
              Mood
            </Link>
            <Link 
              to="/chat" 
              className="text-gray-700 hover:text-blue-600 font-semibold px-3 py-2 rounded-lg hover:bg-blue-50 transition"
              role="menuitem"
              aria-label="AI chat"
            >
              Chat
            </Link>
            <Link 
              to="/recommendations" 
              className="text-gray-700 hover:text-blue-600 font-semibold px-3 py-2 rounded-lg hover:bg-blue-50 transition"
              role="menuitem"
              aria-label="Tips"
            >
              Tips
            </Link>
            <Link 
              to="/support" 
              className="text-red-600 hover:text-red-700 font-bold px-3 py-2 rounded-lg hover:bg-red-50 transition"
              role="menuitem"
              aria-label="Emergency support"
            >
              Support
            </Link>
            <button
              onClick={handleLogout}
              className="px-4 py-2 text-red-600 font-semibold border-2 border-red-200 rounded-lg hover:bg-red-50 transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-red-200 focus:ring-offset-2"
              aria-label="Logout"
            >
              Logout
            </button>
          </div>
        )}

        {/* Mobile Menu Button */}
        {isAuthenticated && (
          <div ref={mobileMenuRef}>
            <button
              className="md:hidden text-gray-700 text-3xl p-2 rounded-lg hover:bg-gray-100 focus:outline-none focus:ring-4 focus:ring-blue-200"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
            >
              {mobileMenuOpen ? '✕' : '☰'}
            </button>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
              <div 
                id="mobile-menu"
                className="md:hidden bg-white border-t border-gray-200 mt-2 rounded-xl shadow-xl"
                role="menu"
              >
                <div className="container mx-auto px-4 py-3 flex flex-col gap-2">
                  <Link
                    to="/dashboard"
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-3 px-4 text-gray-700 font-semibold rounded-lg hover:bg-blue-50 hover:text-blue-600 transition"
                    role="menuitem"
                  >
                    Dashboard
                  </Link>
                  <Link
                    to="/journal"
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-3 px-4 text-gray-700 font-semibold rounded-lg hover:bg-blue-50 hover:text-blue-600 transition"
                    role="menuitem"
                  >
                    Journal
                  </Link>
                  <Link
                    to="/mood"
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-3 px-4 text-gray-700 font-semibold rounded-lg hover:bg-blue-50 hover:text-blue-600 transition"
                    role="menuitem"
                  >
                    Mood
                  </Link>
                  <Link
                    to="/chat"
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-3 px-4 text-gray-700 font-semibold rounded-lg hover:bg-blue-50 hover:text-blue-600 transition"
                    role="menuitem"
                  >
                    Chat
                  </Link>
                  <Link
                    to="/recommendations"
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-3 px-4 text-gray-700 font-semibold rounded-lg hover:bg-blue-50 hover:text-blue-600 transition"
                    role="menuitem"
                  >
                    Tips
                  </Link>
                  <Link
                    to="/support"
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-3 px-4 text-red-600 font-bold rounded-lg hover:bg-red-50 hover:text-red-700 transition"
                    role="menuitem"
                  >
                    Support
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="py-3 px-4 text-red-600 font-bold text-left rounded-lg hover:bg-red-50 transition"
                    role="menuitem"
                  >
                    Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
