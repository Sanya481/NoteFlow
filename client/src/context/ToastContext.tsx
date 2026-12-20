import type React from 'react';
import { createContext, useState } from 'react';
import type { ToastsType } from '@/components/ToastsContainer/Toast/Toast';

type Toast = {
  id: string;
  message: string;
  type: ToastsType;
  timerId?: number;
};

// тип для добавления тоста (без id)
type ToastInput = {
  message: string;
  type: ToastsType;
};

// Это "контракт" того, что будет доступно через хук useToast
interface ToastContextValue {
  toasts: Toast[]; // храним полные тосты
  addToast: (toast: ToastInput) => void; // принимаем только данные
  removeToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextValue | undefined>(undefined);

export const ToastProvider = ({ children }: { children: React.ReactNode }) => {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const removeToast = (id: string) => {
    setToasts((prevToasts) => {
      const toastToRemove = prevToasts.find((toast) => toast.id === id);
      clearTimeout(toastToRemove?.timerId);

      return prevToasts.filter((toast) => toast.id !== id);
    });
  };

  const addToast = ({ message, type }: ToastInput) => {
    const toastId = crypto.randomUUID();

    setToasts((prevToasts) => {
      const newToast = {
        id: toastId,
        message,
        type,
        timerId: setTimeout(() => {
          removeToast(toastId);
        }, 2000) as unknown as number,
      };

      return [...prevToasts, newToast];
    });
  };

  return (
    <ToastContext.Provider value={{ toasts, addToast, removeToast }}>
      {children}
    </ToastContext.Provider>
  );
};

export { ToastContext };
