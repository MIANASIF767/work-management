// src/pages/Tasks/Tasks.jsx
import React, { useState, useEffect } from 'react';
import { 
  FaPlus, FaFilter, FaSearch, FaCalendarAlt, FaUser, 
  FaFlag, FaCheckCircle, FaClock, FaEllipsisV, FaTrash,
  FaEdit, FaEye, FaSort, FaSortUp, FaSortDown, FaCalendarDay,
  FaPaperclip, FaComment, FaTag, FaStar, FaRocket,
  FaChartLine, FaBell, FaShareAlt, FaDownload, FaFire,
  FaBolt, FaRegClock, FaRegCalendarCheck, FaListUl
} from 'react-icons/fa';
import { useAppContext } from '../../context/AppContext';
import Card from '../../components/UI/Card';
import Button from '../../components/UI/Button';
import Input from '../../components/UI/Input';

const Tasks = () => {
  const { tasks, projects, members, addTask, updateTask } = useAppContext();
  const [selectedTask, setSelectedTask] = useState(null);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [sortBy, setSortBy] = useState('priority');
  const [sortOrder, setSortOrder] = useState('desc');
  const [viewMode, setViewMode] = useState('grid'); // grid or list
  const [selectedProject, setSelectedProject] = useState('all');
  const [selectedAssignee, setSelectedAssignee] = useState('all');
  const [hoveredTask, setHoveredTask] = useState(null);

  // Status options
  const statusOptions = [
    { id: 'all', label: 'All Tasks', color: 'from-gray-500 to-gray-700', icon: '📋' },
    { id: 'pending', label: 'Pending', color: 'from-yellow-500 to-amber-500', icon: '⏳' },
    { id: 'in-progress', label: 'In Progress', color: 'from-blue-500 to-cyan-500', icon: '🚀' },
    { id: 'completed', label: 'Completed', color: 'from-green-500 to-emerald-500', icon: '✅' },
    { id: 'overdue', label: 'Overdue', color: 'from-red-500 to-pink-500', icon: '⚠️' },
  ];

  // Priority options
  const priorityOptions = [
    { id: 'high', label: 'High', color: 'from-red-500 to-pink-600', icon: <FaFire /> },
    { id: 'medium', label: 'Medium', color: 'from-yellow-500 to-amber-600', icon: <FaBolt /> },
    { id: 'low', label: 'Low', color: 'from-green-500 to-emerald-600', icon: <FaRegClock /> },
  ];

  // Sort options
  const sortOptions = [
    { id: 'priority', label: 'Priority', icon: <FaFlag /> },
    { id: 'dueDate', label: 'Due Date', icon: <FaCalendarDay /> },
    { id: 'createdAt', label: 'Created', icon: <FaRegCalendarCheck /> },
    { id: 'assignee', label: 'Assignee', icon: <FaUser /> },
  ];

  // Get task status color
  const getStatusColor = (status, dueDate) => {
    const today = new Date();
    const due = dueDate ? new Date(dueDate) : null;
    
    if (status === 'completed') return 'bg-gradient-to-r from-green-500 to-emerald-600';
    if (status === 'in-progress') return 'bg-gradient-to-r from-blue-500 to-cyan-600';
    if (due && due < today && status !== 'completed') return 'bg-gradient-to-r from-red-500 to-pink-600';
    return 'bg-gradient-to-r from-yellow-500 to-amber-600';
  };

  // Get priority color
  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'high': return 'bg-gradient-to-r from-red-500 to-pink-600';
      case 'medium': return 'bg-gradient-to-r from-yellow-500 to-amber-600';
      case 'low': return 'bg-gradient-to-r from-green-500 to-emerald-600';
      default: return 'bg-gradient-to-r from-gray-500 to-gray-600';
    }
  };

  // Get status icon
  const getStatusIcon = (status) => {
    switch(status) {
      case 'completed': return <FaCheckCircle className="text-green-500" />;
      case 'in-progress': return <FaRocket className="text-blue-500" />;
      case 'pending': return <FaClock className="text-yellow-500" />;
      default: return <FaClock className="text-gray-500" />;
    }
  };

  // Filter and sort tasks
  const filteredTasks = tasks
    .filter(task => {
      // Apply search filter
      if (searchTerm && !task.title.toLowerCase().includes(searchTerm.toLowerCase()) && 
          !task.description?.toLowerCase().includes(searchTerm.toLowerCase())) {
        return false;
      }
      
      // Apply status filter
      if (activeFilter === 'overdue') {
        const due = task.dueDate ? new Date(task.dueDate) : null;
        const today = new Date();
        return due && due < today && task.status !== 'completed';
      }
      if (activeFilter !== 'all' && task.status !== activeFilter) return false;
      
      // Apply project filter
      if (selectedProject !== 'all' && task.projectId !== selectedProject) return false;
      
      // Apply assignee filter
      if (selectedAssignee !== 'all' && task.assignee !== selectedAssignee) return false;
      
      return true;
    })
    .sort((a, b) => {
      let aValue, bValue;
      
      switch(sortBy) {
        case 'priority':
          const priorityOrder = { high: 3, medium: 2, low: 1 };
          aValue = priorityOrder[a.priority] || 0;
          bValue = priorityOrder[b.priority] || 0;
          break;
        case 'dueDate':
          aValue = a.dueDate ? new Date(a.dueDate).getTime() : Infinity;
          bValue = b.dueDate ? new Date(b.dueDate).getTime() : Infinity;
          break;
        case 'createdAt':
          aValue = a.createdAt ? new Date(a.createdAt).getTime() : 0;
          bValue = b.createdAt ? new Date(b.createdAt).getTime() : 0;
          break;
        case 'assignee':
          aValue = a.assignee || '';
          bValue = b.assignee || '';
          break;
        default:
          return 0;
      }
      
      if (sortOrder === 'desc') {
        return bValue - aValue;
      }
      return aValue - bValue;
    });

  // Calculate task statistics
  const taskStats = {
    total: tasks.length,
    completed: tasks.filter(t => t.status === 'completed').length,
    inProgress: tasks.filter(t => t.status === 'in-progress').length,
    pending: tasks.filter(t => t.status === 'pending').length,
    overdue: tasks.filter(t => {
      const due = t.dueDate ? new Date(t.dueDate) : null;
      const today = new Date();
      return due && due < today && t.status !== 'completed';
    }).length,
  };

  const completionRate = taskStats.total > 0 
    ? Math.round((taskStats.completed / taskStats.total) * 100) 
    : 0;

  const handleViewTask = (task) => {
    setSelectedTask(task);
    setShowTaskModal(true);
  };

  const handleToggleStatus = (task) => {
    const newStatus = task.status === 'completed' ? 'pending' : 'completed';
    updateTask(task.id, { status: newStatus });
  };

  const handleDeleteTask = (taskId) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      // Handle task deletion
      alert('Task deletion will be implemented with backend');
    }
  };

  const handleCreateTask = () => {
    // Create a new task modal would go here
    alert('Create task feature will be implemented');
  };

  const toggleSortOrder = () => {
    setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
  };

  // Format date nicely
  const formatDate = (dateString) => {
    if (!dateString) return 'No due date';
    const date = new Date(dateString);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    if (date.toDateString() === today.toDateString()) return 'Today';
    if (date.toDateString() === tomorrow.toDateString()) return 'Tomorrow';
    
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric' 
    });
  };

  // Get time until due
  const getTimeUntilDue = (dueDate) => {
    if (!dueDate) return null;
    const due = new Date(dueDate);
    const now = new Date();
    const diffTime = due - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return { text: 'Overdue', color: 'text-red-500' };
    if (diffDays === 0) return { text: 'Due today', color: 'text-orange-500' };
    if (diffDays === 1) return { text: 'Due tomorrow', color: 'text-yellow-500' };
    if (diffDays <= 7) return { text: `Due in ${diffDays} days`, color: 'text-blue-500' };
    return { text: `Due in ${Math.floor(diffDays/7)} weeks`, color: 'text-gray-500' };
  };

  return (
    <div className="space-y-8">
      {/* Hero Header */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 p-8 text-white shadow-2xl">
        <div className="relative z-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h1 className="text-4xl font-bold mb-3">Task Management</h1>
              <p className="text-lg text-white/90 max-w-2xl">
                Stay organized and productive. Track your tasks, deadlines, and progress in one beautiful workspace.
              </p>
            </div>
            <Button 
              variant="white" 
              size="large"
              icon={<FaPlus />}
              className="bg-white/20 backdrop-blur-sm hover:bg-white/30 border-white/30 shadow-lg"
              onClick={handleCreateTask}
            >
              Add New Task
            </Button>
          </div>
          
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-32 translate-x-32"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-24 -translate-x-24"></div>
        </div>
      </div>

      {/* Task Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl p-6 text-white shadow-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm font-medium">Total Tasks</p>
              <p className="text-3xl font-bold mt-2">{taskStats.total}</p>
            </div>
            <div className="text-3xl">📋</div>
          </div>
          <div className="mt-4 h-2 bg-white/30 rounded-full">
            <div className="h-full bg-white rounded-full" style={{ width: '100%' }}></div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl p-6 text-white shadow-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm font-medium">Completed</p>
              <p className="text-3xl font-bold mt-2">{taskStats.completed}</p>
            </div>
            <div className="text-3xl">✅</div>
          </div>
          <div className="mt-4 h-2 bg-white/30 rounded-full">
            <div className="h-full bg-white rounded-full" style={{ width: `${completionRate}%` }}></div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-yellow-500 to-amber-500 rounded-2xl p-6 text-white shadow-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-yellow-100 text-sm font-medium">In Progress</p>
              <p className="text-3xl font-bold mt-2">{taskStats.inProgress}</p>
            </div>
            <div className="text-3xl">🚀</div>
          </div>
          <div className="mt-4 h-2 bg-white/30 rounded-full">
            <div className="h-full bg-white rounded-full" style={{ width: `${taskStats.inProgress/taskStats.total*100 || 0}%` }}></div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-red-500 to-pink-500 rounded-2xl p-6 text-white shadow-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-red-100 text-sm font-medium">Overdue</p>
              <p className="text-3xl font-bold mt-2">{taskStats.overdue}</p>
            </div>
            <div className="text-3xl">⚠️</div>
          </div>
          <div className="mt-4 h-2 bg-white/30 rounded-full">
            <div className="h-full bg-white rounded-full" style={{ width: `${taskStats.overdue/taskStats.total*100 || 0}%` }}></div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl p-6 text-white shadow-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm font-medium">Completion Rate</p>
              <p className="text-3xl font-bold mt-2">{completionRate}%</p>
            </div>
            <div className="text-3xl">📈</div>
          </div>
          <div className="mt-4 h-2 bg-white/30 rounded-full">
            <div className="h-full bg-white rounded-full" style={{ width: `${completionRate}%` }}></div>
          </div>
        </div>
      </div>

      {/* Filters and Controls */}
      <Card className="rounded-2xl border border-gray-200/50 shadow-lg">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          {/* Filter Chips */}
          <div className="flex flex-wrap gap-3">
            {statusOptions.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`group relative flex items-center gap-2 px-5 py-3 rounded-xl font-medium transition-all duration-300 ${
                  activeFilter === filter.id
                    ? `bg-gradient-to-r ${filter.color} text-white shadow-lg`
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:shadow-md'
                }`}
              >
                <span className="text-lg">{filter.icon}</span>
                <span>{filter.label}</span>
                <span className={`ml-2 text-xs px-2 py-1 rounded-full ${
                  activeFilter === filter.id
                    ? 'bg-white/30 text-white'
                    : 'bg-gray-300 text-gray-700'
                }`}>
                  {filter.id === 'all' ? tasks.length :
                   filter.id === 'overdue' ? taskStats.overdue :
                   tasks.filter(t => t.status === filter.id).length}
                </span>
                {activeFilter === filter.id && (
                  <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-8 h-1 bg-current rounded-full"></div>
                )}
              </button>
            ))}
          </div>

          {/* Search and Sort */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative">
              <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search tasks..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full sm:w-64 bg-gray-50"
              />
            </div>
            
            {/* Sort Button */}
            <div className="flex items-center gap-2">
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none pl-4 pr-10 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50"
                >
                  {sortOptions.map((option) => (
                    <option key={option.id} value={option.id}>{option.label}</option>
                  ))}
                </select>
                <FaSort className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
              </div>
              <button
                onClick={toggleSortOrder}
                className="p-3 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors"
              >
                {sortOrder === 'asc' ? <FaSortUp /> : <FaSortDown />}
              </button>
            </div>
          </div>
        </div>

        {/* Additional Filters */}
        <div className="mt-6 flex flex-wrap gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Project</label>
            <select
              value={selectedProject}
              onChange={(e) => setSelectedProject(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Projects</option>
              {projects.map(project => (
                <option key={project.id} value={project.id}>{project.name}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Assignee</label>
            <select
              value={selectedAssignee}
              onChange={(e) => setSelectedAssignee(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Assignees</option>
              {members.map(member => (
                <option key={member.id} value={member.name}>{member.name}</option>
              ))}
            </select>
          </div>

          {/* View Toggle */}
          <div className="ml-auto flex items-center gap-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-3 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-blue-100 text-blue-600' : 'text-gray-400 hover:text-gray-600'}`}
            >
              <div className="grid grid-cols-2 gap-1 w-6 h-6">
                <div className={`rounded ${viewMode === 'grid' ? 'bg-blue-600' : 'bg-gray-400'}`}></div>
                <div className={`rounded ${viewMode === 'grid' ? 'bg-blue-600' : 'bg-gray-400'}`}></div>
                <div className={`rounded ${viewMode === 'grid' ? 'bg-blue-600' : 'bg-gray-400'}`}></div>
                <div className={`rounded ${viewMode === 'grid' ? 'bg-blue-600' : 'bg-gray-400'}`}></div>
              </div>
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-3 rounded-lg transition-all ${viewMode === 'list' ? 'bg-blue-100 text-blue-600' : 'text-gray-400 hover:text-gray-600'}`}
            >
              <FaListUl className="w-6 h-6" />
            </button>
          </div>
        </div>
      </Card>

      {/* Tasks Grid/List */}
      {filteredTasks.length === 0 ? (
        <div className="text-center py-16">
          <div className="inline-block p-12 bg-gradient-to-br from-gray-50 to-gray-100 rounded-3xl shadow-xl mb-8">
            <div className="text-8xl mb-6">📝</div>
            <h3 className="text-3xl font-bold text-gray-800 mb-3">
              {tasks.length === 0 ? 'No tasks created yet' : 'No tasks match your filters'}
            </h3>
            <p className="text-gray-600 text-lg max-w-md mx-auto mb-8">
              {tasks.length === 0 
                ? 'Create your first task to get started with task management'
                : 'Try adjusting your search or filter criteria to find what you\'re looking for'}
            </p>
            <Button 
              size="xlarge"
              icon={<FaPlus />}
              className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 shadow-xl text-lg px-8 py-4"
              onClick={handleCreateTask}
            >
              Create Your First Task
            </Button>
          </div>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTasks.map((task) => {
            const timeInfo = getTimeUntilDue(task.dueDate);
            const project = projects.find(p => p.id === task.projectId);
            
            return (
              <div
                key={task.id}
                className="group relative bg-gradient-to-br from-white to-gray-50 rounded-2xl border border-gray-200/50 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 overflow-hidden"
                onMouseEnter={() => setHoveredTask(task.id)}
                onMouseLeave={() => setHoveredTask(null)}
              >
                {/* Priority Indicator */}
                <div className={`absolute top-0 left-0 h-2 w-full ${getPriorityColor(task.priority)}`}></div>

                {/* Task Content */}
                <div className="p-6 space-y-4">
                  {/* Header */}
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-3">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(task.status, task.dueDate)} text-white`}>
                          {getStatusIcon(task.status)}
                        </span>
                        {task.priority === 'high' && (
                          <span className="px-2 py-1 bg-red-100 text-red-700 text-xs rounded-full flex items-center gap-1">
                            <FaFire className="text-xs" /> Urgent
                          </span>
                        )}
                      </div>
                      <h3 className="text-xl font-bold text-gray-800 mb-2 line-clamp-2">{task.title}</h3>
                      <p className="text-gray-600 text-sm line-clamp-2">
                        {task.description || 'No description provided'}
                      </p>
                    </div>
                    <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg">
                      <FaEllipsisV />
                    </button>
                  </div>

                  {/* Project and Assignee */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {project && (
                        <div className="flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm">
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          {project.name}
                        </div>
                      )}
                    </div>
                    {task.assignee && (
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                          {task.assignee.charAt(0)}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Due Date */}
                  {task.dueDate && (
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                      <div className="flex items-center gap-3">
                        <FaCalendarAlt className="text-gray-400" />
                        <div>
                          <div className="text-sm font-medium text-gray-700">{formatDate(task.dueDate)}</div>
                          {timeInfo && (
                            <div className={`text-xs font-medium ${timeInfo.color}`}>
                              {timeInfo.text}
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="text-2xl">📅</div>
                    </div>
                  )}

                  {/* Tags */}
                  {task.tags && task.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {task.tags.slice(0, 3).map((tag, index) => (
                        <span key={index} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs">
                          {tag}
                        </span>
                      ))}
                      {task.tags.length > 3 && (
                        <span className="px-3 py-1 bg-gray-200 text-gray-600 rounded-full text-xs">
                          +{task.tags.length - 3}
                        </span>
                      )}
                    </div>
                  )}

                  {/* Action Bar */}
                  <div className="pt-4 border-t border-gray-200">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-4">
                        <button
                          onClick={() => handleToggleStatus(task)}
                          className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${task.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                        >
                          {task.status === 'completed' ? <FaCheckCircle /> : <FaClock />}
                          <span className="text-sm font-medium">
                            {task.status === 'completed' ? 'Completed' : 'Mark Complete'}
                          </span>
                        </button>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleViewTask(task)}
                          className="p-2 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-lg"
                          title="View Details"
                        >
                          <FaEye />
                        </button>
                        <button
                          onClick={() => handleDeleteTask(task.id)}
                          className="p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg"
                          title="Delete Task"
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Hover Effects */}
                {hoveredTask === task.id && (
                  <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent pointer-events-none"></div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        /* List View */
        <div className="space-y-4">
          {filteredTasks.map((task) => {
            const timeInfo = getTimeUntilDue(task.dueDate);
            const project = projects.find(p => p.id === task.projectId);
            
            return (
              <div
                key={task.id}
                className="group bg-white rounded-2xl border border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
              >
                <div className="p-6">
                  <div className="flex items-start gap-6">
                    {/* Checkbox */}
                    <div className="flex-shrink-0">
                      <button
                        onClick={() => handleToggleStatus(task)}
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                          task.status === 'completed'
                            ? 'bg-green-500 border-green-500'
                            : 'border-gray-300 hover:border-blue-500'
                        }`}
                      >
                        {task.status === 'completed' && (
                          <FaCheckCircle className="text-white text-xs" />
                        )}
                      </button>
                    </div>

                    {/* Task Info */}
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className={`text-lg font-semibold ${task.status === 'completed' ? 'line-through text-gray-500' : 'text-gray-800'}`}>
                          {task.title}
                        </h3>
                        <span className={`px-2 py-1 rounded-full text-xs font-bold ${getPriorityColor(task.priority)} text-white`}>
                          {task.priority}
                        </span>
                        <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(task.status, task.dueDate)} text-white`}>
                          {task.status}
                        </span>
                      </div>
                      
                      <p className="text-gray-600 mb-4">
                        {task.description || 'No description provided'}
                      </p>

                      {/* Meta Info */}
                      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                        {project && (
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                            <span>{project.name}</span>
                          </div>
                        )}
                        
                        {task.assignee && (
                          <div className="flex items-center gap-2">
                            <FaUser className="text-gray-400" />
                            <span>{task.assignee}</span>
                          </div>
                        )}
                        
                        {task.dueDate && (
                          <div className="flex items-center gap-2">
                            <FaCalendarAlt className="text-gray-400" />
                            <span className={timeInfo?.color}>{formatDate(task.dueDate)}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex-shrink-0 flex items-center gap-2">
                      <button
                        onClick={() => handleViewTask(task)}
                        className="p-2 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-lg"
                        title="View Details"
                      >
                        <FaEye />
                      </button>
                      <button
                        onClick={() => handleDeleteTask(task.id)}
                        className="p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg"
                        title="Delete Task"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

    
    </div>
  );
};

export default Tasks;