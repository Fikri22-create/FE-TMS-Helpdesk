import { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../components/Toast';
import Sidebar from '../components/Sidebar';
import PageHeader from '../components/ui/PageHeader';
import StatusBadge from '../components/ui/StatusBadge';
import Pagination from '../components/ui/Pagination';
import Spinner from '../components/ui/Spinner';
import EmptyState from '../components/ui/EmptyState';
import SearchInput from '../components/ui/SearchInput';
import api from '../lib/api';
import { FiPlus, FiEye, FiInbox, FiFilter } from 'react-icons/fi';

export default function Complaints() {
  const { user } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [complaints, setComplaints] = useState([]);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('ALL');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ title: '', description: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isAdmin = user?.role === 'ADMIN';

  const fetchComplaints = useCallback(async () => {
    setIsLoading(true);
    try {
      const params = { page };
      if (search) params.search = search;
      if (status !== 'ALL') params.status = status;
      const response = await api.get('/complaints', { params });
      if (response.data.success) {
        setComplaints(response.data.data);
        setTotalPages(response.data.pagination.totalPages);
      }
    } catch {
      // Error handled by interceptor
    } finally {
      setIsLoading(false);
    }
  }, [page, search, status]);

  useEffect(() => {
    fetchComplaints();
  }, [fetchComplaints]);

  const handleSearchChange = (val) => {
    setSearch(val);
    setPage(1);
  };

  const handleStatusChange = (val) => {
    setStatus(val);
    setPage(1);
  };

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
      const response = await api.post('/complaints', formData);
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
    if (!dateStr) return '';
    const d = new Date(dateStr);
    return d.toLocaleDateString() + ' ' + d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <Sidebar>
      <div className="space-y-6 animate-fade-in">
        <PageHeader
          title={isAdmin ? 'All Complaints' : 'My Complaints'}
          description={isAdmin ? 'View and manage all IT complaint tickets.' : 'View and submit your IT complaint tickets.'}
          action={
            !isAdmin && (
              <button onClick={() => setShowForm(!showForm)} className="btn-primary">
                <FiPlus className="w-4 h-4" />
                <span>New Complaint</span>
              </button>
            )
          }
        />

        {showForm && !isAdmin && (
          <div className="card p-6 animate-slide-down">
            <h3 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4">Submit New Complaint</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">Title</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="input-field"
                  placeholder="Brief summary of your issue"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">Description</label>
                <textarea
                  rows="4"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="input-field resize-none"
                  placeholder="Provide a detailed description (minimum 10 characters)"
                />
              </div>
              <div className="flex gap-3">
                <button type="submit" disabled={isSubmitting} className="btn-primary">
                  {isSubmitting ? 'Submitting...' : 'Submit'}
                </button>
                <button type="button" onClick={() => setShowForm(false)} className="btn-secondary">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="card overflow-hidden">
          <div className="p-5 border-b border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="relative">
              <FiFilter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
              <select
                value={status}
                onChange={(e) => handleStatusChange(e.target.value)}
                className="input-field pl-9 pr-8 w-full sm:w-40 appearance-none cursor-pointer"
              >
                <option value="ALL">All Status</option>
                <option value="NEW">New</option>
                <option value="PROCESS">In Process</option>
                <option value="DONE">Done</option>
              </select>
            </div>
            <SearchInput value={search} onChange={handleSearchChange} placeholder="Search tickets..." />
          </div>

          <div className="overflow-x-auto">
            {isLoading ? (
              <Spinner text="Loading complaints..." />
            ) : complaints.length === 0 ? (
              <EmptyState
                icon={FiInbox}
                title="No complaints found"
                description="No complaints match your search or filter criteria."
              />
            ) : (
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-800">
                <thead className="bg-gray-50 dark:bg-gray-800/50">
                  <tr>
                    <th className="table-header">No</th>
                    <th className="table-header">Ticket</th>
                    <th className="table-header">Title</th>
                    {isAdmin && <th className="table-header">Employee</th>}
                    <th className="table-header">Status</th>
                    <th className="table-header">Created</th>
                    <th className="table-header">Action</th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-100 dark:divide-gray-800">
                  {complaints.map((c, index) => (
                    <tr key={c.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors duration-150">
                      <td className="table-cell text-gray-500 dark:text-gray-400 font-medium">{(page - 1) * 10 + index + 1}</td>
                      <td className="table-cell text-primary-500 font-bold">{c.ticketNumber}</td>
                      <td className="table-cell text-gray-900 dark:text-white font-medium max-w-xs truncate">{c.title}</td>
                      {isAdmin && (
                        <td className="table-cell">
                          <div className="text-gray-900 dark:text-white font-medium">{c.user?.fullName}</div>
                          <div className="text-xs text-gray-400 dark:text-gray-500">{c.user?.employeeId}</div>
                        </td>
                      )}
                      <td className="table-cell"><StatusBadge status={c.status} /></td>
                      <td className="table-cell text-gray-400 dark:text-gray-500 font-medium whitespace-nowrap">{formatDate(c.createdAt)}</td>
                      <td className="table-cell">
                        <button
                          onClick={() => navigate(isAdmin ? `/admin/complaints/${c.id}` : `/employee/complaints/${c.id}`)}
                          className="flex items-center gap-1 text-primary-500 hover:text-primary-600 font-bold transition-colors"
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

          <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
        </div>
      </div>
    </Sidebar>
  );
}
