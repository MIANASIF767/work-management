// src/context/NotificationContext.jsx
import React, { createContext, useContext, useState, useCallback } from 'react';

const NotificationContext = createContext();

export const useNotification = () => useContext(NotificationContext);

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);
  const [toasts, setToasts] = useState([]);
  const [notificationCount, setNotificationCount] = useState(0);

  // Generate unique ID for notifications
  const generateId = () => `notification_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

  // Add a new notification
  const addNotification = useCallback(({ title, message, type = 'info', category = 'system', action = null }) => {
    const id = generateId();
    const newNotification = {
      id,
      title,
      message,
      type,
      category,
      action,
      read: false,
      timestamp: new Date().toISOString()
    };

    // Add to notifications list
    setNotifications(prev => [newNotification, ...prev.slice(0, 49)]); // Keep last 50
    setNotificationCount(prev => prev + 1);

    // Also show as toast if it's important
    if (type !== 'info') {
      addToast(newNotification);
    }

    // Play notification sound
    playNotificationSound();

    return id;
  }, []);

  // Add toast notification
  const addToast = useCallback((notification) => {
    const toastId = generateId();
    const toast = { ...notification, id: toastId };
    
    setToasts(prev => [...prev, toast]);

    // Auto remove after 5 seconds
    setTimeout(() => {
      removeToast(toastId);
    }, 5000);

    return toastId;
  }, []);

  // Remove toast
  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  }, []);

  // Mark notification as read
  const markAsRead = useCallback((id) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === id ? { ...notification, read: true } : notification
      )
    );
  }, []);

  // Mark all as read
  const markAllAsRead = useCallback(() => {
    setNotifications(prev => 
      prev.map(notification => ({ ...notification, read: true }))
    );
    setNotificationCount(0);
  }, []);

  // Delete notification
  const deleteNotification = useCallback((id) => {
    setNotifications(prev => prev.filter(notification => notification.id !== id));
  }, []);

  // Clear all notifications
  const clearAllNotifications = useCallback(() => {
    setNotifications([]);
    setNotificationCount(0);
  }, []);

  // Play notification sound
  const playNotificationSound = useCallback(() => {
    try {
      const audio = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-correct-answer-tone-2870.mp3');
      audio.volume = 0.3;
      audio.play();
    } catch (error) {
      console.log('Notification sound error:', error);
    }
  }, []);

  // Helper functions for common actions
  const notifyTaskCreated = useCallback((taskName) => {
    return addNotification({
      title: 'Task Created',
      message: `"${taskName}" has been created`,
      type: 'success',
      category: 'tasks',
      action: { type: 'navigate', path: '/tasks' }
    });
  }, [addNotification]);

  const notifyTaskDeleted = useCallback((taskName) => {
    return addNotification({
      title: 'Task Deleted',
      message: `"${taskName}" has been deleted`,
      type: 'warning',
      category: 'tasks',
      action: { type: 'undo', action: 'restoreTask', data: { taskName } }
    });
  }, [addNotification]);

  const notifyProjectCreated = useCallback((projectName) => {
    return addNotification({
      title: 'Project Created',
      message: `"${projectName}" project has been started`,
      type: 'success',
      category: 'projects',
      action: { type: 'navigate', path: '/projects' }
    });
  }, [addNotification]);

  const notifyProjectUpdated = useCallback((projectName) => {
    return addNotification({
      title: 'Project Updated',
      message: `"${projectName}" has been updated`,
      type: 'info',
      category: 'projects'
    });
  }, [addNotification]);

  const notifyTeamMemberAdded = useCallback((memberName, teamName) => {
    return addNotification({
      title: 'Team Member Added',
      message: `${memberName} has been added to ${teamName}`,
      type: 'success',
      category: 'teams',
      action: { type: 'navigate', path: '/teams' }
    });
  }, [addNotification]);

  const notifyCommentAdded = useCallback((userName, projectName) => {
    return addNotification({
      title: 'New Comment',
      message: `${userName} commented on ${projectName}`,
      type: 'info',
      category: 'comments',
      action: { type: 'navigate', path: '/chat' }
    });
  }, [addNotification]);

  const notifyDeadlineApproaching = useCallback((itemName, hoursLeft) => {
    return addNotification({
      title: 'Deadline Approaching',
      message: `${itemName} is due in ${hoursLeft} hours`,
      type: 'warning',
      category: 'deadlines',
      action: { type: 'navigate', path: '/tasks' }
    });
  }, [addNotification]);

  const notifyError = useCallback((message) => {
    return addNotification({
      title: 'Error Occurred',
      message,
      type: 'error',
      category: 'system'
    });
  }, [addNotification]);

  const value = {
    notifications,
    toasts,
    notificationCount,
    addNotification,
    addToast,
    removeToast,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    clearAllNotifications,
    notifyTaskCreated,
    notifyTaskDeleted,
    notifyProjectCreated,
    notifyProjectUpdated,
    notifyTeamMemberAdded,
    notifyCommentAdded,
    notifyDeadlineApproaching,
    notifyError
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
};