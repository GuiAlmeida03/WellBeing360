import React, { useEffect } from 'react';

const Toast = ({ message, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 2500);
    return () => clearTimeout(timer);
  }, [onClose]);

  if (!message) return null;

  return (
    <div className="fixed top-4 right-4 z-50 fade-in">
      <div className="bg-sky-500 text-white px-6 py-3 rounded-lg shadow-lg max-w-md">
        <p className="text-sm font-medium">{message}</p>
      </div>
    </div>
  );
};

export default Toast;