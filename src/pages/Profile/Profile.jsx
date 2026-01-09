// src/pages/Profile/Profile.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FaUser, FaEnvelope, FaPhone, FaBriefcase, 
  FaCalendarAlt, FaMapMarkerAlt, FaGlobe,
  FaSave, FaCamera, FaLock, FaBell, FaPalette,
  FaShieldAlt, FaTrash, FaUpload, FaCog
} from 'react-icons/fa';
import Card from '../../components/UI/Card';
import Button from '../../components/UI/Button';
import { useAppContext } from '../../context/AppContext';

const Profile = () => {
  const navigate = useNavigate();
  const { members, updateMember } = useAppContext();
  const [activeTab, setActiveTab] = useState('profile');
  const [isEditing, setIsEditing] = useState(false);
  const [profileImage, setProfileImage] = useState(null);
  
  const [user, setUser] = useState({
    name: 'John Doe',
    email: 'john@example.com',
    phone: '+1 234 567 8900',
    role: 'Senior Designer',
    department: 'Design',
    joinDate: '2023-01-15',
    location: 'San Francisco, CA',
    timezone: 'Pacific Time (PT)',
    bio: 'Experienced designer with 5+ years in tech industry. Passionate about creating beautiful and functional interfaces.',
    skills: ['UI/UX Design', 'Figma', 'Prototyping', 'User Research', 'Design Systems']
  });

  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem('user_settings');
    return saved ? JSON.parse(saved) : {
      emailNotifications: true,
      pushNotifications: true,
      taskReminders: true,
      weeklyReports: false,
      darkMode: false,
      language: 'en',
      timeFormat: '12h',
      dateFormat: 'MM/DD/YYYY'
    };
  });

  const [security, setSecurity] = useState({
    twoFactorAuth: false,
    loginAlerts: true,
    sessionTimeout: 30
  });

  useEffect(() => {
    // Load user from localStorage or use default
    const savedUser = localStorage.getItem('user_profile');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    
    // Load settings from localStorage
    const savedSettings = localStorage.getItem('user_settings');
    if (savedSettings) {
      setSettings(JSON.parse(savedSettings));
    }
  }, []);

  const handleSaveProfile = () => {
    // Save to localStorage
    localStorage.setItem('user_profile', JSON.stringify(user));
    
    // Also update in AppContext if user exists there
    const currentUser = members.find(m => m.email === user.email);
    if (currentUser) {
      updateMember(currentUser.id, {
        name: user.name,
        role: user.role
      });
    }
    
    setIsEditing(false);
    alert('Profile saved successfully!');
  };

  const handleSaveSettings = () => {
    localStorage.setItem('user_settings', JSON.stringify(settings));
    alert('Settings saved successfully!');
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImage(reader.result);
        localStorage.setItem('profile_image', reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  useEffect(() => {
    // Load saved profile image
    const savedImage = localStorage.getItem('profile_image');
    if (savedImage) {
      setProfileImage(savedImage);
    }
  }, []);

  const handleChange = (field, value) => {
    setUser(prev => ({ ...prev, [field]: value }));
  };

  const handleSettingsChange = (field, value) => {
    setSettings(prev => ({ ...prev, [field]: value }));
  };

  const handleSecurityChange = (field, value) => {
    setSecurity(prev => ({ ...prev, [field]: value }));
  };

  const tabs = [
    { id: 'profile', label: 'Profile', icon: <FaUser /> },
    { id: 'settings', label: 'Settings', icon: <FaCog /> },
    { id: 'security', label: 'Security', icon: <FaShieldAlt /> },
    { id: 'appearance', label: 'Appearance', icon: <FaPalette /> }
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">My Profile</h1>
          <p className="text-gray-600">Manage your personal information and preferences</p>
        </div>
        <div className="flex space-x-3">
          <Button
            variant="outline"
            onClick={() => navigate('/dashboard')}
          >
            Back to Dashboard
          </Button>
          {isEditing && activeTab === 'profile' ? (
            <Button
              onClick={handleSaveProfile}
              icon={<FaSave />}
            >
              Save Changes
            </Button>
          ) : activeTab === 'settings' && (
            <Button
              onClick={handleSaveSettings}
              icon={<FaSave />}
            >
              Save Settings
            </Button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="border-b border-gray-200">
          <div className="flex overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center px-6 py-4 font-medium transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="p-6">
          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <div className="space-y-6">
              {/* Profile Header */}
              <div className="flex flex-col md:flex-row items-start md:items-center gap-6 p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl">
                <div className="relative">
                  <div className="w-32 h-32 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-4xl font-bold">
                    {profileImage ? (
                      <img 
                        src={profileImage} 
                        alt="Profile" 
                        className="w-full h-full rounded-full object-cover"
                      />
                    ) : (
                      user.name.charAt(0)
                    )}
                  </div>
                  {isEditing && (
                    <label className="absolute bottom-0 right-0 bg-white p-2 rounded-full shadow-lg cursor-pointer hover:bg-gray-50 transition-colors">
                      <FaCamera className="text-gray-600" />
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handleImageUpload}
                      />
                    </label>
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-800">{user.name}</h2>
                      <div className="flex items-center space-x-4 mt-2">
                        <span className="inline-flex items-center px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-sm font-medium">
                          <FaBriefcase className="mr-2" />
                          {user.role}
                        </span>
                        <span className="inline-flex items-center px-3 py-1 rounded-full bg-green-100 text-green-800 text-sm font-medium">
                          {user.department}
                        </span>
                      </div>
                    </div>
                    {!isEditing && (
                      <Button
                        variant="outline"
                        onClick={() => setIsEditing(true)}
                      >
                        Edit Profile
                      </Button>
                    )}
                  </div>
                  <p className="text-gray-600 mt-4">{user.bio}</p>
                </div>
              </div>

              {/* Profile Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card title="Personal Information">
                  <div className="space-y-4">
                    <div className="flex items-center">
                      <FaUser className="text-gray-400 mr-3" />
                      <div className="flex-1">
                        <label className="block text-sm font-medium text-gray-500">Full Name</label>
                        {isEditing ? (
                          <input
                            type="text"
                            value={user.name}
                            onChange={(e) => handleChange('name', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        ) : (
                          <p className="text-gray-800">{user.name}</p>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center">
                      <FaEnvelope className="text-gray-400 mr-3" />
                      <div className="flex-1">
                        <label className="block text-sm font-medium text-gray-500">Email Address</label>
                        {isEditing ? (
                          <input
                            type="email"
                            value={user.email}
                            onChange={(e) => handleChange('email', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        ) : (
                          <p className="text-gray-800">{user.email}</p>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center">
                      <FaPhone className="text-gray-400 mr-3" />
                      <div className="flex-1">
                        <label className="block text-sm font-medium text-gray-500">Phone Number</label>
                        {isEditing ? (
                          <input
                            type="tel"
                            value={user.phone}
                            onChange={(e) => handleChange('phone', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        ) : (
                          <p className="text-gray-800">{user.phone}</p>
                        )}
                      </div>
                    </div>
                  </div>
                </Card>

                <Card title="Work Information">
                  <div className="space-y-4">
                    <div className="flex items-center">
                      <FaBriefcase className="text-gray-400 mr-3" />
                      <div className="flex-1">
                        <label className="block text-sm font-medium text-gray-500">Role</label>
                        {isEditing ? (
                          <input
                            type="text"
                            value={user.role}
                            onChange={(e) => handleChange('role', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        ) : (
                          <p className="text-gray-800">{user.role}</p>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center">
                      <FaCalendarAlt className="text-gray-400 mr-3" />
                      <div className="flex-1">
                        <label className="block text-sm font-medium text-gray-500">Join Date</label>
                        {isEditing ? (
                          <input
                            type="date"
                            value={user.joinDate}
                            onChange={(e) => handleChange('joinDate', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        ) : (
                          <p className="text-gray-800">{new Date(user.joinDate).toLocaleDateString()}</p>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center">
                      <FaMapMarkerAlt className="text-gray-400 mr-3" />
                      <div className="flex-1">
                        <label className="block text-sm font-medium text-gray-500">Location</label>
                        {isEditing ? (
                          <input
                            type="text"
                            value={user.location}
                            onChange={(e) => handleChange('location', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        ) : (
                          <p className="text-gray-800">{user.location}</p>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center">
                      <FaGlobe className="text-gray-400 mr-3" />
                      <div className="flex-1">
                        <label className="block text-sm font-medium text-gray-500">Timezone</label>
                        {isEditing ? (
                          <select
                            value={user.timezone}
                            onChange={(e) => handleChange('timezone', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          >
                            <option value="Pacific Time (PT)">Pacific Time (PT)</option>
                            <option value="Eastern Time (ET)">Eastern Time (ET)</option>
                            <option value="Central Time (CT)">Central Time (CT)</option>
                            <option value="Mountain Time (MT)">Mountain Time (MT)</option>
                            <option value="GMT">GMT</option>
                          </select>
                        ) : (
                          <p className="text-gray-800">{user.timezone}</p>
                        )}
                      </div>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Skills & Bio */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card title="Skills">
                  <div className="flex flex-wrap gap-2">
                    {user.skills.map((skill, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                    {isEditing && (
                      <button 
                        className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm font-medium hover:bg-blue-200"
                        onClick={() => {
                          const newSkill = prompt('Enter new skill:');
                          if (newSkill) {
                            setUser(prev => ({
                              ...prev,
                              skills: [...prev.skills, newSkill]
                            }));
                          }
                        }}
                      >
                        + Add Skill
                      </button>
                    )}
                  </div>
                </Card>

                <Card title="Bio">
                  {isEditing ? (
                    <textarea
                      value={user.bio}
                      onChange={(e) => handleChange('bio', e.target.value)}
                      rows="4"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  ) : (
                    <p className="text-gray-600">{user.bio}</p>
                  )}
                </Card>
              </div>
            </div>
          )}

          {/* Settings Tab */}
          {activeTab === 'settings' && (
            <div className="space-y-6">
              <Card title="Notification Settings">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <label className="font-medium text-gray-800">Email Notifications</label>
                      <p className="text-sm text-gray-600">Receive notifications via email</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.emailNotifications}
                        onChange={(e) => handleSettingsChange('emailNotifications', e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <label className="font-medium text-gray-800">Push Notifications</label>
                      <p className="text-sm text-gray-600">Receive push notifications in browser</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.pushNotifications}
                        onChange={(e) => handleSettingsChange('pushNotifications', e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <label className="font-medium text-gray-800">Task Reminders</label>
                      <p className="text-sm text-gray-600">Reminders for upcoming deadlines</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.taskReminders}
                        onChange={(e) => handleSettingsChange('taskReminders', e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                </div>
              </Card>

              <Card title="Preferences">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Language</label>
                    <select
                      value={settings.language}
                      onChange={(e) => handleSettingsChange('language', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="en">English</option>
                      <option value="es">Spanish</option>
                      <option value="fr">French</option>
                      <option value="de">German</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Time Format</label>
                    <select
                      value={settings.timeFormat}
                      onChange={(e) => handleSettingsChange('timeFormat', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="12h">12-hour (AM/PM)</option>
                      <option value="24h">24-hour</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Date Format</label>
                    <select
                      value={settings.dateFormat}
                      onChange={(e) => handleSettingsChange('dateFormat', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                      <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                      <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                    </select>
                  </div>
                </div>
              </Card>
            </div>
          )}

          {/* Security Tab */}
          {activeTab === 'security' && (
            <div className="space-y-6">
              <Card title="Security Settings">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <label className="font-medium text-gray-800">Two-Factor Authentication</label>
                      <p className="text-sm text-gray-600">Add an extra layer of security</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={security.twoFactorAuth}
                        onChange={(e) => handleSecurityChange('twoFactorAuth', e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <label className="font-medium text-gray-800">Login Alerts</label>
                      <p className="text-sm text-gray-600">Get notified of new logins</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={security.loginAlerts}
                        onChange={(e) => handleSecurityChange('loginAlerts', e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Session Timeout (minutes)
                    </label>
                    <input
                      type="range"
                      min="5"
                      max="120"
                      step="5"
                      value={security.sessionTimeout}
                      onChange={(e) => handleSecurityChange('sessionTimeout', parseInt(e.target.value))}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                    />
                    <div className="flex justify-between text-sm text-gray-600 mt-2">
                      <span>5 min</span>
                      <span>{security.sessionTimeout} min</span>
                      <span>120 min</span>
                    </div>
                  </div>
                </div>
              </Card>

              <Card title="Change Password">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Current Password
                    </label>
                    <input
                      type="password"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter current password"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      New Password
                    </label>
                    <input
                      type="password"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter new password"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Confirm New Password
                    </label>
                    <input
                      type="password"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Confirm new password"
                    />
                  </div>
                  
                  <Button className="w-full">
                    <FaLock className="mr-2" />
                    Update Password
                  </Button>
                </div>
              </Card>
            </div>
          )}

          {/* Appearance Tab */}
          {activeTab === 'appearance' && (
            <div className="space-y-6">
              <Card title="Theme">
                <div className="grid grid-cols-2 gap-4">
                  <button
                    onClick={() => handleSettingsChange('darkMode', false)}
                    className={`p-4 border-2 rounded-xl cursor-pointer transition-all ${
                      !settings.darkMode ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="w-full h-32 bg-white rounded-lg mb-3"></div>
                    <div className="text-center">
                      <div className="font-medium text-gray-800">Light Mode</div>
                      <div className="text-sm text-gray-500">Default theme</div>
                    </div>
                  </button>
                  
                  <button
                    onClick={() => handleSettingsChange('darkMode', true)}
                    className={`p-4 border-2 rounded-xl cursor-pointer transition-all ${
                      settings.darkMode ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="w-full h-32 bg-gray-900 rounded-lg mb-3"></div>
                    <div className="text-center">
                      <div className="font-medium text-gray-800">Dark Mode</div>
                      <div className="text-sm text-gray-500">Easier on eyes</div>
                    </div>
                  </button>
                </div>
              </Card>

              <Card title="Danger Zone">
                <div className="space-y-4">
                  <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-red-800">Delete Account</h4>
                        <p className="text-sm text-red-600">Permanently delete your account and all data</p>
                      </div>
                      <Button
                        variant="danger"
                        icon={<FaTrash />}
                        onClick={() => {
                          if (window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
                            alert('Account deletion feature will be implemented with backend');
                          }
                        }}
                      >
                        Delete Account
                      </Button>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-yellow-800">Export Data</h4>
                        <p className="text-sm text-yellow-600">Download all your data in JSON format</p>
                      </div>
                      <Button
                        variant="outline"
                        icon={<FaUpload />}
                        onClick={() => {
                          const data = {
                            user,
                            settings,
                            security
                          };
                          const dataStr = JSON.stringify(data, null, 2);
                          const dataBlob = new Blob([dataStr], { type: 'application/json' });
                          const url = URL.createObjectURL(dataBlob);
                          const link = document.createElement('a');
                          link.href = url;
                          link.download = 'profile-data.json';
                          link.click();
                        }}
                      >
                        Export Data
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;