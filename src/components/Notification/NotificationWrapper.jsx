// src/components/Notification/NotificationWrapper.jsx
import React from 'react';
import ToastNotification from './ToastNotification';
import { useNotification } from '../../context/NotificationContext';

const NotificationWrapper = () => {
  const { toasts, removeToast } = useNotification();

  return (
    <>
      {toasts.map((toast, index) => (
        <div key={toast.id} style={{ bottom: `${(index * 100) + 20}px` }}>
          <ToastNotification 
            notification={toast}
            onClose={() => removeToast(toast.id)}
          />
        </div>
      ))}
    </>
  );
};

export default NotificationWrapper;