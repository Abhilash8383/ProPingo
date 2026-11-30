"use client";

import { CheckCircle2, X } from "lucide-react";
import { createContext, useCallback, useContext, useState, type AnchorHTMLAttributes, type ReactNode } from "react";

type Toast = { id: number; message: string };
type ToastContextValue = (message: string) => void;

const ToastContext = createContext<ToastContextValue>(() => undefined);

export function useToast() {
  return useContext(ToastContext);
}

export function NotificationProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const notify = useCallback((message: string) => {
    const id = Date.now() + Math.random();
    setToasts((current) => [...current, { id, message }]);
    window.setTimeout(() => {
      setToasts((current) => current.filter((toast) => toast.id !== id));
    }, 3600);
  }, []);

  const dismiss = (id: number) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  };

  return (
    <ToastContext.Provider value={notify}>
      {children}
      <div className="toast-region" aria-live="polite" aria-label="Notifications">
        {toasts.map((toast) => (
          <div className="toast" role="status" key={toast.id}>
            <CheckCircle2 size={18} />
            <span>{toast.message}</span>
            <button type="button" aria-label="Dismiss notification" onClick={() => dismiss(toast.id)}>
              <X size={15} />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function NotificationLink({
  message = "Opening Propingo...",
  children,
  delay = false,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & { message?: string; children: ReactNode; delay?: boolean }) {
  const notify = useToast();

  return (
    <a
      {...props}
      onClick={(event) => {
        notify(message);
        props.onClick?.(event);
        if (delay && props.href && event.currentTarget.target !== "_blank") {
          event.preventDefault();
          window.setTimeout(() => {
            window.location.assign(props.href as string);
          }, 300);
        }
      }}
    >
      {children}
    </a>
  );
}
