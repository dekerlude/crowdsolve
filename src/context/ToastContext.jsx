import { createContext, useCallback, useContext, useState } from 'react';

const ToastContext = createContext(() => {});

export function ToastProvider({ children }) {
  const [message, setMessage] = useState('');
  const showToast = useCallback((text) => {
    setMessage(text);
    window.clearTimeout(window.toastTimer);
    window.toastTimer = window.setTimeout(() => setMessage(''), 2600);
  }, []);
  return <ToastContext.Provider value={showToast}>{children}{message && <div className="toast" role="status">{message}</div>}</ToastContext.Provider>;
}

export function useToast() { return useContext(ToastContext); }
