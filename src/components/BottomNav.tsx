import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, Building2, Users, FileText, MoreHorizontal } from 'lucide-react';

const navItems = [
  { path: '/home', icon: Home, label: 'Home' },
  { path: '/properties', icon: Building2, label: 'Properties' },
  { path: '/contacts', icon: Users, label: 'Contacts' },
  { path: '/documents', icon: FileText, label: 'Documents' },
  { path: '/more', icon: MoreHorizontal, label: 'More' },
];

export const BottomNav: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 safe-area-bottom">
      <div className="max-w-md mx-auto flex justify-around items-center h-16">
        {navItems.map(({ path, icon: Icon, label }) => {
          const isActive = location.pathname === path;
          return (
            <button
              key={path}
              onClick={() => navigate(path)}
              className="flex flex-col items-center justify-center flex-1 h-full transition-colors"
            >
              <Icon
                size={24}
                className={isActive ? 'text-[#1A3C5E]' : 'text-gray-400'}
                strokeWidth={isActive ? 2.5 : 2}
              />
              <span
                className={`text-xs mt-1 ${
                  isActive ? 'text-[#1A3C5E] font-semibold' : 'text-gray-400'
                }`}
              >
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
