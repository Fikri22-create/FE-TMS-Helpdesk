import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../components/Toast';
import Sidebar from '../components/Sidebar';
import StatusBadge from '../components/ui/StatusBadge';
import Spinner from '../components/ui/Spinner';
import api from '../lib/api';
import { FiUser, FiMail, FiClock, FiFileText, FiTag, FiInfo, FiArrowLeft, FiBriefcase } from 'react-icons/fi';

export default function ComplaintDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { showToast } = useToast();
  const [complaint, setComplaint] = useState(null);
  const [status, setStatus] = useState('');
  const [handlingNotes, setHandlingNotes] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const isAdmin = user?.role === 'ADMIN';
  const backPath = isAdmin ? '/admin/complaints' : '/employee/complaints';

  useEffect(() => {
    const fetchComplaint = async () => {
      try {
        const response = await api.get(`/complaints/${id}`);
        if (response.data.success) {
          setComplaint(response.data.data);
          setStatus(response.data.data.status);
          setHandlingNotes(response.data.data.handlingNotes || '');
        }
      } catch {
        showToast('Failed to load complaint details', 'error');
      } finally {
        setIsLoading(false);
      }
    };
    fetchComplaint();
  }, [id, showToast]);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const response = await api.put(`/complaints/${id}`, { status, handlingNotes });
      if (response.data.success) {
        showToast('Changes saved successfully!');
        setComplaint(response.data.data);
        navigate(backPath);
      }
    } catch (err) {
      showToast(err.response?.data?.error || 'Failed to save changes', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    return d.toLocaleDateString() + ' ' + d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  if (isLoading) {
    return (
      <Sidebar>
        <Spinner text="Loading details..." />
      </Sidebar>
    );
  }

  if (!complaint) {
    return (
      <Sidebar>
        <div className="text-center py-20">
          <p className="text-sm font-semibold text-red-500 mb-4">Complaint not found</p>
          <button onClick={() => navigate(backPath)} className="btn-secondary">
            Back to Dashboard
          </button>
        </div>
      </Sidebar>
    );
  }

  return (
    <Sidebar>
      <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
        <button
          onClick={() => navigate(backPath)}
          className="flex items-center gap-2 text-sm font-semibold text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
        >
          <FiArrowLeft className="w-4 h-4" />
          Back to Complaints
        </button>

        <div className="card overflow-hidden">
          <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white tracking-tight">Complaint Details</h2>
              <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">{complaint.ticketNumber}</p>
            </div>
            <StatusBadge status={complaint.status} />
          </div>

          <div className="p-6 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-500 rounded-xl mt-0.5">
                  <FiUser className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Employee</span>
                  <span className="text-sm font-semibold text-gray-900 dark:text-white block mt-0.5">{complaint.user?.fullName}</span>
                  <span className="text-xs text-gray-400 dark:text-gray-500">{complaint.user?.employeeId}</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-500 rounded-xl mt-0.5">
                  <FiMail className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Email</span>
                  <span className="text-sm font-semibold text-gray-900 dark:text-white block mt-0.5">{complaint.user?.email}</span>
                </div>
              </div>
              {complaint.user?.department && (
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-500 rounded-xl mt-0.5">
                    <FiBriefcase className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Department</span>
                    <span className="text-sm font-semibold text-gray-900 dark:text-white block mt-0.5">{complaint.user?.department}</span>
                  </div>
                </div>
              )}
              <div className="flex items-start gap-3">
                <div className="p-2 bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-500 rounded-xl mt-0.5">
                  <FiClock className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Submitted</span>
                  <span className="text-sm text-gray-700 dark:text-gray-300 block mt-0.5 font-medium">{formatDate(complaint.createdAt)}</span>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <span className="flex items-center gap-2 text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                <FiTag className="w-4 h-4" />
                Title
              </span>
              <div className="text-sm text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl font-medium">
                {complaint.title}
              </div>
            </div>

            <div className="space-y-2">
              <span className="flex items-center gap-2 text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                <FiFileText className="w-4 h-4" />
                Description
              </span>
              <div className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap leading-relaxed bg-gray-50 dark:bg-gray-800/50 p-5 rounded-xl">
                {complaint.description}
              </div>
            </div>

            {!isAdmin && complaint.handlingNotes && (
              <div className="space-y-2">
                <span className="flex items-center gap-2 text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                  <FiInfo className="w-4 h-4" />
                  Handling Notes
                </span>
                <div className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap leading-relaxed bg-primary-50 dark:bg-primary-900/20 border border-primary-200 dark:border-primary-800 p-5 rounded-xl">
                  {complaint.handlingNotes}
                </div>
              </div>
            )}

            {isAdmin && (
              <div className="pt-6 border-t border-gray-100 dark:border-gray-800 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-2">Status</label>
                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value)}
                      className="input-field appearance-none cursor-pointer"
                    >
                      <option value="NEW">NEW</option>
                      <option value="PROCESS">PROCESS</option>
                      <option value="DONE">DONE</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="flex items-center gap-2 text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-2">
                    <FiInfo className="w-4 h-4" />
                    Handling Notes
                  </label>
                  <textarea
                    rows="4"
                    value={handlingNotes}
                    onChange={(e) => setHandlingNotes(e.target.value)}
                    className="input-field resize-none"
                    placeholder="Describe the actions taken or instructions for the employee..."
                  />
                </div>
                <div className="flex justify-end">
                  <button onClick={handleSave} disabled={isSaving} className="btn-primary px-6">
                    {isSaving ? 'Saving Changes...' : 'Save Changes'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </Sidebar>
  );
}
