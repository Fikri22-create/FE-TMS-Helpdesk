export default function StatusBadge({ status }) {
  const styles = {
    NEW: 'badge-new',
    PROCESS: 'badge-process',
    DONE: 'badge-done',
    ADMIN: 'badge-admin',
    USER: 'badge-user',
  };

  const labels = {
    NEW: 'New',
    PROCESS: 'In Process',
    DONE: 'Done',
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${styles[status] || 'badge-user'}`}>
      {labels[status] || status}
    </span>
  );
}
