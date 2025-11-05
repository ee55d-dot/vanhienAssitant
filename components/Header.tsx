
import React from 'react';
import { VietnameseFlagIcon, MenuIcon } from './icons/Icons';

interface HeaderProps {
  onMenuClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
  return (
    <header className="bg-[#003366] text-white shadow-md sticky top-0 z-20">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-4">
            <button
              onClick={onMenuClick}
              className="md:hidden p-2 rounded-md text-white hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
              aria-label="Open menu"
            >
              <MenuIcon />
            </button>
            <img src="https://vhu.edu.vn/uploads/logo-170-nam-van-hien-2024-03-22-09-17-09.png" alt="VHU Logo" className="h-10 hidden sm:block" />
            <h1 className="text-lg sm:text-xl font-bold tracking-wider uppercase">
              Trường Đại học Văn Hiến
            </h1>
          </div>
          <div className="flex items-center space-x-2">
            <VietnameseFlagIcon />
            <span className="hidden sm:block text-sm">VI</span>
          </div>
        </div>
      </div>
    </header>
  );
};
