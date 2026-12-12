import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

const ToastContext = createContext(() => {});

// Keep one timer so a new message gets its full display time.
export function ToastProvider({ children }) {
  const [message, setMessage] = useState('');
  const timer = useRef(null);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const showToast = useCallback((text) => {
    setMessage(text);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setMessage(''), 2600);
  }, []);
  return <ToastContext.Provider value={showToast}>{children}{message && <div className="toast" role="status">{message}</div>}</ToastContext.Provider>;
}

export function useToast() { return useContext(ToastContext); }
