import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';
import { useToast } from './Toast';
import {
  FiHeadphones,
  FiLogOut,
  FiGrid,
  FiInbox,
  FiUsers,
  FiUser,
} from 'react-icons/fi';

const adminLinks = [
  { to: '/admin', label: 'Dashboard', icon: FiGrid },
  { to: '/admin/complaints', label: 'Complaints', icon: FiInbox },
  { to: '/admin/employees', label: 'Employees', icon: FiUsers },
  { to: '/profile', label: 'Profile', icon: FiUser },
];

const userLinks = [
  { to: '/dashboard', label: 'Dashboard', icon: FiGrid },
  { to: '/dashboard/complaints', label: 'My Complaints', icon: FiInbox },
  { to: '/profile', label: 'Profile', icon: FiUser },
];

export default function Layout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const links = user?.role === 'ADMIN' ? adminLinks : userLinks;

  const handleLogout = () => {
    logout();
    showToast('Logged out successfully');
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] flex flex-col font-sans">
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-[#0EA5E9] text-white rounded-md">
                <FiHeadphones className="w-5 h-5" />
              </div>
              <span className="text-lg font-bold text-gray-900 tracking-tight">TMS IT Helpdesk</span>
            </div>
            <div className="hidden md:flex items-center gap-1">
              {links.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/admin' || link.to === '/dashboard'}
                  className={({ isActive }) =>
                    `flex items-center gap-2 px-3 py-2 rounded-md text-sm font-semibold transition-all duration-200 ${
                      isActive
                        ? 'bg-sky-50 text-[#0EA5E9]'
                        : 'text-gray-600 hover:text-[#0EA5E9] hover:bg-gray-50'
                    }`
                  }
                >
                  <link.icon className="w-4 h-4" />
                  <span>{link.label}</span>
                </NavLink>
              ))}
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-3 py-2 ml-2 text-sm font-semibold text-gray-600 hover:text-red-500 border border-gray-200 hover:border-red-200 rounded-md transition-all duration-200 bg-white"
              >
                <FiLogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            </div>
            <div className="md:hidden flex items-center gap-2">
              <div className="flex items-center gap-1">
                {links.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.to === '/admin' || link.to === '/dashboard'}
                    className={({ isActive }) =>
                      `p-2 rounded-md transition-all duration-200 ${
                        isActive
                          ? 'bg-sky-50 text-[#0EA5E9]'
                          : 'text-gray-500 hover:text-[#0EA5E9] hover:bg-gray-50'
                      }`
                    }
                    title={link.label}
                  >
                    <link.icon className="w-5 h-5" />
                  </NavLink>
                ))}
              </div>
              <button
                onClick={handleLogout}
                className="p-2 text-gray-500 hover:text-red-500 border border-gray-200 hover:border-red-200 rounded-md transition-all bg-white"
                title="Logout"
              >
                <FiLogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </nav>
      <main className="flex-1">
        {children}
      </main>
    </div>
  );
}
