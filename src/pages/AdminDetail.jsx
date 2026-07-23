import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../components/AuthContext';
import { useToast } from '../components/Toast';
import Layout from '../components/Layout';
import { FiUser, FiHash, FiClock, FiFileText, FiChevronDown, FiTag, FiEdit3 } from 'react-icons/fi';

export default function AdminDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { token } = useAuth();
  const [complaint, setComplaint] = useState(null);
  const [status, setStatus] = useState('');
  const [handlingNotes, setHandlingNotes] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const fetchComplaint = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/complaints/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (response.data.success) {
          setComplaint(response.data.data);
          setStatus(response.data.data.status);
          setHandlingNotes(response.data.data.handlingNotes || '');
        }
      } catch (err) {
        console.error(err);
        showToast('Failed to load complaint details', 'error');
      } finally {
        setIsLoading(false);
      }
    };
    fetchComplaint();
  }, [id, token]);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const response = await axios.put(
        `http://localhost:5000/api/complaints/${id}`,
        { status, handlingNotes },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (response.data.success) {
        showToast('Changes saved successfully!');
        setTimeout(() => navigate('/admin'), 1000);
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
      <Layout>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-gray-200 border-t-[#0EA5E9] mb-4"></div>
            <div className="text-sm font-semibold text-gray-500">Loading details...</div>
          </div>
        </div>
      </Layout>
    );
  }

  if (!complaint) {
    return (
      <Layout>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="text-center py-20">
            <div className="text-sm font-semibold text-red-500 mb-4">Complaint not found</div>
            <button
              onClick={() => navigate('/admin')}
              className="px-4 py-2 border border-gray-300 rounded-md text-sm text-gray-700 bg-white hover:bg-gray-50 font-semibold"
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden p-8 space-y-8">
          <div className="border-b border-gray-100 pb-4 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-gray-900 tracking-tight">Complaint Details</h2>
              <p className="text-xs text-gray-400 mt-1">{complaint.ticketNumber}</p>
            </div>
            <span
              className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border ${
                complaint.status === 'NEW'
                  ? 'bg-blue-50 text-blue-700 border-blue-200'
                  : complaint.status === 'PROCESS'
                  ? 'bg-amber-50 text-amber-700 border-amber-200'
                  : 'bg-emerald-50 text-emerald-700 border-emerald-200'
              }`}
            >
              {complaint.status}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-gray-50 border border-gray-100 text-gray-400 rounded-md mt-0.5">
                <FiUser className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Employee</span>
                <span className="text-base font-semibold text-gray-900 block mt-0.5">{complaint.user?.fullName}</span>
                <span className="text-xs text-gray-400">{complaint.user?.employeeId} &middot; {complaint.user?.department}</span>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="p-2 bg-gray-50 border border-gray-100 text-gray-400 rounded-md mt-0.5">
                <FiHash className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Email</span>
                <span className="text-base font-semibold text-gray-900 block mt-0.5">{complaint.user?.email}</span>
              </div>
            </div>
            <div className="flex items-start gap-3 sm:col-span-2">
              <div className="p-2 bg-gray-50 border border-gray-100 text-gray-400 rounded-md mt-0.5">
                <FiClock className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Submitted</span>
                <span className="text-sm text-gray-700 block mt-0.5 font-medium">{formatDate(complaint.createdAt)}</span>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <span className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-wider">
              <FiTag className="w-4 h-4" />
              <span>Title</span>
            </span>
            <p className="text-sm text-gray-700 border border-gray-200 bg-gray-50 p-4 rounded-md font-medium">
              {complaint.title}
            </p>
          </div>

          <div className="space-y-2">
            <span className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-wider">
              <FiFileText className="w-4 h-4" />
              <span>Description</span>
            </span>
            <p className="text-sm text-gray-700 whitespace-pre-wrap leading-relaxed border border-gray-200 bg-gray-50 p-5 rounded-md">
              {complaint.description}
            </p>
          </div>

          <div className="pt-6 border-t border-gray-100 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="w-full">
                <label htmlFor="status" className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                  Status
                </label>
                <div className="relative">
                  <select
                    id="status"
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full pl-3 pr-10 py-2.5 border border-gray-300 rounded-md text-sm bg-white focus:outline-none focus:ring-2 focus:ring-sky-100 focus:border-[#0EA5E9] appearance-none text-gray-800 font-semibold cursor-pointer"
                  >
                    <option value="NEW">NEW</option>
                    <option value="PROCESS">PROCESS</option>
                    <option value="DONE">DONE</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-550">
                    <FiChevronDown className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </div>

            <div className="w-full">
              <label htmlFor="handlingNotes" className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                <FiEdit3 className="w-4 h-4" />
                <span>Catatan Penanganan</span>
              </label>
              <textarea
                id="handlingNotes"
                rows="4"
                value={handlingNotes}
                onChange={(e) => setHandlingNotes(e.target.value)}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-sky-100 focus:border-[#0EA5E9] text-gray-700"
                placeholder="Describe the actions taken or instructions for the employee..."
              />
            </div>

            <div className="flex justify-end">
              <button
                onClick={handleSave}
                disabled={isSaving}
                className="px-6 py-2.5 border border-transparent rounded-md shadow-sm text-sm font-semibold text-white bg-[#0EA5E9] hover:bg-[#38BDF8] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#0EA5E9] disabled:opacity-50 transition-all duration-200 flex items-center justify-center"
              >
                {isSaving ? 'Saving Changes...' : 'Save Changes'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
