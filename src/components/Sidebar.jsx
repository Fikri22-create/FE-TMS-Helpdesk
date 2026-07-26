import { useState } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from './Toast';
import { useTheme } from '../contexts/ThemeContext';
import {
  FiLogOut,
  FiGrid,
  FiInbox,
  FiUser,
  FiSettings,
  FiChevronLeft,
  FiChevronRight,
  FiMenu,
  FiSun,
  FiMoon,
  FiBarChart2,
  FiAlertTriangle,
} from 'react-icons/fi';
import Modal from './ui/Modal';

const adminLinks = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: FiGrid },
  { to: '/admin/complaints', label: 'Complaints', icon: FiInbox },
  { to: '/admin/users', label: 'Users', icon: FiUser },
  { to: '/admin/reports', label: 'Reports', icon: FiBarChart2 },
  { to: '/settings', label: 'Settings', icon: FiSettings },
];

const employeeLinks = [
  { to: '/employee/dashboard', label: 'Dashboard', icon: FiGrid },
  { to: '/employee/complaints', label: 'My Complaints', icon: FiInbox },
  { to: '/employee/profile', label: 'Profile', icon: FiUser },
  { to: '/settings', label: 'Settings', icon: FiSettings },
];

const DEFAULT_AVATAR = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 80 80"%3E%3Crect width="80" height="80" rx="40" fill="%230ea5e9"/%3E%3Ccircle cx="40" cy="32" r="10" fill="white" opacity="0.9"/%3E%3Cpath d="M20 70c0-11.046 8.954-20 20-20s20 8.954 20 20" fill="white" opacity="0.9"/%3E%3C/svg%3E';

