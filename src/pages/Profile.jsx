import { useEffect, useState, useRef } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../components/Toast';
import Sidebar from '../components/Sidebar';
import PageHeader from '../components/ui/PageHeader';
import Spinner from '../components/ui/Spinner';
import api from '../lib/api';
import { resizeImage } from '../lib/resizeImage';
import { FiUser, FiMail, FiHash, FiBriefcase, FiHome, FiShield, FiSave, FiCamera, FiX } from 'react-icons/fi';

const DEFAULT_AVATAR = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96"%3E%3Crect width="96" height="96" rx="48" fill="%230ea5e9"/%3E%3Ccircle cx="48" cy="38" r="12" fill="white" opacity="0.9"/%3E%3Cpath d="M24 80c0-13.255 10.745-24 24-24s24 10.745 24 24" fill="white" opacity="0.9"/%3E%3C/svg%3E';

export default function Profile() {
  const { setUser } = useAuth();
  const { showToast } = useToast();
  const fileInputRef = useRef(null);
  const [profile, setProfile] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    department: '',
    position: '',
    email: '',
  });

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await api.get('/profile');
        if (response.data.success) {
          setProfile(response.data.data);
          setFormData({
            fullName: response.data.data.fullName,
            department: response.data.data.department,
            position: response.data.data.position,
            email: response.data.data.email,
          });
        }
      } catch {
        // Error handled by interceptor
      } finally {
        setIsLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const response = await api.put('/profile', formData);
      if (response.data.success) {
        setProfile(response.data.data);
        if (setUser) {
          setUser((prev) => ({ ...prev, fullName: response.data.data.fullName }));
        }
        showToast('Profile updated successfully!');
      }
    } catch (err) {
      showToast(err.response?.data?.error || 'Failed to update profile', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const handlePhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      showToast('Image must be less than 5MB', 'error');
      return;
    }
    setIsUploading(true);
    try {
      const resized = await resizeImage(file, 256, 256, 0.7);
      const response = await api.post('/profile/photo', { photo: resized });
      if (response.data.success) {
        setProfile((prev) => ({ ...prev, profilePhoto: response.data.data.profilePhoto }));
        setUser((prev) => ({ ...prev, profilePhoto: response.data.data.profilePhoto }));
        showToast('Profile photo updated!');
      }
    } catch (err) {
      showToast(err.response?.data?.error || 'Failed to upload photo', 'error');
    } finally {
      setIsUploading(false);
    }
  };

  const handleRemovePhoto = async () => {
    try {
      const response = await api.delete('/profile/photo');
      if (response.data.success) {
        setProfile((prev) => ({ ...prev, profilePhoto: null }));
        setUser((prev) => ({ ...prev, profilePhoto: null }));
        showToast('Profile photo removed!');
      }
    } catch (err) {
      showToast(err.response?.data?.error || 'Failed to remove photo', 'error');
    }
  };

  if (isLoading) {
    return (
      <Sidebar>
        <Spinner text="Loading profile..." />
      </Sidebar>
    );
  }

  if (!profile) return null;

  const photoUrl = profile.profilePhoto || DEFAULT_AVATAR;

  return (
    <Sidebar>
      <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
        <PageHeader title="My Profile" description="View and update your personal information." />

        <div className="card overflow-hidden">
          <div className="p-6 border-b border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50">
            <div className="flex items-center gap-5">
              <div className="relative group">
                <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-gray-200 dark:border-gray-800 shadow-sm bg-gray-100 dark:bg-gray-800">
                  <img
                    src={photoUrl}
                    alt="Profile"
                    className="w-full h-full object-cover"
                    onError={(e) => { e.target.src = DEFAULT_AVATAR; }}
                  />
                </div>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isUploading}
                  className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                >
                  {isUploading ? (
                    <div className="animate-spin rounded-full h-5 w-5 border-2 border-white/30 border-t-white" />
                  ) : (
                    <FiCamera className="w-5 h-5 text-white" />
                  )}
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">{profile.fullName}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">{profile.position} &middot; {profile.department}</p>
                {profile.profilePhoto && (
                  <button
                    onClick={handleRemovePhoto}
                    className="mt-2 flex items-center gap-1 text-xs font-semibold text-red-500 hover:text-red-600 transition-colors"
                  >
                    <FiX className="w-3 h-3" />
                    Remove Photo
                  </button>
                )}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-5">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-800 text-gray-400 rounded-xl">
                  <FiHash className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Employee ID</span>
                  <span className="text-sm font-semibold text-gray-900 dark:text-white block">{profile.employeeId}</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-800 text-gray-400 rounded-xl">
                  <FiShield className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Role</span>
                  <span className="text-sm font-semibold text-gray-900 dark:text-white block">{profile.role}</span>
                </div>
              </div>
            </div>
          </div>

          <form onSubmit={handleProfileUpdate} className="p-6 space-y-4">
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
                <FiUser className="w-4 h-4 text-gray-400" />
                Full Name
              </label>
              <input type="text" value={formData.fullName} onChange={(e) => setFormData({ ...formData, fullName: e.target.value })} className="input-field" required />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
                  <FiHome className="w-4 h-4 text-gray-400" />
                  Department
                </label>
                <input type="text" value={formData.department} onChange={(e) => setFormData({ ...formData, department: e.target.value })} className="input-field" required />
              </div>
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
                  <FiBriefcase className="w-4 h-4 text-gray-400" />
                  Position
                </label>
                <input type="text" value={formData.position} onChange={(e) => setFormData({ ...formData, position: e.target.value })} className="input-field" required />
              </div>
            </div>
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
                <FiMail className="w-4 h-4 text-gray-400" />
                Email
              </label>
              <input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="input-field" required />
            </div>
            <div className="flex justify-end pt-2">
              <button type="submit" disabled={isSaving} className="btn-primary">
                <FiSave className="w-4 h-4" />
                {isSaving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </Sidebar>
  );
}
