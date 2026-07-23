import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../components/AuthContext';
import Layout from '../components/Layout';
import {
  FiSearch,
  FiInbox,
  FiChevronLeft,
  FiChevronRight,
  FiFilter,
  FiEye,
  FiAlertCircle,
  FiClock,
  FiCheckCircle,
  FiUsers,
  FiFileText,
} from 'react-icons/fi';

export default function AdminDashboard() {
  const [complaints, setComplaints] = useState([]);
  const [stats, setStats] = useState(null);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('ALL');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const { token } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const [complaintsRes, statsRes] = await Promise.all([
          axios.get('http://localhost:5000/api/complaints', {
            headers: { Authorization: `Bearer ${token}` },
            params: { page, search, status },
          }),
          axios.get('http://localhost:5000/api/complaints/stats', {
            headers: { Authorization: `Bearer ${token}` },
          }),
        ]);

        if (complaintsRes.data.success) {
          setComplaints(complaintsRes.data.data);
          setTotalPages(complaintsRes.data.pagination.totalPages);
        }
        if (statsRes.data.success) {
          setStats(statsRes.data.data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [page, search, status, token]);

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
    setPage(1);
  };

  const handleStatusChange = (e) => {
    setStatus(e.target.value);
    setPage(1);
  };

  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString() + ' ' + d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const statCards = stats ? [
    { label: 'Total Complaints', value: stats.totalComplaints, icon: FiFileText, color: 'bg-sky-50 text-[#0EA5E9] border-sky-200' },
    { label: 'New', value: stats.newCount, icon: FiAlertCircle, color: 'bg-blue-50 text-blue-700 border-blue-200' },
    { label: 'In Process', value: stats.processCount, icon: FiClock, color: 'bg-amber-50 text-amber-700 border-amber-200' },
    { label: 'Done', value: stats.doneCount, icon: FiCheckCircle, color: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
    { label: 'Total Employees', value: stats.totalEmployees, icon: FiUsers, color: 'bg-purple-50 text-purple-700 border-purple-200' },
  ] : [];

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {stats && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
            {statCards.map((card) => (
              <div key={card.label} className={`border rounded-lg p-4 ${card.color}`}>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white/60 rounded-md">
                    <card.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold opacity-75">{card.label}</p>
                    <p className="text-2xl font-bold">{card.value}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-gray-900 tracking-tight">All Complaints</h2>
              <p className="text-xs text-gray-500 mt-1">View and manage all IT complaint tickets.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative">
                <FiFilter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                <select
                  value={status}
                  onChange={handleStatusChange}
                  className="pl-9 pr-8 py-2 border border-gray-300 rounded-md text-sm bg-white focus:outline-none focus:ring-2 focus:ring-sky-100 focus:border-[#0EA5E9] appearance-none text-gray-700 font-semibold cursor-pointer w-full sm:w-44"
                >
                  <option value="ALL">All Status</option>
                  <option value="NEW">New</option>
                  <option value="PROCESS">In Process</option>
                  <option value="DONE">Done</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-500">
                  <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                    <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                  </svg>
                </div>
              </div>
              <div className="relative">
                <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search name, email, ID, ticket..."
                  value={search}
                  onChange={handleSearchChange}
                  className="pl-9 pr-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-sky-100 focus:border-[#0EA5E9] placeholder-gray-400 text-gray-700 w-full sm:w-72"
                />
              </div>
            </div>
          </div>
          <div className="overflow-x-auto">
            {isLoading ? (
              <div className="text-center py-20">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-gray-200 border-t-[#0EA5E9] mb-4"></div>
                <div className="text-sm font-semibold text-gray-500">Retrieving tickets...</div>
              </div>
            ) : complaints.length === 0 ? (
              <div className="text-center py-20 px-4">
                <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-gray-50 border border-gray-200 text-gray-400 mb-4">
                  <FiInbox className="w-6 h-6" />
                </div>
                <h3 className="text-base font-semibold text-gray-900">No complaints found</h3>
                <p className="mt-1 text-sm text-gray-500 max-w-xs mx-auto">
                  No complaints match your search or filter criteria.
                </p>
              </div>
            ) : (
              <table className="min-w-full divide-y divide-gray-200 text-left">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider">No</th>
                    <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider">Ticket</th>
                    <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider">Title</th>
                    <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider">Employee</th>
                    <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider">Created</th>
                    <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider">Action</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-100">
                  {complaints.map((c, index) => {
                    const rowNumber = (page - 1) * 10 + index + 1;
                    return (
                      <tr key={c.id} className="hover:bg-gray-50/80 transition-colors duration-150">
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 font-medium">{rowNumber}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-[#0EA5E9] font-bold">{c.ticketNumber}</td>
                        <td className="px-6 py-4 text-sm text-gray-700 max-w-xs truncate font-medium">{c.title}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                          <div>{c.user?.fullName}</div>
                          <div className="text-xs text-gray-400">{c.user?.employeeId}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold border ${
                              c.status === 'NEW'
                                ? 'bg-blue-50 text-blue-700 border-blue-200'
                                : c.status === 'PROCESS'
                                ? 'bg-amber-50 text-amber-700 border-amber-200'
                                : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            }`}
                          >
                            {c.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400 font-medium">{formatDate(c.createdAt)}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          <button
                            onClick={() => navigate(`/admin/complaints/${c.id}`)}
                            className="flex items-center gap-1 text-[#0EA5E9] hover:text-[#38BDF8] font-bold transition-colors"
                          >
                            <FiEye className="w-4 h-4" />
                            <span>Detail</span>
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>
          {!isLoading && totalPages > 1 && (
            <div className="flex justify-between items-center p-6 border-t border-gray-100">
              <button
                onClick={() => setPage((p) => Math.max(p - 1, 1))}
                disabled={page === 1}
                className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-300 rounded-md text-sm font-semibold text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200"
              >
                <FiChevronLeft className="w-4 h-4" />
                <span>Prev</span>
              </button>
              <span className="text-sm font-semibold text-gray-500">
                Page {page} of {totalPages}
              </span>
              <button
                onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
                disabled={page === totalPages}
                className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-300 rounded-md text-sm font-semibold text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200"
              >
                <span>Next</span>
                <FiChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
