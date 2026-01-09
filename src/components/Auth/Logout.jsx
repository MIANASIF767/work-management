// src/components/Auth/Logout.jsx
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Logout = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Clear all auth data
    localStorage.removeItem('user');
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('chat-messages');
    
    // Redirect to login after a brief delay
    const timer = setTimeout(() => {
      navigate('/login');
    }, 1000);
    
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <div className="text-3xl">👋</div>
        </div>
        <h2 className="text-2xl font-bold text-gray-800">Logging out...</h2>
        <p className="text-gray-600 mt-2">You are being logged out</p>
      </div>
    </div>
  );
};

export default Logout;