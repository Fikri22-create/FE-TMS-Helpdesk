import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { FiCheckCircle, FiAlertCircle, FiX } from 'react-icons/fi';

const ToastContext = createContext();

export function useToast() {
  return useContext(ToastContext);
}

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
  }, []);

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-3 px-4 py-3 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-lg bg-white dark:bg-gray-900 animate-slide-up">
          {toast.type === 'error' ? (
            <FiAlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
          ) : (
            <FiCheckCircle className="w-5 h-5 text-primary-500 flex-shrink-0" />
          )}
          <span className="text-sm font-semibold text-gray-800 dark:text-gray-200">{toast.message}</span>
          <button
            onClick={() => setToast(null)}
            className="ml-2 p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 rounded-md transition-colors"
          >
            <FiX className="w-4 h-4" />
          </button>
        </div>
      )}
    </ToastContext.Provider>
  );
}
