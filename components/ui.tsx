import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, HelpCircle, CheckCircle, AlertCircle, Info } from 'lucide-react';

export const Card: React.FC<{ children: React.ReactNode; className?: string; title?: string }> = ({ children, className = '', title }) => (
  <motion.div 
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3 }}
    className={`bg-dark-800 border border-dark-700 rounded-xl p-6 shadow-lg backdrop-blur-sm bg-opacity-80 ${className}`}
  >
    {title && <h3 className="text-lg font-semibold text-white mb-4">{title}</h3>}
    {children}
  </motion.div>
);

export const Button: React.FC<{ 
  children: React.ReactNode; 
  onClick?: () => void; 
  variant?: 'primary' | 'secondary' | 'danger';
  className?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
}> = ({ children, onClick, variant = 'primary', className = '', type='button', disabled = false }) => {
  const baseStyles = "px-4 py-2 rounded-lg font-medium transition-all duration-200 flex items-center gap-2";
  const variants = {
    primary: "bg-brand-600 hover:bg-brand-500 text-white shadow-lg shadow-brand-900/50",
    secondary: "bg-dark-700 hover:bg-dark-600 text-slate-200 border border-dark-600",
    danger: "bg-red-600 hover:bg-red-500 text-white",
  };

  const disabledStyles = disabled ? "opacity-50 cursor-not-allowed" : "";

  return (
    <motion.button 
      whileTap={disabled ? undefined : { scale: 0.97 }}
      whileHover={disabled ? undefined : { scale: 1.02 }}
      className={`${baseStyles} ${variants[variant]} ${className} ${disabledStyles}`}
      onClick={disabled ? undefined : onClick}
      type={type}
      disabled={disabled}
    >
      {children}
    </motion.button>
  );
};

export const Badge: React.FC<{ children: React.ReactNode; color?: 'green' | 'red' | 'yellow' | 'blue' }> = ({ children, color = 'blue' }) => {
  const colors = {
    green: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    red: "bg-rose-500/10 text-rose-400 border-rose-500/20",
    yellow: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    blue: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  };
  return (
    <span className={`px-2 py-0.5 rounded-full text-xs font-medium border ${colors[color]}`}>
      {children}
    </span>
  );
};

export const InfoTooltip: React.FC<{ content: string }> = ({ content }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div 
      className="relative inline-block ml-2"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <HelpCircle 
        size={14} 
        className="text-slate-500 hover:text-brand-400 cursor-help transition-colors"
      />
      <AnimatePresence>
        {isOpen && (
           <motion.div 
             initial={{ opacity: 0, y: 5, scale: 0.95 }}
             animate={{ opacity: 1, y: 0, scale: 1 }}
             exit={{ opacity: 0, y: 5, scale: 0.95 }}
             transition={{ duration: 0.15 }}
             className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-3 bg-dark-900 border border-dark-600 rounded-lg shadow-xl text-xs text-slate-300 z-50 leading-relaxed"
           >
             {content}
             <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-dark-900 mt-[-1px]"></div>
           </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const Modal: React.FC<{ 
  isOpen: boolean; 
  onClose: () => void; 
  title: string; 
  children: React.ReactNode 
}> = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        />
        <motion.div 
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          className="relative bg-dark-800 border border-dark-700 w-full max-w-lg rounded-xl shadow-2xl overflow-hidden"
        >
          <div className="flex justify-between items-center p-6 border-b border-dark-700 bg-dark-900/50">
            <h3 className="text-xl font-bold text-white">{title}</h3>
            <button onClick={onClose} className="text-slate-400 hover:text-white">
              <X size={20} />
            </button>
          </div>
          <div className="p-6">
            {children}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export const Toast: React.FC<{ 
    id: string; 
    type: 'success' | 'error' | 'info'; 
    message: string; 
    onClose: (id: string) => void;
}> = ({ id, type, message, onClose }) => {
    const icons = {
        success: <CheckCircle className="text-emerald-400" size={20} />,
        error: <AlertCircle className="text-rose-400" size={20} />,
        info: <Info className="text-blue-400" size={20} />
    };

    const bgColors = {
        success: "bg-dark-800 border-emerald-500/20",
        error: "bg-dark-800 border-rose-500/20",
        info: "bg-dark-800 border-blue-500/20"
    };

    return (
        <motion.div 
            layout
            initial={{ opacity: 0, x: 50, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 50, scale: 0.9 }}
            className={`flex items-start gap-3 p-4 rounded-lg border shadow-xl ${bgColors[type]} max-w-sm w-full pointer-events-auto`}
        >
            <div className="mt-0.5">{icons[type]}</div>
            <div className="flex-1 text-sm text-slate-200">{message}</div>
            <button onClick={() => onClose(id)} className="text-slate-500 hover:text-white transition-colors">
                <X size={16} />
            </button>
        </motion.div>
    );
};