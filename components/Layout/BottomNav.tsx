import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Search, Map, User } from 'lucide-react';

export const BottomNav: React.FC = () => {
  const navClass = ({ isActive }: { isActive: boolean }) =>
    `flex flex-col items-center justify-center w-full h-full space-y-1 ${
      isActive ? 'text-brand-600 dark:text-brand-400' : 'text-gray-500 dark:text-gray-400'
    }`;

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-16 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 flex z-50 safe-area-bottom">
      <NavLink to="/home" className={navClass}>
        <Home size={20} />
        <span className="text-xs">Home</span>
      </NavLink>
      <NavLink to="/search" className={navClass}>
        <Search size={20} />
        <span className="text-xs">Search</span>
      </NavLink>
      <NavLink to="/map" className={navClass}>
        <Map size={20} />
        <span className="text-xs">Map</span>
      </NavLink>
      <NavLink to="/profile" className={navClass}>
        <User size={20} />
        <span className="text-xs">Profile</span>
      </NavLink>
    </nav>
  );
};
