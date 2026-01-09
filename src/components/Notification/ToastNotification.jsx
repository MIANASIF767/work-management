// src/components/Notification/ToastNotification.jsx
import React, { useEffect } from 'react';
import { FaCheck, FaExclamationCircle, FaInfoCircle, FaTimes } from 'react-icons/fa';

const ToastNotification = ({ notification, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 5000);

    return () => clearTimeout(timer);
  }, [onClose]);

  const getNotificationStyles = () => {
    switch (notification.type) {
      case 'success':
        return {
          bg: 'bg-green-50 border-green-200',
          icon: <FaCheck className="text-green-500" />,
          text: 'text-green-800',
          accent: 'bg-green-500'
        };
      case 'error':
        return {
          bg: 'bg-red-50 border-red-200',
          icon: <FaExclamationCircle className="text-red-500" />,
          text: 'text-red-800',
          accent: 'bg-red-500'
        };
      case 'warning':
        return {
          bg: 'bg-yellow-50 border-yellow-200',
          icon: <FaExclamationCircle className="text-yellow-500" />,
          text: 'text-yellow-800',
          accent: 'bg-yellow-500'
        };
      case 'info':
      default:
        return {
          bg: 'bg-blue-50 border-blue-200',
          icon: <FaInfoCircle className="text-blue-500" />,
          text: 'text-blue-800',
          accent: 'bg-blue-500'
        };
    }
  };

  const styles = getNotificationStyles();

  return (
    <div className={`fixed bottom-4 right-4 w-80 ${styles.bg} border rounded-xl shadow-xl z-50 animate-slide-in`}>
      <div className="p-4">
        <div className="flex items-start justify-between">
          <div className="flex items-start space-x-3">
            <div className={`p-2 rounded-lg ${styles.bg}`}>
              {styles.icon}
            </div>
            <div>
              <h4 className="font-medium text-gray-800">{notification.title}</h4>
              <p className="text-sm text-gray-600 mt-1">{notification.message}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <FaTimes />
          </button>
        </div>
        {/* Progress bar */}
        <div className="mt-3 h-1 w-full bg-gray-200 rounded-full overflow-hidden">
          <div 
            className={`h-full ${styles.accent} animate-progress-bar`}
          />
        </div>
      </div>
    </div>
  );
};

export default ToastNotification;