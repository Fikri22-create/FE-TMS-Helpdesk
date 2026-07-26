import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../components/Toast';
import { useTheme } from '../contexts/ThemeContext';
import Sidebar from '../components/Sidebar';
import PageHeader from '../components/ui/PageHeader';
import api from '../lib/api';
import { FiLock, FiSun, FiMoon, FiSave } from 'react-icons/fi';

export default function Settings() {
  const { user } = useAuth();
  const { showToast } = useToast();
  const { theme, toggleTheme } = useTheme();
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmNewPassword: '',
  });
  const [isChanging, setIsChanging] = useState(false);

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    if (passwordData.newPassword !== passwordData.confirmNewPassword) {
      showToast('Passwords do not match', 'error');
      return;
    }
    if (passwordData.newPassword.length < 6) {
      showToast('Password must be at least 6 characters', 'error');
      return;
    }
    setIsChanging(true);
    try {
      const response = await api.put('/profile/change-password', passwordData);
      if (response.data.success) {
        showToast('Password changed successfully!');
        setPasswordData({ currentPassword: '', newPassword: '', confirmNewPassword: '' });
      }
    } catch (err) {
      showToast(err.response?.data?.error || 'Failed to change password', 'error');
    } finally {
      setIsChanging(false);
    }
  };

  return (
    <Sidebar>
      <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
        <PageHeader title="Settings" description="Manage your account settings and preferences." />

        <div className="card p-6">
          <h3 className="text-base font-bold text-gray-900 dark:text-white mb-4">Appearance</h3>
          <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
            <div className="flex items-center gap-3">
              {theme === 'dark' ? <FiMoon className="w-5 h-5 text-primary-400" /> : <FiSun className="w-5 h-5 text-primary-500" />}
              <div>
                <p className="text-sm font-semibold text-gray-900 dark:text-white">Theme</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Switch between light and dark mode</p>
              </div>
            </div>
            <button
              onClick={toggleTheme}
              className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors duration-200 ${
                theme === 'dark' ? 'bg-primary-500' : 'bg-gray-300'
              }`}
            >
              <span
                className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-sm transition-transform duration-200 ${
                  theme === 'dark' ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>

        <div className="card overflow-hidden">
          <div className="p-6 border-b border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-primary-50 dark:bg-primary-900/20">
                <FiLock className="w-5 h-5 text-primary-500" />
              </div>
              <div>
                <h3 className="text-base font-bold text-gray-900 dark:text-white">Change Password</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">Update your account password</p>
              </div>
            </div>
          </div>
          <form onSubmit={handlePasswordChange} className="p-6 space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">Current Password</label>
              <input type="password" value={passwordData.currentPassword} onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })} className="input-field" required />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">New Password</label>
              <input type="password" value={passwordData.newPassword} onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })} className="input-field" required />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">Confirm New Password</label>
              <input type="password" value={passwordData.confirmNewPassword} onChange={(e) => setPasswordData({ ...passwordData, confirmNewPassword: e.target.value })} className="input-field" required />
            </div>
            <div className="flex justify-end pt-2">
              <button type="submit" disabled={isChanging} className="btn-primary">
                <FiSave className="w-4 h-4" />
                {isChanging ? 'Saving...' : 'Save Password'}
              </button>
            </div>
          </form>
        </div>

        <div className="card p-6">
          <h3 className="text-base font-bold text-gray-900 dark:text-white mb-4">Account Info</h3>
          <div className="space-y-3">
            {[
              { label: 'Email', value: user?.email },
              { label: 'Role', value: user?.role },
              { label: 'Employee ID', value: user?.employeeId },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
                <span className="text-sm font-semibold text-gray-500 dark:text-gray-400">{item.label}</span>
                <span className="text-sm font-bold text-gray-900 dark:text-white">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Sidebar>
  );
}
