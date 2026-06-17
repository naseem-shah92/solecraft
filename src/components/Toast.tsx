import React, { useEffect } from 'react';
import { X, Check } from 'lucide-react';

interface ToastProps {
  message: string;
  type: 'success' | 'info';
  onClose: () => void;
}

export default function Toast({ message, type, onClose }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-brand-black text-white px-5 py-4 shadow-2xl border border-brand-gold/40 animate-fade-in-up uppercase tracking-widest text-xs font-serif">
      <div className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-gold/20 text-brand-gold">
        <Check size={12} />
      </div>
      <p className="font-sans leading-none">{message}</p>
      <button onClick={onClose} className="ml-4 hover:text-brand-gold transition-colors duration-150">
        <X size={14} />
      </button>
    </div>
  );
}