export default function Sidebar({ children }) {
  const { user, logout } = useAuth();
  const { showToast } = useToast();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const links = user?.role === 'ADMIN' ? adminLinks : employeeLinks;

  const profilePhoto = user?.profilePhoto || null;

  const handleLogoutClick = () => {
    setShowLogoutModal(true);
  };

  const confirmLogout = () => {
    setShowLogoutModal(false);
    logout();
    showToast('Logged out successfully');
    navigate('/login');
  };

  const SidebarContent = ({ isMobile = false }) => (
    <div className="flex flex-col h-full">
      <div className={`flex items-center gap-3 px-4 py-5 border-b border-gray-100 dark:border-gray-700/80 ${collapsed && !isMobile ? 'justify-center px-2' : ''}`}>
        <img src="/logo.png" alt="Logo" className="w-9 h-9 rounded-xl flex-shrink-0 object-cover" />
        {(!collapsed || isMobile) && (
          <div className="overflow-hidden">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white tracking-tight whitespace-nowrap">IT Helpdesk</h2>
            <p className="text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap">Program IT Support</p>
          </div>
        )}
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {links.map((link) => {
          const isActive = location.pathname === link.to ||
            (link.to.endsWith('/dashboard') && location.pathname === link.to.split('/dashboard')[0] + '/dashboard');
          return (
            <NavLink
              key={link.to}
              to={link.to}
              className={`sidebar-link ${isActive ? 'sidebar-link-active' : 'sidebar-link-inactive'} ${collapsed && !isMobile ? 'justify-center px-2' : ''}`}
              title={collapsed && !isMobile ? link.label : undefined}
              onClick={() => isMobile && setMobileOpen(false)}
            >
              <link.icon className="w-5 h-5 flex-shrink-0" />
              {(!collapsed || isMobile) && <span>{link.label}</span>}
            </NavLink>
          );
        })}
      </nav>

      <div className={`px-3 py-4 border-t border-gray-100 dark:border-gray-700/80 space-y-1 ${collapsed && !isMobile ? 'px-2' : ''}`}>
        <button
          onClick={toggleTheme}
          className={`sidebar-link sidebar-link-inactive w-full ${collapsed && !isMobile ? 'justify-center px-2' : ''}`}
          title={collapsed && !isMobile ? (theme === 'dark' ? 'Light Mode' : 'Dark Mode') : undefined}
        >
          {theme === 'dark' ? <FiSun className="w-5 h-5 flex-shrink-0" /> : <FiMoon className="w-5 h-5 flex-shrink-0" />}
          {(!collapsed || isMobile) && <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>}
        </button>
        <NavLink
          to={user?.role === 'ADMIN' ? '/admin/profile' : '/employee/profile'}
          className={`sidebar-link sidebar-link-inactive ${collapsed && !isMobile ? 'justify-center px-2' : ''}`}
          onClick={() => isMobile && setMobileOpen(false)}
        >
          <div className="w-5 h-5 rounded-full overflow-hidden flex-shrink-0 bg-gray-200 dark:bg-gray-700">
            <img
              src={profilePhoto || DEFAULT_AVATAR}
              alt=""
              className="w-full h-full object-cover"
              onError={(e) => { e.target.src = DEFAULT_AVATAR; }}
            />
          </div>
          {(!collapsed || isMobile) && <span>Profile</span>}
        </NavLink>
        <button
          onClick={handleLogoutClick}
          className={`sidebar-link text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 w-full ${collapsed && !isMobile ? 'justify-center px-2' : ''}`}
          title={collapsed && !isMobile ? 'Logout' : undefined}
        >
          <FiLogOut className="w-5 h-5 flex-shrink-0" />
          {(!collapsed || isMobile) && <span>Logout</span>}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex font-sans">
      <aside className={`hidden lg:flex flex-col fixed inset-y-0 left-0 z-30 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 transition-all duration-300 ${collapsed ? 'w-[72px]' : 'w-64'}`}>
        <SidebarContent />
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="absolute -right-3 top-7 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-full p-1 shadow-sm hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-200"
        >
          {collapsed ? <FiChevronRight className="w-3.5 h-3.5 text-gray-600 dark:text-gray-400" /> : <FiChevronLeft className="w-3.5 h-3.5 text-gray-600 dark:text-gray-400" />}
        </button>
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <div className="fixed inset-y-0 left-0 w-64 bg-white dark:bg-gray-900 shadow-2xl animate-slide-left">
            <SidebarContent isMobile />
          </div>
        </div>
      )}

      <div className={`flex-1 flex flex-col transition-all duration-300 ${collapsed ? 'lg:ml-[72px]' : 'lg:ml-64'}`}>
        <header className="sticky top-0 z-20 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-gray-200 dark:border-gray-800 px-4 sm:px-6 lg:px-8 h-16 flex items-center gap-4">
          <button
            onClick={() => setMobileOpen(true)}
            className="lg:hidden p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-all"
          >
            <FiMenu className="w-5 h-5" />
          </button>
          <div className="flex-1" />
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
              <div className="w-6 h-6 rounded-full overflow-hidden flex-shrink-0 bg-gray-200 dark:bg-gray-700">
                <img
                  src={profilePhoto || DEFAULT_AVATAR}
                  alt=""
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.src = DEFAULT_AVATAR; }}
                />
              </div>
              <span className="text-xs font-semibold text-gray-600 dark:text-gray-300">{user?.fullName}</span>
            </div>
          </div>
        </header>
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-auto">
          {children}
        </main>
      </div>

      <Modal isOpen={showLogoutModal} onClose={() => setShowLogoutModal(false)} title="Confirm Logout">
        <div className="text-center">
          <div className="mx-auto flex items-center justify-center w-14 h-14 rounded-2xl bg-red-50 dark:bg-red-900/20 mb-4">
            <FiAlertTriangle className="w-7 h-7 text-red-500" />
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
            Are you sure you want to log out? You will need to sign in again to access your account.
          </p>
          <div className="flex gap-3 justify-center">
            <button onClick={() => setShowLogoutModal(false)} className="btn-secondary px-6">
              Cancel
            </button>
            <button onClick={confirmLogout} className="px-6 py-2.5 bg-red-500 hover:bg-red-600 text-white rounded-lg text-sm font-semibold shadow-sm transition-all duration-200 flex items-center justify-center gap-2">
              <FiLogOut className="w-4 h-4" />
              Log Out
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

