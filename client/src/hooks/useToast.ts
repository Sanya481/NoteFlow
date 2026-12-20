import { useContext } from 'react';
import { ToastContext } from '@/context/ToastContext';

const useToast = () => {
  const context = useContext(ToastContext);

  // проверка на то, что хук используют в ToastProvider, а не ВНЕ
  if (context === undefined) {
    throw new Error('useToast must be used within a ToastProvider');
  }

  return context;
};

export default useToast;
