// src/pages/Dashboard/Dashboard.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FaPlus, FaCalendarAlt, FaProjectDiagram, FaUsers, 
  FaTasks, FaChartLine, FaBell, FaChevronRight,
  FaCheckCircle, FaClock, FaUserFriends, FaArrowUp,
  FaExclamationTriangle, FaRegCalendarCheck, FaRocket,
  FaStar, FaCrown, FaTrophy, FaFire, FaBolt, FaRegSun,
  FaRegMoon, FaCloud, FaBrain, FaLightbulb, FaCoffee,
  FaChartBar, FaCalendarWeek, FaCalendarDay, FaFilter,
  FaSearch, FaCog, FaSync, FaDownload, FaShareAlt,
  FaComment, FaFileAlt, FaDatabase, FaNetworkWired,
  FaHeart, FaReply, FaExternalLinkAlt, FaEllipsisH
} from 'react-icons/fa';
import { useAppContext } from '../../context/AppContext';
import { useNotification } from '../../context/NotificationContext';
import Card from '../../components/UI/Card';
import Button from '../../components/UI/Button';

const Dashboard = () => {
  const navigate = useNavigate();
  const { projects, tasks, teams, members } = useAppContext();
  const { 
    notifyTaskCreated, 
    notifyTaskDeleted, 
    notifyProjectCreated,
    notifyTeamMemberAdded
  } = useNotification();
  
  const [selectedProject, setSelectedProject] = useState(null);
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [timeOfDay, setTimeOfDay] = useState('morning');
  const [theme, setTheme] = useState('light');
  const [statsPeriod, setStatsPeriod] = useState('week');
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Calculate time of day greeting
  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setTimeOfDay('morning');
    else if (hour < 17) setTimeOfDay('afternoon');
    else setTimeOfDay('evening');
  }, []);

  // Dynamic stats with beautiful gradients - ICONS NOW WHITE
  const stats = [
    { 
      label: 'Active Projects', 
      value: projects.filter(p => p.status === 'active').length,
      total: projects.length,
      icon: <FaProjectDiagram className="text-white" />,
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-gradient-to-br from-blue-50 to-cyan-50',
      change: '+12% from last month',
      trend: 'up',
      onClick: () => navigate('/projects')
    },
    { 
      label: 'Pending Tasks', 
      value: tasks.filter(t => t.status === 'pending' || t.status === 'in-progress').length,
      total: tasks.length,
      icon: <FaTasks className="text-white" />,
      color: 'from-yellow-500 to-amber-500',
      bgColor: 'bg-gradient-to-br from-yellow-50 to-amber-50',
      change: `${tasks.filter(t => t.status === 'completed').length} completed`,
      trend: 'up',
      onClick: () => navigate('/tasks')
    },
    { 
      label: 'Team Members', 
      value: members?.length || teams.reduce((acc, team) => acc + (team.members?.length || 0), 0),
      icon: <FaUserFriends className="text-white" />,
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-gradient-to-br from-green-50 to-emerald-50',
      change: `in ${teams.length} teams`,
      trend: 'stable',
      onClick: () => navigate('/teams')
    },
    { 
      label: 'Completion Rate', 
      value: `${tasks.length > 0 ? Math.round((tasks.filter(t => t.status === 'completed').length / tasks.length) * 100) : 0}%`, 
      icon: <FaChartLine className="text-white" />,
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-gradient-to-br from-purple-50 to-pink-50',
      change: '↑ 8% from last week',
      trend: 'up',
      onClick: () => navigate('/tasks?filter=completed')
    },
  ];

  // Enhanced quick actions - REMOVED "View Reports", ADDED "Team Chat"
  const quickActions = [
    {
      label: 'Create Task',
      icon: <FaPlus />,
      color: 'bg-gradient-to-br from-blue-500 to-cyan-500',
      hoverColor: 'hover:from-blue-600 hover:to-cyan-600',
      description: 'Add new task',
      onClick: () => {
        navigate('/tasks?create=true');
        notifyTaskCreated('New Task');
      }
    },
    {
      label: 'Schedule Meeting',
      icon: <FaCalendarAlt />,
      color: 'bg-gradient-to-br from-green-500 to-emerald-500',
      hoverColor: 'hover:from-green-600 hover:to-emerald-600',
      description: 'Plan team meeting',
      onClick: () => navigate('/calendar?create=true')
    },
    {
      label: 'New Project',
      icon: <FaProjectDiagram />,
      color: 'bg-gradient-to-br from-purple-500 to-pink-500',
      hoverColor: 'hover:from-purple-600 hover:to-pink-600',
      description: 'Start new project',
      onClick: () => {
        navigate('/projects?create=true');
        notifyProjectCreated('New Project');
      }
    },
    {
      label: 'Invite Team',
      icon: <FaUsers />,
      color: 'bg-gradient-to-br from-orange-500 to-red-500',
      hoverColor: 'hover:from-orange-600 hover:to-red-600',
      description: 'Add team members',
      onClick: () => {
        navigate('/teams?invite=true');
        notifyTeamMemberAdded('New Member', 'Your Team');
      }
    },
    {
      label: 'Quick Notes',
      icon: <FaFileAlt />,
      color: 'bg-gradient-to-br from-teal-500 to-green-500',
      hoverColor: 'hover:from-teal-600 hover:to-green-600',
      description: 'Take quick notes',
      onClick: () => navigate('/notes')
    },
    {
      label: 'Team Chat',
      icon: <FaComment />,
      color: 'bg-gradient-to-br from-indigo-500 to-purple-500',
      hoverColor: 'hover:from-indigo-600 hover:to-purple-600',
      description: 'Message team',
      onClick: () => navigate('/chat')
    }
  ];

  // Get tasks for different sections
  const recentTasks = tasks.slice(0, 5);
  const urgentTasks = tasks.filter(t => t.priority === 'high').slice(0, 3);
  const completedTasks = tasks.filter(t => t.status === 'completed').slice(0, 4);

  // Get top projects
  const topProjects = projects
    .sort((a, b) => (b.progress || 0) - (a.progress || 0))
    .slice(0, 5);

  // Get upcoming deadlines
  const upcomingDeadlines = [...tasks, ...projects]
    .filter(item => item.dueDate || item.deadline)
    .map(item => ({
      ...item,
      dueDate: item.dueDate || item.deadline,
      type: item.title ? 'task' : 'project',
      title: item.title || item.name,
      daysLeft: Math.ceil((new Date(item.dueDate || item.deadline) - new Date()) / (1000 * 60 * 60 * 24))
    }))
    .filter(item => item.daysLeft >= 0)
    .sort((a, b) => a.daysLeft - b.daysLeft)
    .slice(0, 5);

  // EXPANDED AND ENHANCED Recent Activity with better content
  const activities = [
    { 
      user: 'Sarah Johnson', 
      role: 'Senior Developer',
      action: 'Successfully completed the "Analyze User Data" task with exceptional results. The analysis revealed key insights that will drive our next product update.',
      time: '10 minutes ago',
      color: 'from-purple-500 to-pink-500',
      icon: '🏆',
      emoji: '🎯',
      badge: 'Top Performer',
      likes: 12,
      comments: 3,
      project: 'Analytics Dashboard',
      status: 'completed',
      priority: 'high'
    },
    { 
      user: 'Mike Chen', 
      role: 'Project Manager',
      action: 'Provided valuable feedback on the "Blog Post Project", suggesting improvements to the content strategy that will increase reader engagement by 40%.',
      time: '25 minutes ago',
      color: 'from-blue-500 to-cyan-500',
      icon: '💬',
      emoji: '👏',
      badge: 'Team Leader',
      likes: 8,
      comments: 5,
      project: 'Content Marketing',
      status: 'in-review',
      priority: 'medium'
    },
    { 
      user: 'Alex Rodriguez', 
      role: 'UI/UX Designer',
      action: 'Uploaded version 3.0 of the design files for the UI Revamp project. The new design system includes improved accessibility features and a more modern aesthetic.',
      time: '1 hour ago',
      color: 'from-indigo-500 to-blue-500',
      icon: '🎨',
      emoji: '✨',
      badge: 'Design Expert',
      likes: 15,
      comments: 7,
      project: 'UI Revamp 2024',
      status: 'in-progress',
      priority: 'high'
    },
    { 
      user: 'Emma Wilson', 
      role: 'SEO Specialist',
      action: 'Achieved 95% completion on the comprehensive SEO report ahead of schedule. The report includes competitor analysis and keyword strategy for Q3.',
      time: '2 hours ago',
      color: 'from-green-500 to-emerald-500',
      icon: '🚀',
      emoji: '⭐',
      badge: 'Early Bird',
      likes: 10,
      comments: 2,
      project: 'SEO Optimization',
      status: 'completed',
      priority: 'medium'
    },
    { 
      user: 'David Kim', 
      role: 'DevOps Engineer',
      action: 'Successfully deployed the new "Mobile App" project to production environment. The deployment included zero-downtime updates and automated testing.',
      time: '3 hours ago',
      color: 'from-orange-500 to-red-500',
      icon: '📱',
      emoji: '🔥',
      badge: 'DevOps Lead',
      likes: 18,
      comments: 9,
      project: 'Mobile App Launch',
      status: 'deployed',
      priority: 'critical'
    },
  ];

  // Performance metrics
  const performanceMetrics = {
    productivity: 87,
    efficiency: 92,
    collaboration: 78,
    quality: 95
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 1000);
  };

  const getGreeting = () => {
    const greetings = {
      morning: { 
        icon: '☀️', 
        message: 'Good Morning!', 
        sub: 'Ready to conquer the day?',
        quote: '"The secret of getting ahead is getting started."'
      },
      afternoon: { 
        icon: '🌤️', 
        message: 'Good Afternoon!', 
        sub: 'Keep up the great work!',
        quote: '"Productivity is never an accident. It is always the result of a commitment to excellence."'
      },
      evening: { 
        icon: '🌙', 
        message: 'Good Evening!', 
        sub: 'Time to wrap up and reflect',
        quote: '"Either you run the day or the day runs you."'
      }
    };
    return greetings[timeOfDay];
  };

  const greeting = getGreeting();

  return (
    <div className="space-y-8">
      {/* Hero Welcome Section - REMOVED Dashboard Settings button */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 p-8 text-white shadow-2xl">
        <div className="relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="flex-1">
              <div className="flex items-center gap-4 mb-4">
                <div className="text-4xl animate-bounce">{greeting.icon}</div>
                <div>
                  <h1 className="text-4xl font-bold mb-2">{greeting.message}</h1>
                  <p className="text-xl text-white/90">{greeting.sub}</p>
                  <p className="text-white/70 italic mt-2">{greeting.quote}</p>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-6 mt-6">
                <div className="flex items-center bg-white/20 backdrop-blur-sm px-4 py-3 rounded-xl hover:bg-white/30 transition-colors cursor-pointer" onClick={() => navigate('/tasks')}>
                  <FaCheckCircle className="text-2xl mr-3" />
                  <div>
                    <div className="font-bold text-2xl">{tasks.filter(t => t.status === 'completed').length}</div>
                    <div className="text-sm text-white/80">Tasks completed</div>
                  </div>
                </div>
                <div className="flex items-center bg-white/20 backdrop-blur-sm px-4 py-3 rounded-xl hover:bg-white/30 transition-colors cursor-pointer" onClick={() => navigate('/tasks?filter=pending')}>
                  <FaClock className="text-2xl mr-3" />
                  <div>
                    <div className="font-bold text-2xl">{tasks.filter(t => t.status === 'pending').length}</div>
                    <div className="text-sm text-white/80">Pending tasks</div>
                  </div>
                </div>
                <div className="flex items-center bg-white/20 backdrop-blur-sm px-4 py-3 rounded-xl hover:bg-white/30 transition-colors cursor-pointer" onClick={() => navigate('/tasks?filter=urgent')}>
                  <FaFire className="text-2xl mr-3 animate-pulse" />
                  <div>
                    <div className="font-bold text-2xl">{urgentTasks.length}</div>
                    <div className="text-sm text-white/80">Urgent priority</div>
                  </div>
                </div>
                <div className="flex items-center bg-white/20 backdrop-blur-sm px-4 py-3 rounded-xl hover:bg-white/30 transition-colors">
                  <FaTrophy className="text-2xl mr-3" />
                  <div>
                    <div className="font-bold text-2xl">{performanceMetrics.productivity}%</div>
                    <div className="text-sm text-white/80">Productivity score</div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* REMOVED Dashboard Settings button, kept only Refresh */}
            <div className="flex flex-col sm:flex-row lg:flex-col gap-4">
              <Button
                variant="white"
                size="large"
                icon={<FaSync className={isRefreshing ? 'animate-spin' : ''} />}
                className="bg-white/20 backdrop-blur-sm hover:bg-white/30"
                onClick={handleRefresh}
                disabled={isRefreshing}
              >
                {isRefreshing ? 'Refreshing...' : 'Refresh Dashboard'}
              </Button>
            </div>
          </div>
          
          {/* Animated background elements */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -translate-y-48 translate-x-48 animate-pulse"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full translate-y-32 -translate-x-32"></div>
          <div className="absolute top-1/2 left-1/4 w-32 h-32 bg-white/5 rounded-full animate-bounce"></div>
        </div>
      </div>

      {/* Stats Grid with Glass Effect - ICONS NOW VISIBLE IN WHITE */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            onClick={stat.onClick}
            className={`group relative ${stat.bgColor} backdrop-blur-sm rounded-2xl p-6 border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-500 cursor-pointer hover:-translate-y-1`}
          >
            <div className="flex items-center justify-between mb-6">
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-white text-2xl shadow-lg`}>
                {stat.icon}
              </div>
              <div className={`text-sm font-medium px-3 py-1 rounded-full ${
                stat.trend === 'up' ? 'bg-green-100 text-green-700' :
                stat.trend === 'down' ? 'bg-red-100 text-red-700' :
                'bg-blue-100 text-blue-700'
              }`}>
                <span className="inline-flex items-center">
                  {stat.trend === 'up' ? <FaArrowUp className="mr-1" /> : '→'}
                  {stat.change}
                </span>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-baseline gap-2">
                <h3 className="text-3xl font-bold text-gray-800">{stat.value}</h3>
                {stat.total && (
                  <span className="text-gray-500 text-sm">/ {stat.total}</span>
                )}
              </div>
              <p className="text-gray-600 font-medium">{stat.label}</p>
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gray-300 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </div>
        ))}
      </div>

      {/* Quick Actions Grid - REMOVED "View Reports", ADDED "Team Chat" */}
      <div className="relative">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Quick Actions</h2>
            <p className="text-gray-600">Get things done faster with one click</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">Showing:</span>
            <select 
              value={statsPeriod}
              onChange={(e) => setStatsPeriod(e.target.value)}
              className="px-3 py-1 border border-gray-300 rounded-lg text-sm bg-white"
            >
              <option value="day">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
            </select>
          </div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {quickActions.map((action, index) => (
            <button
              key={index}
              onClick={action.onClick}
              className={`group relative flex flex-col items-center p-6 rounded-2xl ${action.color} text-white transition-all duration-500 hover:shadow-2xl transform hover:-translate-y-1 active:translate-y-0 overflow-hidden`}
            >
              {/* Animated background */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute top-0 left-0 w-32 h-32 bg-white/10 rounded-full -translate-x-16 -translate-y-16"></div>
                <div className="absolute bottom-0 right-0 w-32 h-32 bg-white/10 rounded-full translate-x-16 translate-y-16"></div>
              </div>
              
              <div className="relative z-10 text-3xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {action.icon}
              </div>
              <span className="relative z-10 font-semibold text-lg text-center mb-2">{action.label}</span>
              <span className="relative z-10 text-sm text-white/80 text-center">{action.description}</span>
              <FaChevronRight className="relative z-10 mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-pulse" />
            </button>
          ))}
        </div>
      </div>

      {/* MAIN GRID - WIDER RECENT ACTIVITY */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Tasks & Performance - Now takes 2 columns */}
        <div className="lg:col-span-2 space-y-8">
          {/* Tasks Overview with Tabs */}
          <Card className="rounded-2xl border border-gray-200/50 shadow-lg overflow-hidden">
            <div className="border-b border-gray-200">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between p-6 pb-0">
                <div>
                  <h2 className="text-xl font-bold text-gray-800">Tasks Overview</h2>
                  <p className="text-gray-600">Manage and track your tasks</p>
                </div>
                <div className="flex space-x-2 mt-4 sm:mt-0">
                  {['overview', 'urgent', 'completed'].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                        activeTab === tab 
                          ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg' 
                          : 'text-gray-600 hover:text-gray-800 hover:bg-gray-100'
                      }`}
                    >
                      {tab.charAt(0).toUpperCase() + tab.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="p-6">
              {activeTab === 'overview' && (
                <div className="space-y-4">
                  {recentTasks.map((task, index) => (
                    <div
                      key={index}
                      onClick={() => navigate(`/tasks?task=${task.id}`)}
                      className="group flex items-center p-4 bg-gradient-to-r from-gray-50 to-white border border-gray-200 rounded-xl hover:border-blue-300 hover:shadow-lg transition-all duration-300 cursor-pointer"
                    >
                      <div className={`w-3 h-3 rounded-full mr-4 ${
                        task.priority === 'high' ? 'bg-gradient-to-r from-red-500 to-pink-500' :
                        task.priority === 'medium' ? 'bg-gradient-to-r from-yellow-500 to-amber-500' :
                        'bg-gradient-to-r from-blue-500 to-cyan-500'
                      }`} />
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h4 className="font-medium text-gray-800 group-hover:text-blue-600">
                            {task.title}
                          </h4>
                          <span className="text-sm text-gray-500">
                            {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'No due date'}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mt-1">{task.description?.substring(0, 60)}...</p>
                        <div className="flex items-center mt-2 space-x-4">
                          <span className={`px-3 py-1 text-xs rounded-full ${
                            task.status === 'completed' ? 'bg-gradient-to-r from-green-100 to-emerald-100 text-green-800' :
                            task.status === 'in-progress' ? 'bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-800' :
                            'bg-gradient-to-r from-yellow-100 to-amber-100 text-yellow-800'
                          }`}>
                            {task.status}
                          </span>
                          {task.assignee && (
                            <span className="text-sm text-gray-500 flex items-center">
                              <FaUserFriends className="mr-1" /> {task.assignee}
                            </span>
                          )}
                        </div>
                      </div>
                      <FaChevronRight className="ml-4 text-gray-400 group-hover:text-blue-500 group-hover:translate-x-1 transition-transform" />
                    </div>
                  ))}
                </div>
              )}
              
              {activeTab === 'urgent' && (
                <div className="space-y-4">
                  {urgentTasks.map((task, index) => (
                    <div
                      key={index}
                      onClick={() => navigate(`/tasks?task=${task.id}`)}
                      className="group flex items-center p-4 bg-gradient-to-r from-red-50 to-pink-50 border border-red-200 rounded-xl hover:border-red-300 hover:shadow-lg transition-all duration-300 cursor-pointer"
                    >
                      <FaFire className="text-red-500 mr-4 animate-pulse" />
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-800 group-hover:text-red-600">
                          ⚠️ {task.title}
                        </h4>
                        <p className="text-sm text-gray-600 mt-1">High priority - Requires immediate attention</p>
                        <div className="flex items-center mt-2 space-x-4">
                          <span className="text-sm text-red-600 font-medium">URGENT</span>
                          <span className="text-sm text-gray-500">
                            Due: {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'ASAP'}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              
              {activeTab === 'completed' && (
                <div className="space-y-4">
                  {completedTasks.map((task, index) => (
                    <div
                      key={index}
                      onClick={() => navigate(`/tasks?task=${task.id}`)}
                      className="group flex items-center p-4 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl hover:border-green-300 hover:shadow-lg transition-all duration-300 cursor-pointer"
                    >
                      <FaCheckCircle className="text-green-500 mr-4" />
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-800 group-hover:text-green-600 line-through">
                          ✓ {task.title}
                        </h4>
                        <p className="text-sm text-gray-600 mt-1">Completed successfully</p>
                        <div className="flex items-center mt-2 space-x-4">
                          <span className="text-sm text-green-600 font-medium">COMPLETED</span>
                          <span className="text-sm text-gray-500">
                            {task.completedAt ? new Date(task.completedAt).toLocaleDateString() : 'Recently'}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              
              <div className="mt-6 pt-6 border-t border-gray-200">
                <Button
                  variant="outline"
                  className="w-full hover:bg-gradient-to-r hover:from-blue-50 hover:to-cyan-50"
                  onClick={() => navigate('/tasks')}
                >
                  View All Tasks
                </Button>
              </div>
            </div>
          </Card>

          {/* Performance Metrics */}
          <Card className="rounded-2xl border border-gray-200/50 shadow-lg">
            <div className="p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-6">Performance Metrics</h2>
              <div className="grid grid-cols-2 gap-6">
                {Object.entries(performanceMetrics).map(([key, value]) => (
                  <div key={key} className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-gray-700 capitalize">{key}</span>
                      <span className="text-lg font-bold text-gray-800">{value}%</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all duration-1000 ${
                          key === 'productivity' ? 'bg-gradient-to-r from-blue-500 to-cyan-500' :
                          key === 'efficiency' ? 'bg-gradient-to-r from-green-500 to-emerald-500' :
                          key === 'collaboration' ? 'bg-gradient-to-r from-purple-500 to-pink-500' :
                          'bg-gradient-to-r from-yellow-500 to-amber-500'
                        }`}
                        style={{ width: `${value}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-sm text-gray-500">
                      <span>Last week: {value - 5}%</span>
                      <span className="text-green-600 font-medium">+5%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>

        {/* Right Column - WIDER RECENT ACTIVITY (Now takes 1 column but is wider) */}
        <div className="space-y-8">
          {/* WIDER ENHANCED Recent Activity Section */}
          <Card className="rounded-2xl border border-gray-200/50 shadow-lg overflow-hidden">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-bold text-gray-800">Recent Activity</h2>
                  <p className="text-gray-600">Latest updates from your team</p>
                </div>
                <div className="flex items-center gap-2">
                  <FaBolt className="text-yellow-500 animate-pulse" />
                  <span className="text-sm font-medium text-yellow-600">Live Updates</span>
                </div>
              </div>
              
              <div className="space-y-6 max-h-[600px] overflow-y-auto pr-2">
                {activities.map((activity, index) => (
                  <div 
                    key={index} 
                    className="group relative bg-gradient-to-r from-gray-50/50 to-white border border-gray-200 rounded-2xl p-5 hover:border-blue-300 hover:shadow-lg transition-all duration-300"
                  >
                    {/* User Header */}
                    <div className="flex items-start gap-4 mb-4">
                      <div className={`w-16 h-16 bg-gradient-to-br ${activity.color} rounded-xl flex items-center justify-center text-white text-2xl font-bold shadow-lg`}>
                        {activity.user.charAt(0)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-bold text-lg text-gray-800">{activity.user}</h4>
                            <p className="text-sm text-gray-500">{activity.role}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs px-3 py-1.5 bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-800 rounded-full font-medium">
                              {activity.badge}
                            </span>
                            <span className="text-2xl">{activity.emoji}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Activity Content */}
                    <div className="mb-4">
                      <p className="text-gray-700 leading-relaxed">{activity.action}</p>
                      <div className="flex items-center gap-3 mt-3">
                        <span className="text-sm px-3 py-1.5 bg-gray-100 text-gray-700 rounded-full font-medium">
                          {activity.project}
                        </span>
                        <span className={`text-sm px-3 py-1.5 rounded-full font-medium ${
                          activity.status === 'completed' ? 'bg-green-100 text-green-800' :
                          activity.status === 'in-progress' ? 'bg-blue-100 text-blue-800' :
                          activity.status === 'deployed' ? 'bg-purple-100 text-purple-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {activity.status}
                        </span>
                        <span className={`text-sm px-3 py-1.5 rounded-full font-medium ${
                          activity.priority === 'critical' ? 'bg-red-100 text-red-800' :
                          activity.priority === 'high' ? 'bg-orange-100 text-orange-800' :
                          'bg-blue-100 text-blue-800'
                        }`}>
                          {activity.priority} priority
                        </span>
                      </div>
                    </div>
                    
                    {/* Activity Footer */}
                    <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                          <span className="text-3xl">{activity.icon}</span>
                          <span className="text-sm text-gray-500 font-medium">{activity.time}</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-4">
                        <button className="flex items-center gap-2 text-gray-500 hover:text-red-500 transition-colors group">
                          <FaHeart className="group-hover:scale-110 transition-transform" />
                          <span className="text-sm font-medium">{activity.likes}</span>
                        </button>
                        <button className="flex items-center gap-2 text-gray-500 hover:text-blue-500 transition-colors group">
                          <FaComment className="group-hover:scale-110 transition-transform" />
                          <span className="text-sm font-medium">{activity.comments}</span>
                        </button>
                        <button className="flex items-center gap-2 text-gray-500 hover:text-green-500 transition-colors group">
                          <FaReply className="group-hover:scale-110 transition-transform" />
                          <span className="text-sm font-medium">Reply</span>
                        </button>
                        <button className="text-gray-400 hover:text-gray-600 transition-colors">
                          <FaEllipsisH />
                        </button>
                      </div>
                    </div>
                    
                    {/* Hover Effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-50/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl pointer-events-none"></div>
                  </div>
                ))}
              </div>
              
              <Button
                variant="outline"
                className="w-full mt-6 hover:bg-gradient-to-r hover:from-gray-50 hover:to-gray-100 border-2 border-gray-300 group"
                onClick={() => alert('Full activity feed coming soon')}
              >
                <span className="group-hover:translate-x-1 transition-transform">View All Activity</span>
                <FaExternalLinkAlt className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </Card>

          {/* Upcoming Deadlines - Now appears below Recent Activity */}
          <Card className="rounded-2xl border border-gray-200/50 shadow-lg">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-800">Upcoming Deadlines</h2>
                <FaCalendarWeek className="text-blue-500" />
              </div>
              
              <div className="space-y-4">
                {upcomingDeadlines.map((item, index) => (
                  <div
                    key={index}
                    onClick={() => item.type === 'task' ? navigate('/tasks') : navigate('/projects')}
                    className="group flex items-center p-3 hover:bg-gray-50 rounded-xl transition-all duration-300 cursor-pointer hover:shadow-md"
                  >
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center mr-3 ${
                      item.type === 'task' 
                        ? 'bg-gradient-to-br from-blue-100 to-cyan-100 text-blue-600' 
                        : 'bg-gradient-to-br from-purple-100 to-pink-100 text-purple-600'
                    }`}>
                      {item.type === 'task' ? '✓' : '📁'}
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-center">
                        <h4 className="font-medium text-gray-800 group-hover:text-blue-600 truncate">
                          {item.title}
                        </h4>
                        <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                          item.daysLeft === 0 ? 'bg-red-100 text-red-800' :
                          item.daysLeft <= 3 ? 'bg-orange-100 text-orange-800' :
                          'bg-blue-100 text-blue-800'
                        }`}>
                          {item.daysLeft === 0 ? 'Today' : item.daysLeft <= 3 ? `${item.daysLeft}d` : `${item.daysLeft}d`}
                        </span>
                      </div>
                      <div className="flex items-center text-sm text-gray-500 mt-1">
                        <FaCalendarDay className="mr-1" size={12} />
                        Due: {new Date(item.dueDate).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                ))}
                
                {upcomingDeadlines.length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    <FaRegCalendarCheck className="text-4xl mx-auto mb-3 text-gray-300" />
                    <p>No upcoming deadlines</p>
                    <p className="text-sm text-gray-400">All caught up!</p>
                  </div>
                )}
              </div>
              
              <Button
                variant="outline"
                className="w-full mt-6 hover:bg-gradient-to-r hover:from-gray-50 hover:to-gray-100"
                onClick={() => navigate('/calendar')}
              >
                <FaCalendarAlt className="mr-2" />
                View Calendar
              </Button>
            </div>
          </Card>
        </div>
      </div>

      {/* Bottom Section - Projects & Team */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Active Projects */}
        <Card className="rounded-2xl border border-gray-200/50 shadow-lg">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-800">Active Projects</h2>
              <Button
                variant="link"
                onClick={() => navigate('/projects')}
                className="text-blue-600 hover:text-blue-800"
              >
                View All
              </Button>
            </div>
            
            <div className="space-y-4">
              {topProjects.map((project, index) => (
                <div
                  key={index}
                  onClick={() => setSelectedProject(project)}
                  className="group p-4 bg-gradient-to-r from-gray-50 to-white border border-gray-200 rounded-xl hover:shadow-md transition-all duration-300 cursor-pointer"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold text-gray-800 group-hover:text-blue-600">
                          {project.name}
                        </h4>
                        <span className={`px-3 py-1 text-sm rounded-full ${
                          project.status === 'active' ? 'bg-green-100 text-green-800' :
                          project.status === 'on-hold' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {project.status}
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm mb-3 line-clamp-2">{project.description}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="flex -space-x-2">
                            {project.teamMembers?.slice(0, 3).map((member, i) => (
                              <div
                                key={i}
                                className="w-8 h-8 rounded-full border-2 border-white bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white text-xs font-bold"
                              >
                                {member.name?.charAt(0) || 'U'}
                              </div>
                            ))}
                          </div>
                          <span className="text-sm text-gray-500">
                            {project.teamMembers?.length || 0} members
                          </span>
                        </div>
                        <div className="flex items-center">
                          <div className="w-24 bg-gray-200 rounded-full h-2 mr-3">
                            <div 
                              className="bg-gradient-to-r from-blue-500 to-cyan-500 h-2 rounded-full transition-all duration-500"
                              style={{ width: `${project.progress || 0}%` }}
                            />
                          </div>
                          <span className="text-sm font-medium text-gray-700">
                            {project.progress || 0}%
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Team Overview */}
        <Card className="rounded-2xl border border-gray-200/50 shadow-lg">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-800">Team Overview</h2>
              <Button
                variant="link"
                onClick={() => navigate('/teams')}
                className="text-blue-600 hover:text-blue-800"
              >
                View All
              </Button>
            </div>
            
            <div className="space-y-4">
              {members.slice(0, 5).map((member, index) => (
                <div
                  key={index}
                  onClick={() => navigate('/teams')}
                  className="group flex items-center p-4 hover:bg-gray-50 rounded-xl transition-all duration-200 cursor-pointer border border-transparent hover:border-blue-100"
                >
                  <div className="relative">
                    <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg">
                      {member.name?.charAt(0) || 'U'}
                    </div>
                    <div className={`absolute bottom-0 right-0 w-4 h-4 rounded-full border-2 border-white ${
                      member.status === 'online' ? 'bg-green-500' :
                      member.status === 'away' ? 'bg-yellow-500' : 'bg-gray-400'
                    }`} />
                  </div>
                  <div className="flex-1 ml-4">
                    <h4 className="font-medium text-gray-800 group-hover:text-blue-600">
                      {member.name || 'Unknown User'}
                    </h4>
                    <p className="text-sm text-gray-500">{member.role || 'Team Member'}</p>
                    <div className="flex items-center mt-2 space-x-3">
                      <span className="text-xs px-2 py-1 bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-800 rounded-full">
                        {member.tasks?.length || 0} tasks
                      </span>
                      <span className="text-xs px-2 py-1 bg-gradient-to-r from-green-100 to-emerald-100 text-green-800 rounded-full">
                        {member.projects?.length || 0} projects
                      </span>
                    </div>
                  </div>
                  <FaChevronRight className="text-gray-400 group-hover:text-blue-500 group-hover:translate-x-1 transition-transform" />
                </div>
              ))}
            </div>
            
            <div className="mt-6 grid grid-cols-3 gap-4">
              <div className="text-center p-3 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl">
                <div className="text-xl font-bold text-blue-800">{members.length}</div>
                <div className="text-xs text-blue-600">Total Members</div>
              </div>
              <div className="text-center p-3 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl">
                <div className="text-xl font-bold text-green-800">
                  {members.filter(m => m.status === 'online').length}
                </div>
                <div className="text-xs text-green-600">Online Now</div>
              </div>
              <div className="text-center p-3 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl">
                <div className="text-xl font-bold text-purple-800">{teams.length}</div>
                <div className="text-xs text-purple-600">Active Teams</div>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Quick Stats Footer */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-gray-800">{tasks.length}</div>
          <div className="text-sm text-gray-600">Total Tasks</div>
        </div>
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-blue-800">{projects.length}</div>
          <div className="text-sm text-blue-600">Projects</div>
        </div>
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-green-800">
            {Math.round(performanceMetrics.productivity)}%
          </div>
          <div className="text-sm text-green-600">Avg Productivity</div>
        </div>
        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-purple-800">
            {upcomingDeadlines.length}
          </div>
          <div className="text-sm text-purple-600">Upcoming Deadlines</div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;