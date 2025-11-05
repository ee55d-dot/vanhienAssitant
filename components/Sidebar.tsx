
import React from 'react';
import { HomeIcon, CalendarIcon, DocumentTextIcon, UserIcon, AcademicCapIcon, BookOpenIcon, CloseIcon } from './icons/Icons';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const menuItems = [
  { name: 'Thông tin cá nhân', icon: <UserIcon />, active: true },
  { name: 'Chương trình khung', icon: <BookOpenIcon /> },
  { name: 'Lịch theo tuần', icon: <CalendarIcon /> },
  { name: 'Lịch thi', icon: <CalendarIcon /> },
  { name: 'Kết quả học tập', icon: <AcademicCapIcon /> },
  { name: 'Đăng ký học phần', icon: <DocumentTextIcon /> },
  { name: 'Quyết định sinh viên', icon: <DocumentTextIcon /> },
];

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  return (
    <>
      {/* Overlay for mobile */}
      <div 
        className={`fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      ></div>

      <aside className={`fixed md:relative top-0 left-0 h-full bg-white shadow-lg w-64 md:w-60 lg:w-64 z-40 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}>
        <div className="flex items-center justify-between p-4 border-b md:hidden">
          <span className="font-bold text-[#003366]">Menu</span>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-200">
            <CloseIcon />
          </button>
        </div>
        <nav className="p-2">
          <ul>
            {menuItems.map((item) => (
              <li key={item.name}>
                <a
                  href="#"
                  className={`flex items-center p-3 my-1 rounded-lg text-sm font-medium transition-colors ${
                    item.active
                      ? 'bg-[#003366] text-white shadow-sm'
                      : 'text-gray-600 hover:bg-blue-50 hover:text-[#003366]'
                  }`}
                >
                  <span className="mr-3">{item.icon}</span>
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </>
  );
};
