import { useEffect, useState, useCallback } from 'react';
import { useToast } from '../components/Toast';
import Sidebar from '../components/Sidebar';
import PageHeader from '../components/ui/PageHeader';
import Modal from '../components/ui/Modal';
import Pagination from '../components/ui/Pagination';
import Spinner from '../components/ui/Spinner';
import EmptyState from '../components/ui/EmptyState';
import StatusBadge from '../components/ui/StatusBadge';
import SearchInput from '../components/ui/SearchInput';
import api from '../lib/api';
import { FiPlus, FiEdit2, FiTrash2, FiInbox } from 'react-icons/fi';

const emptyForm = {
  fullName: '',
  department: '',
  position: '',
  email: '',
  password: '',
  role: 'USER',
};

export default function Employees() {
  const { showToast } = useToast();
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('ALL');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(emptyForm);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchEmployees = useCallback(async () => {
    setIsLoading(true);
    try {
      const params = { page };
      if (search) params.search = search;
      if (roleFilter !== 'ALL') params.role = roleFilter;
      const response = await api.get('/employees', { params });
      if (response.data.success) {
        setEmployees(response.data.data);
        setTotalPages(response.data.pagination.totalPages);
      }
    } catch {
    } finally {
      setIsLoading(false);
    }
  }, [page, search, roleFilter]);

  useEffect(() => {
    fetchEmployees();
  }, [fetchEmployees]);

  const openCreate = () => {
    setEditingId(null);
    setFormData(emptyForm);
    setShowModal(true);
  };

  const openEdit = (emp) => {
    setEditingId(emp.id);
    setFormData({
      fullName: emp.fullName,
      department: emp.department,
      position: emp.position,
      email: emp.email,
      password: '',
      role: emp.role,
    });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      if (editingId) {
        const data = { ...formData };
        if (!data.password) delete data.password;
        await api.put(`/employees/${editingId}`, data);
        showToast('Employee updated successfully!');
      } else {
        await api.post('/employees', formData);
        showToast('Employee created successfully!');
      }
      setShowModal(false);
      fetchEmployees();
    } catch (err) {
      showToast(err.response?.data?.error || 'Operation failed', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this employee?')) return;
    try {
      await api.delete(`/employees/${id}`);
      showToast('Employee deleted successfully!');
      fetchEmployees();
    } catch (err) {
      showToast(err.response?.data?.error || 'Failed to delete employee', 'error');
    }
  };

  const formatDate = (dateStr) => new Date(dateStr).toLocaleDateString();

  return (
    <Sidebar>
      <div className="space-y-6 animate-fade-in">
        <PageHeader
          title="Employee Management"
          description="Manage employee accounts and roles."
          action={
            <button onClick={openCreate} className="btn-primary">
              <FiPlus className="w-4 h-4" />
              <span>Add Employee</span>
            </button>
          }
        />

        <div className="card overflow-hidden">
          <div className="p-5 border-b border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row sm:items-center gap-3">
            <select
              value={roleFilter}
              onChange={(e) => { setRoleFilter(e.target.value); setPage(1); }}
              className="input-field w-full sm:w-36 appearance-none cursor-pointer"
            >
              <option value="ALL">All Roles</option>
              <option value="ADMIN">Admin</option>
              <option value="USER">User</option>
            </select>
            <SearchInput value={search} onChange={(v) => { setSearch(v); setPage(1); }} placeholder="Search employees..." />
          </div>

          <div className="overflow-x-auto">
            {isLoading ? (
              <Spinner text="Loading employees..." />
            ) : employees.length === 0 ? (
              <EmptyState icon={FiInbox} title="No employees found" description="Click 'Add Employee' to create one." />
            ) : (
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                <thead className="bg-gray-50 dark:bg-gray-800">
                  <tr>
                    <th className="table-header">No</th>
                    <th className="table-header">Employee ID</th>
                    <th className="table-header">Name</th>
                    <th className="table-header">Department</th>
                    <th className="table-header">Position</th>
                    <th className="table-header">Email</th>
                    <th className="table-header">Role</th>
                    <th className="table-header">Joined</th>
                    <th className="table-header">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-100 dark:divide-gray-700">
                  {employees.map((emp, index) => (
                    <tr key={emp.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors duration-150">
                      <td className="table-cell text-gray-500 dark:text-gray-400 font-medium">{(page - 1) * 10 + index + 1}</td>
                      <td className="table-cell text-primary-500 font-bold">{emp.employeeId}</td>
                      <td className="table-cell font-semibold text-gray-900 dark:text-white">{emp.fullName}</td>
                      <td className="table-cell text-gray-600 dark:text-gray-400">{emp.department}</td>
                      <td className="table-cell text-gray-600 dark:text-gray-400">{emp.position}</td>
                      <td className="table-cell text-gray-500 dark:text-gray-400">{emp.email}</td>
                      <td className="table-cell"><StatusBadge status={emp.role} /></td>
                      <td className="table-cell text-gray-400 dark:text-gray-500 font-medium whitespace-nowrap">{formatDate(emp.createdAt)}</td>
                      <td className="table-cell">
                        <div className="flex items-center gap-1">
                          <button onClick={() => openEdit(emp)} className="p-2 text-gray-400 hover:text-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg transition-all" title="Edit">
                            <FiEdit2 className="w-4 h-4" />
                          </button>
                          <button onClick={() => handleDelete(emp.id)} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all" title="Delete">
                            <FiTrash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
        </div>

        <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={editingId ? 'Edit Employee' : 'Add Employee'}>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">Full Name</label>
              <input type="text" value={formData.fullName} onChange={(e) => setFormData({ ...formData, fullName: e.target.value })} className="input-field" required />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">Department</label>
                <input type="text" value={formData.department} onChange={(e) => setFormData({ ...formData, department: e.target.value })} className="input-field" required />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">Position</label>
                <input type="text" value={formData.position} onChange={(e) => setFormData({ ...formData, position: e.target.value })} className="input-field" required />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">Email</label>
              <input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="input-field" required />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
                {editingId ? 'New Password (leave blank to keep)' : 'Password'}
              </label>
              <input type="password" value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} className="input-field" required={!editingId} />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">Role</label>
              <select value={formData.role} onChange={(e) => setFormData({ ...formData, role: e.target.value })} className="input-field appearance-none cursor-pointer">
                <option value="USER">USER</option>
                <option value="ADMIN">ADMIN</option>
              </select>
            </div>
            <div className="flex gap-3 pt-4">
              <button type="submit" disabled={isSubmitting} className="btn-primary flex-1">
                {isSubmitting ? 'Saving...' : editingId ? 'Update Employee' : 'Create Employee'}
              </button>
              <button type="button" onClick={() => setShowModal(false)} className="btn-secondary">
                Cancel
              </button>
            </div>
          </form>
        </Modal>
      </div>
    </Sidebar>
  );
}
