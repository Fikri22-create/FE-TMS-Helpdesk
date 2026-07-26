export default function Spinner({ size = 'h-8 w-8', text = 'Loading...' }) {
  return (
    <div className="text-center py-20">
      <div className={`inline-block animate-spin rounded-full ${size} border-4 border-gray-200 dark:border-gray-700 border-t-primary-500 mb-4`} />
      {text && <div className="text-sm font-semibold text-gray-500 dark:text-gray-400">{text}</div>}
    </div>
  );
}
