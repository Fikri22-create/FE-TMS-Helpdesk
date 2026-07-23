import React, { createContext, useContext, useState, useEffect } from 'react';
import { FiCheckCircle, FiAlertCircle } from 'react-icons/fi';

const ToastContext = createContext();

export const useToast = () => useContext(ToastContext);

export const ToastProvider = ({ children }) => {
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        setToast(null);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-3 px-4 py-3 rounded-lg border border-gray-200 shadow-md bg-white">
          {toast.type === 'error' ? (
            <FiAlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
          ) : (
            <FiCheckCircle className="w-5 h-5 text-[#0EA5E9] flex-shrink-0" />
          )}
          <span className="text-sm font-semibold text-gray-800">{toast.message}</span>
        </div>
      )}
    </ToastContext.Provider>
  );
};
