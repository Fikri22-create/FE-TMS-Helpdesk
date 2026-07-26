export default function StatCard({ icon: Icon, label, value, color = 'text-primary-500', bgColor = 'bg-primary-50 dark:bg-primary-900/20' }) {
  return (
    <div className="stat-card animate-fade-in">
      <div className={`p-3 rounded-xl ${bgColor}`}>
        <Icon className={`w-5 h-5 ${color}`} />
      </div>
      <div>
        <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">{label}</p>
        <p className="text-2xl font-bold text-gray-900 dark:text-white">{value}</p>
      </div>
    </div>
  );
}
