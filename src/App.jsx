// src/App.jsx
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { NotificationProvider } from './context/NotificationContext';
import Layout from './components/Layout/Layout';
import Dashboard from './pages/Dashboard/Dashboard';
import Tasks from './pages/Tasks/Tasks';
import Projects from './pages/Projects/Projects';
import Calendar from './pages/Calendar/Calendar';
import Chat from './pages/Chat/Chat';
import Teams from './pages/Teams/Teams';
import Notes from './pages/Notes/Notes';
import Kanban from './pages/Kanban/Kanban';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import Profile from './pages/Profile/Profile';
import NotificationWrapper from './components/Notification/NotificationWrapper';
import './App.css';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const user = JSON.parse(localStorage.getItem('user'));
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  
  return children;
};

// Public Route Component (redirects to dashboard if logged in)
const PublicRoute = ({ children }) => {
  const user = JSON.parse(localStorage.getItem('user'));
  
  if (user) {
    return <Navigate to="/dashboard" replace />;
  }
  
  return children;
};

// Layout Route Wrapper
const LayoutRoute = ({ onLogout }) => {
  return (
    <Layout onLogout={onLogout}>
      <Outlet />
    </Layout>
  );
};

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Check if user is logged in
    const user = localStorage.getItem('user');
    setIsAuthenticated(!!user);
    
    // Listen for storage changes (for login/logout)
    const handleStorageChange = () => {
      const user = localStorage.getItem('user');
      setIsAuthenticated(!!user);
    };
    
    window.addEventListener('storage', handleStorageChange);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    setIsAuthenticated(false);
    window.location.href = '/login';
  };

  return (
    <NotificationProvider>
      <Router>
        <AppProvider>
          <div className="App">
            <Routes>
              {/* Auth Routes (Public) */}
              <Route path="/login" element={
                <PublicRoute>
                  <Login />
                </PublicRoute>
              } />
              
              <Route path="/register" element={
                <PublicRoute>
                  <Register />
                </PublicRoute>
              } />

              {/* Protected Routes with Layout */}
              <Route element={
                <ProtectedRoute>
                  <LayoutRoute onLogout={handleLogout} />
                </ProtectedRoute>
              }>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/tasks" element={<Tasks />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/calendar" element={<Calendar />} />
                <Route path="/chat" element={<Chat />} />
                <Route path="/teams" element={<Teams />} />
                <Route path="/notes" element={<Notes />} />
                <Route path="/kanban" element={<Kanban />} />
                
                {/* Profile Route Only */}
                <Route path="/profile" element={<Profile />} />
                <Route path="/settings" element={<Profile />} /> {/* Redirects to profile page */}
                
                <Route index element={<Navigate to="/dashboard" replace />} />
              </Route>

              {/* Redirect all unknown routes */}
              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
            <NotificationWrapper />
          </div>
        </AppProvider>
      </Router>
    </NotificationProvider>
  );
}

export default App;