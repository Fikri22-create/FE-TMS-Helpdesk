import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import Sidebar from '../components/Sidebar';
import StatCard from '../components/ui/StatCard';
import StatusBadge from '../components/ui/StatusBadge';
import Spinner from '../components/ui/Spinner';
import api from '../lib/api';
import {
  FiFileText,
  FiAlertCircle,
  FiClock,
  FiCheckCircle,
  FiUsers,
  FiInbox,
  FiActivity,
  FiArrowRight,
} from 'react-icons/fi';

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [recentComplaints, setRecentComplaints] = useState([]);
  const [activities, setActivities] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsRes, recentRes, activityRes] = await Promise.all([
          api.get('/complaints/stats'),
          api.get('/complaints/recent'),
          api.get('/complaints/activity'),
        ]);
        if (statsRes.data.success) setStats(statsRes.data.data);
        if (recentRes.data.success) setRecentComplaints(recentRes.data.data);
        if (activityRes.data.success) setActivities(activityRes.data.data);
      } catch {
        // Error handled by interceptor
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    const now = new Date();
    const diff = now - d;
    if (diff < 60000) return 'Just now';
    if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
    return d.toLocaleDateString();
  };

  const statCards = stats ? [
    { label: 'Total', value: stats.totalComplaints, icon: FiFileText, color: 'text-primary-500', bgColor: 'bg-primary-50 dark:bg-primary-900/20' },
    { label: 'New', value: stats.newCount, icon: FiAlertCircle, color: 'text-blue-500', bgColor: 'bg-blue-50 dark:bg-blue-900/20' },
    { label: 'In Process', value: stats.processCount, icon: FiClock, color: 'text-amber-500', bgColor: 'bg-amber-50 dark:bg-amber-900/20' },
    { label: 'Done', value: stats.doneCount, icon: FiCheckCircle, color: 'text-emerald-500', bgColor: 'bg-emerald-50 dark:bg-emerald-900/20' },
    ...(user?.role === 'ADMIN' ? [
      { label: 'Users', value: stats.totalEmployees, icon: FiUsers, color: 'text-purple-500', bgColor: 'bg-purple-50 dark:bg-purple-900/20' },
    ] : []),
  ] : [];

  const complaintsPath = user?.role === 'ADMIN' ? '/admin/complaints' : '/employee/complaints';

  if (isLoading) {
    return (
      <Sidebar>
        <Spinner text="Loading dashboard..." />
      </Sidebar>
    );
  }

  return (
    <Sidebar>
      <div className="space-y-6 animate-fade-in">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">
            Welcome back, {user?.fullName}
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Here's what's happening with your helpdesk today.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {statCards.map((card, i) => (
            <div key={card.label} className="animate-slide-up" style={{ animationDelay: `${i * 0.05}s` }}>
              <StatCard {...card} />
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 card">
            <div className="flex items-center justify-between p-5 border-b border-gray-100 dark:border-gray-800">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-primary-50 dark:bg-primary-900/20">
                  <FiInbox className="w-5 h-5 text-primary-500" />
                </div>
                <h3 className="text-base font-bold text-gray-900 dark:text-white">Recent Complaints</h3>
              </div>
              <button
                onClick={() => navigate(complaintsPath)}
                className="flex items-center gap-1 text-sm font-semibold text-primary-500 hover:text-primary-600 transition-colors"
              >
                View All <FiArrowRight className="w-4 h-4" />
              </button>
            </div>
            {recentComplaints.length === 0 ? (
              <div className="p-10 text-center">
                <FiInbox className="w-8 h-8 text-gray-300 dark:text-gray-600 mx-auto mb-2" />
                <p className="text-sm text-gray-500 dark:text-gray-400">No complaints yet</p>
              </div>
            ) : (
              <div className="divide-y divide-gray-100 dark:divide-gray-800">
                {recentComplaints.map((c) => (
                  <div
                    key={c.id}
                    onClick={() => navigate(user?.role === 'ADMIN' ? `/admin/complaints/${c.id}` : `/employee/complaints/${c.id}`)}
                    className="flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-gray-800/50 cursor-pointer transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="text-xs font-bold text-primary-500 whitespace-nowrap">{c.ticketNumber}</span>
                      <span className="text-sm font-semibold text-gray-900 dark:text-white truncate">{c.title}</span>
                    </div>
                    <StatusBadge status={c.status} />
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="card">
            <div className="flex items-center gap-3 p-5 border-b border-gray-100 dark:border-gray-800">
              <div className="p-2 rounded-xl bg-primary-50 dark:bg-primary-900/20">
                <FiActivity className="w-5 h-5 text-primary-500" />
              </div>
              <h3 className="text-base font-bold text-gray-900 dark:text-white">Recent Activity</h3>
            </div>
            {activities.length === 0 ? (
              <div className="p-10 text-center">
                <FiActivity className="w-8 h-8 text-gray-300 dark:text-gray-600 mx-auto mb-2" />
                <p className="text-sm text-gray-500 dark:text-gray-400">No activity yet</p>
              </div>
            ) : (
              <div className="divide-y divide-gray-100 dark:divide-gray-800 max-h-80 overflow-y-auto">
                {activities.map((a) => (
                  <div key={a.id} className="p-4">
                    <div className="flex items-center gap-2 mb-1">
                      <StatusBadge status={a.status} />
                      <span className="text-xs font-bold text-primary-500">{a.ticketNumber}</span>
                    </div>
                    <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">{a.title}</p>
                    <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">{formatDate(a.date)}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {stats && stats.totalComplaints > 0 && (
          <div className="card p-5">
            <h3 className="text-base font-bold text-gray-900 dark:text-white mb-4">Status Distribution</h3>
            <div className="flex items-center gap-2 h-6 rounded-full overflow-hidden bg-gray-100 dark:bg-gray-800">
              {stats.totalComplaints > 0 && (
                <>
                  <div
                    className="h-full bg-primary-500 rounded-full transition-all duration-500"
                    style={{ width: `${(stats.newCount / stats.totalComplaints) * 100}%` }}
                    title={`New: ${stats.newCount}`}
                  />
                  <div
                    className="h-full bg-amber-500 rounded-full transition-all duration-500"
                    style={{ width: `${(stats.processCount / stats.totalComplaints) * 100}%` }}
                    title={`In Process: ${stats.processCount}`}
                  />
                  <div
                    className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                    style={{ width: `${(stats.doneCount / stats.totalComplaints) * 100}%` }}
                    title={`Done: ${stats.doneCount}`}
                  />
                </>
              )}
            </div>
            <div className="flex items-center gap-6 mt-3">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-primary-500" />
                <span className="text-xs font-semibold text-gray-600 dark:text-gray-400">New ({stats.newCount})</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-amber-500" />
                <span className="text-xs font-semibold text-gray-600 dark:text-gray-400">In Process ({stats.processCount})</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-emerald-500" />
                <span className="text-xs font-semibold text-gray-600 dark:text-gray-400">Done ({stats.doneCount})</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </Sidebar>
  );
}
