import { useEffect, useState, useCallback } from 'react';
import Sidebar from '../components/Sidebar';
import PageHeader from '../components/ui/PageHeader';
import Spinner from '../components/ui/Spinner';
import api from '../lib/api';
import { FiBarChart2, FiFileText, FiClock, FiCheckCircle, FiAlertCircle, FiUsers, FiTrendingUp } from 'react-icons/fi';

export default function Reports() {
  const [report, setReport] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const fetchReport = useCallback(async () => {
    setIsLoading(true);
    try {
      const params = {};
      if (startDate) params.startDate = startDate;
      if (endDate) params.endDate = endDate;
      const response = await api.get('/complaints/reports', { params });
      if (response.data.success) {
        setReport(response.data.data);
      }
    } catch {
    } finally {
      setIsLoading(false);
    }
  }, [startDate, endDate]);

  useEffect(() => {
    fetchReport();
  }, [fetchReport]);

  const handleFilter = () => {
    fetchReport();
  };

  const maxDeptCount = report ? Math.max(...report.departmentData.map(d => d.count), 1) : 1;
  const maxMonthCount = report ? Math.max(...report.monthlyData.map(m => m.count), 1) : 1;

  if (isLoading) {
    return (
      <Sidebar>
        <Spinner text="Loading reports..." />
      </Sidebar>
    );
  }

  return (
    <Sidebar>
      <div className="space-y-6 animate-fade-in">
        <PageHeader
          title="Reports"
          description="Comprehensive analytics and insights for the helpdesk."
        />

        <div className="card p-5">
          <div className="flex flex-col sm:flex-row items-end gap-3">
            <div className="w-full sm:w-auto">
              <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1.5">Start Date</label>
              <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="input-field" />
            </div>
            <div className="w-full sm:w-auto">
              <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1.5">End Date</label>
              <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="input-field" />
            </div>
            <button onClick={handleFilter} className="btn-primary">
              Apply Filter
            </button>
          </div>
        </div>

        {report && (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {[
                { label: 'Total', value: report.totalComplaints, icon: FiFileText, color: 'text-primary-500', bg: 'bg-primary-50 dark:bg-primary-900/20' },
                { label: 'New', value: report.newCount, icon: FiAlertCircle, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/20' },
                { label: 'Process', value: report.processCount, icon: FiClock, color: 'text-amber-500', bg: 'bg-amber-50 dark:bg-amber-900/20' },
                { label: 'Done', value: report.doneCount, icon: FiCheckCircle, color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
                { label: 'Users', value: report.totalUsers, icon: FiUsers, color: 'text-purple-500', bg: 'bg-purple-50 dark:bg-purple-900/20' },
                { label: 'Rate', value: `${report.completionRate}%`, icon: FiTrendingUp, color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
              ].map((card) => (
                <div key={card.label} className="stat-card">
                  <div className={`p-2.5 rounded-xl ${card.bg}`}>
                    <card.icon className={`w-5 h-5 ${card.color}`} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">{card.label}</p>
                    <p className="text-xl font-bold text-gray-900 dark:text-white">{card.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="card p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 rounded-xl bg-primary-50 dark:bg-primary-900/20">
                    <FiBarChart2 className="w-5 h-5 text-primary-500" />
                  </div>
                  <h3 className="text-base font-bold text-gray-900 dark:text-white">By Department</h3>
                </div>
                {report.departmentData.length === 0 ? (
                  <p className="text-sm text-gray-500 dark:text-gray-400 text-center py-8">No data available</p>
                ) : (
                  <div className="space-y-4">
                    {report.departmentData.map((dept) => (
                      <div key={dept.department}>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">{dept.department}</span>
                          <span className="text-sm font-bold text-gray-900 dark:text-white">{dept.count}</span>
                        </div>
                        <div className="h-3 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary-500 rounded-full transition-all duration-500"
                            style={{ width: `${(dept.count / maxDeptCount) * 100}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="card p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 rounded-xl bg-primary-50 dark:bg-primary-900/20">
                    <FiTrendingUp className="w-5 h-5 text-primary-500" />
                  </div>
                  <h3 className="text-base font-bold text-gray-900 dark:text-white">Monthly Trend</h3>
                </div>
                {report.monthlyData.length === 0 ? (
                  <p className="text-sm text-gray-500 dark:text-gray-400 text-center py-8">No data available</p>
                ) : (
                  <div className="flex items-end gap-2 h-40">
                    {report.monthlyData.map((m) => (
                      <div key={m.month} className="flex-1 flex flex-col items-center gap-1">
                        <div
                          className="w-full bg-primary-500 rounded-t-lg transition-all duration-500 min-h-[4px]"
                          style={{ height: `${(m.count / maxMonthCount) * 100}%` }}
                          title={`${m.month}: ${m.count}`}
                        />
                        <span className="text-[10px] font-semibold text-gray-400 dark:text-gray-500">{m.month.slice(5)}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </Sidebar>
  );
}
