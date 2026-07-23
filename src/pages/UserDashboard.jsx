import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../components/AuthContext';
import { useToast } from '../components/Toast';
import Layout from '../components/Layout';
import { FiPlus, FiFileText, FiEye } from 'react-icons/fi';

export default function UserDashboard() {
  const [complaints, setComplaints] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ title: '', description: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { token } = useAuth();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const fetchComplaints = async () => {
    setIsLoading(true);
    try {
      const response = await axios.get('http://localhost:5000/api/complaints', {
        headers: { Authorization: `Bearer ${token}` },
        params: { page },
      });
      if (response.data.success) {
        setComplaints(response.data.data);
        setTotalPages(response.data.pagination.totalPages);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, [page, token]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.description.trim()) {
      showToast('Title and description are required', 'error');
      return;
    }
    if (formData.description.trim().length < 10) {
      showToast('Description must be at least 10 characters', 'error');
      return;
    }
    setIsSubmitting(true);
    try {
      const response = await axios.post('http://localhost:5000/api/complaints', formData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (response.data.success) {
        showToast('Complaint submitted successfully!');
        setFormData({ title: '', description: '' });
        setShowForm(false);
        fetchComplaints();
      }
    } catch (err) {
      showToast(err.response?.data?.error || 'Failed to submit complaint', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString() + ' ' + d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-gray-900 tracking-tight">My Complaints</h2>
              <p className="text-xs text-gray-500 mt-1">View and submit your IT complaint tickets.</p>
            </div>
            <button
              onClick={() => setShowForm(!showForm)}
              className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#0EA5E9] hover:bg-[#38BDF8] rounded-md transition-all duration-200"
            >
              <FiPlus className="w-4 h-4" />
              <span>New Complaint</span>
            </button>
          </div>

          {showForm && (
            <div className="p-6 border-b border-gray-100 bg-gray-50">
              <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wider mb-4">Submit New Complaint</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="title" className="block text-sm font-semibold text-gray-700 mb-1">Title</label>
                  <input
                    id="title"
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-sky-100 focus:border-[#0EA5E9]"
                    placeholder="Brief summary of your issue"
                  />
                </div>
                <div>
                  <label htmlFor="description" className="block text-sm font-semibold text-gray-700 mb-1">Description</label>
                  <textarea
                    id="description"
                    rows="4"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-sky-100 focus:border-[#0EA5E9]"
                    placeholder="Provide a detailed description of your issue (minimum 10 characters)"
                  />
                </div>
                <div className="flex gap-3">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-semibold text-white bg-[#0EA5E9] hover:bg-[#38BDF8] disabled:opacity-50 transition-all duration-200"
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="px-4 py-2 border border-gray-300 rounded-md text-sm font-semibold text-gray-700 bg-white hover:bg-gray-50 transition-all duration-200"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          <div className="overflow-x-auto">
            {isLoading ? (
              <div className="text-center py-20">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-gray-200 border-t-[#0EA5E9] mb-4"></div>
                <div className="text-sm font-semibold text-gray-500">Loading complaints...</div>
              </div>
            ) : complaints.length === 0 ? (
              <div className="text-center py-20 px-4">
                <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-gray-50 border border-gray-200 text-gray-400 mb-4">
                  <FiFileText className="w-6 h-6" />
                </div>
                <h3 className="text-base font-semibold text-gray-900">No complaints yet</h3>
                <p className="mt-1 text-sm text-gray-500">Click "New Complaint" to submit your first ticket.</p>
              </div>
            ) : (
              <table className="min-w-full divide-y divide-gray-200 text-left">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider">No</th>
                    <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider">Ticket</th>
                    <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider">Title</th>
                    <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider">Created</th>
                    <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider">Action</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-100">
                  {complaints.map((c, index) => (
                    <tr key={c.id} className="hover:bg-gray-50/80 transition-colors duration-150">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 font-medium">{(page - 1) * 10 + index + 1}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-[#0EA5E9] font-bold">{c.ticketNumber}</td>
                      <td className="px-6 py-4 text-sm text-gray-700 font-medium">{c.title}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold border ${
                          c.status === 'NEW'
                            ? 'bg-blue-50 text-blue-700 border-blue-200'
                            : c.status === 'PROCESS'
                            ? 'bg-amber-50 text-amber-700 border-amber-200'
                            : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        }`}>
                          {c.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400 font-medium">{formatDate(c.createdAt)}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <button
                          onClick={() => navigate(`/dashboard/complaints/${c.id}`)}
                          className="flex items-center gap-1 text-[#0EA5E9] hover:text-[#38BDF8] font-bold transition-colors"
                        >
                          <FiEye className="w-4 h-4" />
                          <span>Detail</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
          {!isLoading && totalPages > 1 && (
            <div className="flex justify-between items-center p-6 border-t border-gray-100">
              <button
                onClick={() => setPage((p) => Math.max(p - 1, 1))}
                disabled={page === 1}
                className="px-3 py-1.5 border border-gray-300 rounded-md text-sm font-semibold text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200"
              >
                Prev
              </button>
              <span className="text-sm font-semibold text-gray-500">Page {page} of {totalPages}</span>
              <button
                onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
                disabled={page === totalPages}
                className="px-3 py-1.5 border border-gray-300 rounded-md text-sm font-semibold text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200"
              >
                Next
              </button>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
