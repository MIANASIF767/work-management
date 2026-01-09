// src/pages/Projects/Projects.jsx
import React, { useState, useEffect } from 'react';
import { 
  FaPlus, FaFilter, FaSearch, FaUsers, FaBuilding, 
  FaCalendar, FaFlag, FaTrash, FaEdit, FaChevronRight,
  FaRocket, FaCheckCircle, FaPauseCircle, FaLightbulb,
  FaChartLine, FaEllipsisV, FaEye, FaExternalLinkAlt
} from 'react-icons/fa';
import { useAppContext } from '../../context/AppContext';
import Card from '../../components/UI/Card';
import Button from '../../components/UI/Button';
import Input from '../../components/UI/Input';

// Import your existing modals
import ProjectDetailsModal from '../../components/Projects/ProjectDetailsModal';
import AddProjectModal from '../../components/Projects/AddProjectModal';
import EditProjectModal from '../../components/Projects/EditProjectModal';
import AddMemberModal from '../../components/Teams/AddMemberModal';

const Projects = () => {
  const { projects, addProject, updateProject } = useAppContext();
  const [selectedProject, setSelectedProject] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showAddMemberModal, setShowAddMemberModal] = useState(false);
  const [showAddProjectModal, setShowAddProjectModal] = useState(false);
  const [showEditProjectModal, setShowEditProjectModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [hoveredProject, setHoveredProject] = useState(null);

  const filters = [
    { id: 'all', label: 'All Projects', count: projects.length, icon: '📁', color: 'from-blue-500 to-cyan-500' },
    { id: 'active', label: 'Active', count: projects.filter(p => p.status === 'active').length, icon: '🚀', color: 'from-green-500 to-emerald-500' },
    { id: 'completed', label: 'Completed', count: projects.filter(p => p.status === 'completed').length, icon: '✅', color: 'from-purple-500 to-pink-500' },
    { id: 'on-hold', label: 'On Hold', count: projects.filter(p => p.status === 'on-hold').length, icon: '⏸️', color: 'from-orange-500 to-red-500' },
    { id: 'planning', label: 'Planning', count: projects.filter(p => p.status === 'planning').length, icon: '💡', color: 'from-yellow-500 to-amber-500' },
  ];

  const sortOptions = [
    { id: 'newest', label: 'Newest First' },
    { id: 'oldest', label: 'Oldest First' },
    { id: 'progress', label: 'Progress' },
    { id: 'priority', label: 'Priority' },
    { id: 'deadline', label: 'Deadline' },
  ];

  const getStatusIcon = (status) => {
    switch(status) {
      case 'active': return <FaRocket className="text-green-500" />;
      case 'completed': return <FaCheckCircle className="text-blue-500" />;
      case 'planning': return <FaLightbulb className="text-yellow-500" />;
      case 'on-hold': return <FaPauseCircle className="text-red-500" />;
      default: return <FaFlag className="text-gray-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'active': return 'bg-gradient-to-r from-green-500 to-emerald-600';
      case 'completed': return 'bg-gradient-to-r from-blue-500 to-cyan-600';
      case 'planning': return 'bg-gradient-to-r from-yellow-500 to-amber-600';
      case 'on-hold': return 'bg-gradient-to-r from-orange-500 to-red-600';
      default: return 'bg-gradient-to-r from-gray-500 to-gray-600';
    }
  };

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'high': return 'bg-gradient-to-r from-red-500 to-pink-600';
      case 'medium': return 'bg-gradient-to-r from-yellow-500 to-amber-600';
      case 'low': return 'bg-gradient-to-r from-green-500 to-emerald-600';
      default: return 'bg-gradient-to-r from-gray-500 to-gray-600';
    }
  };

  const filteredProjects = projects
    .filter(project => {
      // Apply search filter
      if (searchTerm && !project.name.toLowerCase().includes(searchTerm.toLowerCase()) && 
          !project.description?.toLowerCase().includes(searchTerm.toLowerCase())) {
        return false;
      }
      
      // Apply status filter
      if (activeFilter === 'all') return true;
      return project.status === activeFilter;
    })
    .sort((a, b) => {
      if (sortBy === 'newest') return new Date(b.createdAt || Date.now()) - new Date(a.createdAt || Date.now());
      if (sortBy === 'oldest') return new Date(a.createdAt || Date.now()) - new Date(b.createdAt || Date.now());
      if (sortBy === 'progress') return (b.progress || 0) - (a.progress || 0);
      if (sortBy === 'priority') {
        const priorityOrder = { high: 3, medium: 2, low: 1 };
        return (priorityOrder[b.priority] || 0) - (priorityOrder[a.priority] || 0);
      }
      if (sortBy === 'deadline') return new Date(a.deadline || '9999-12-31') - new Date(b.deadline || '9999-12-31');
      return 0;
    });

  const handleViewDetails = (project) => {
    setSelectedProject(project);
    setShowDetailsModal(true);
  };

  const handleEditProject = (project) => {
    setSelectedProject(project);
    setShowEditProjectModal(true);
  };

  const handleAddMember = (project) => {
    setSelectedProject(project);
    setShowAddMemberModal(true);
  };

  const handleAddProject = (projectData) => {
    const newProject = {
      ...projectData,
      id: Date.now().toString(),
      progress: 0,
      status: 'planning',
      teamMembers: [],
      clientLogo: projectData.client?.charAt(0) || 'C',
      team: 'General Team',
      budget: `$${projectData.budget || '0'}`,
      deadline: projectData.deadline || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      createdAt: new Date().toISOString(),
      priority: projectData.priority || 'medium'
    };
    
    addProject(newProject);
    setShowAddProjectModal(false);
  };

  const handleEditProjectSave = (projectData) => {
    if (selectedProject) {
      updateProject(selectedProject.id, projectData);
      setShowEditProjectModal(false);
      setSelectedProject(prev => ({ ...prev, ...projectData }));
    }
  };

  const handleDeleteProject = (projectId) => {
    if (window.confirm('Are you sure you want to delete this project? This action cannot be undone.')) {
      // Since deleteProject is not defined in your AppContext, we'll handle it differently
      const updatedProjects = projects.filter(p => p.id !== projectId);
      if (selectedProject?.id === projectId) {
        setSelectedProject(null);
        setShowDetailsModal(false);
      }
      alert('Project deletion will be fully implemented with backend');
    }
  };

  const handleAddMemberToProject = (memberData) => {
    if (!selectedProject) return;
    
    // Add member to project
    const updatedProject = {
      ...selectedProject,
      teamMembers: [...(selectedProject.teamMembers || []), memberData]
    };
    
    updateProject(selectedProject.id, updatedProject);
    setShowAddMemberModal(false);
    setSelectedProject(updatedProject);
  };

  // Calculate stats dynamically
  const stats = [
    { 
      label: 'Total Projects', 
      value: projects.length, 
      color: 'from-blue-500 to-cyan-500',
      icon: '📋',
      change: '+12% from last month'
    },
    { 
      label: 'Active Projects', 
      value: projects.filter(p => p.status === 'active').length, 
      color: 'from-green-500 to-emerald-500',
      icon: '🚀',
      change: '5 in progress'
    },
    { 
      label: 'Avg Progress', 
      value: `${Math.round(projects.reduce((acc, proj) => acc + (proj.progress || 0), 0) / (projects.length || 1)) || 0}%`,
      color: 'from-purple-500 to-pink-500',
      icon: '📈',
      change: '+8% this week'
    },
    { 
      label: 'Team Members', 
      value: projects.reduce((acc, proj) => acc + (proj.teamMembers?.length || 0), 0), 
      color: 'from-orange-500 to-amber-500',
      icon: '👥',
      change: 'Across all projects'
    },
  ];

  return (
    <div className="space-y-8">
      {/* Hero Header */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-8 text-white shadow-2xl">
        <div className="relative z-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h1 className="text-4xl font-bold mb-3">Projects Dashboard</h1>
              <p className="text-lg text-white/90 max-w-2xl">
                Track, manage, and collaborate on all your projects in one beautiful workspace.
                {projects.length > 0 && ` You have ${projects.length} active projects.`}
              </p>
            </div>
            <Button 
              variant="white" 
              size="large"
              icon={<FaPlus />}
              className="bg-white/20 backdrop-blur-sm hover:bg-white/30 border-white/30"
              onClick={() => setShowAddProjectModal(true)}
            >
              Create New Project
            </Button>
          </div>
          
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-32 translate-x-32"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-24 -translate-x-24"></div>
        </div>
      </div>

      {/* Stats Cards with Glass Effect */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="group relative bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-white text-xl`}>
                {stat.icon}
              </div>
              <div className="text-sm font-medium text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                {stat.change}
              </div>
            </div>
            <div className="space-y-1">
              <div className="flex items-baseline gap-2">
                <h3 className="text-3xl font-bold text-gray-800">{stat.value}</h3>
                <div className={`w-12 h-1 rounded-full bg-gradient-to-r ${stat.color}`}></div>
              </div>
              <p className="text-gray-600 font-medium">{stat.label}</p>
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gray-200 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </div>
        ))}
      </div>

      {/* Search and Filter Bar */}
      <Card className="rounded-2xl border border-gray-200/50 shadow-lg">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          {/* Filter Chips */}
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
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
                  {filter.count}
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
                placeholder="Search projects..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full sm:w-64 bg-gray-50"
              />
            </div>
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none pl-4 pr-10 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full bg-gray-50"
              >
                {sortOptions.map((option) => (
                  <option key={option.id} value={option.id}>{option.label}</option>
                ))}
              </select>
              <FaChevronRight className="absolute right-4 top-1/2 transform -translate-y-1/2 rotate-90 text-gray-400 pointer-events-none" />
            </div>
          </div>
        </div>
      </Card>

      {/* Projects Grid */}
      {filteredProjects.length === 0 ? (
        <div className="text-center py-16">
          <div className="inline-block p-8 bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl shadow-lg mb-6">
            <div className="text-6xl mb-4">📂</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">
              {projects.length === 0 ? 'No projects yet' : 'No matching projects'}
            </h3>
            <p className="text-gray-600 max-w-md mx-auto mb-6">
              {projects.length === 0 
                ? 'Start by creating your first project to organize your work' 
                : 'Try adjusting your search or filter criteria'}
            </p>
            <Button 
              size="large"
              icon={<FaPlus />}
              className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 shadow-lg"
              onClick={() => setShowAddProjectModal(true)}
            >
              Create New Project
            </Button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group relative bg-gradient-to-br from-white to-gray-50 rounded-2xl border border-gray-200/50 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 overflow-hidden"
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              {/* Project Status Ribbon */}
              <div className={`absolute top-0 right-0 ${getStatusColor(project.status)} text-white px-4 py-2 rounded-bl-lg text-sm font-semibold flex items-center gap-2`}>
                {getStatusIcon(project.status)}
                <span className="capitalize">{project.status}</span>
              </div>

              {/* Project Image/Color Header */}
              <div className="h-40 relative overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-r ${getStatusColor(project.status)} opacity-20`}></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className={`w-20 h-20 rounded-2xl ${getStatusColor(project.status)} opacity-30 blur-xl`}></div>
                </div>
                <div className="relative z-10 p-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${getPriorityColor(project.priority || 'medium')} text-white mb-3`}>
                        {project.priority || 'Medium'} Priority
                      </span>
                      <h3 className="text-2xl font-bold text-gray-800 mb-2">{project.name}</h3>
                    </div>
                    <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-white/50 rounded-lg">
                      <FaEllipsisV />
                    </button>
                  </div>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6 space-y-6">
                {/* Description */}
                <p className="text-gray-600 line-clamp-2">
                  {project.description || 'No description provided for this project.'}
                </p>

                {/* Progress Bar */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-700">Progress</span>
                    <span className="text-lg font-bold text-gray-800">{project.progress || 0}%</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-1000 ${getStatusColor(project.status)}`}
                      style={{ width: `${project.progress || 0}%` }}
                    ></div>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center p-3 bg-gray-50 rounded-xl">
                    <div className="text-lg font-bold text-gray-800">{project.teamMembers?.length || 0}</div>
                    <div className="text-xs text-gray-500">Members</div>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-xl">
                    <div className="text-lg font-bold text-gray-800">
                      {project.deadline ? new Date(project.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : 'N/A'}
                    </div>
                    <div className="text-xs text-gray-500">Deadline</div>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-xl">
                    <div className="text-lg font-bold text-gray-800">{project.budget || 'N/A'}</div>
                    <div className="text-xs text-gray-500">Budget</div>
                  </div>
                </div>

                {/* Team Members */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium text-gray-700">Team Members</span>
                    <button 
                      onClick={() => handleAddMember(project)}
                      className="text-xs text-blue-600 hover:text-blue-800 font-medium"
                    >
                      + Add
                    </button>
                  </div>
                  <div className="flex items-center">
                    <div className="flex -space-x-3">
                      {project.teamMembers?.slice(0, 4).map((member, index) => (
                        <div 
                          key={index}
                          className={`w-10 h-10 rounded-full border-2 border-white ${
                            getPriorityColor(['high', 'medium', 'low'][index % 3])
                          } flex items-center justify-center text-white font-bold text-sm shadow-lg transition-transform duration-300 hover:scale-110 hover:z-10`}
                          title={`${member.name} - ${member.role}`}
                        >
                          {member.name?.charAt(0) || 'U'}
                        </div>
                      ))}
                      {project.teamMembers?.length > 4 && (
                        <div className="w-10 h-10 rounded-full border-2 border-white bg-gradient-to-r from-gray-400 to-gray-600 flex items-center justify-center text-white font-bold text-sm shadow-lg">
                          +{project.teamMembers.length - 4}
                        </div>
                      )}
                      {(!project.teamMembers || project.teamMembers.length === 0) && (
                        <div className="text-sm text-gray-400 italic">No team members yet</div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-4 border-t border-gray-200">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center text-sm text-gray-500">
                      <FaCalendar className="mr-2" />
                      <span>Started {project.createdAt ? new Date(project.createdAt).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : 'Recently'}</span>
                    </div>
                    <div className="flex space-x-2">
                      <Button 
                        variant="ghost" 
                        size="small"
                        onClick={() => handleViewDetails(project)}
                        className="group/btn"
                      >
                        <FaEye className="mr-2 group-hover/btn:animate-pulse" />
                        View
                      </Button>
                      <Button 
                        size="small"
                        onClick={() => handleViewDetails(project)}
                        className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600"
                      >
                        Open
                        <FaExternalLinkAlt className="ml-2" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Hover Overlay */}
              {hoveredProject === project.id && (
                <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent pointer-events-none"></div>
              )}
            </div>
          ))}

          {/* Add Project Card */}
          <div
            onClick={() => setShowAddProjectModal(true)}
            className="group relative border-3 border-dashed border-gray-300 hover:border-blue-400 rounded-2xl flex flex-col items-center justify-center min-h-[400px] cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl"
          >
            <div className="text-center p-8">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center text-white text-2xl">
                  <FaPlus />
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Create New Project</h3>
              <p className="text-gray-500 mb-4 max-w-xs">
                Start a new project and collaborate with your team
              </p>
              <div className="inline-flex items-center text-blue-600 font-medium group-hover:text-blue-800">
                <span>Get Started</span>
                <FaChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
            
            {/* Animated background elements */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <div className="absolute top-4 right-4 w-8 h-8 bg-blue-500/10 rounded-full"></div>
              <div className="absolute bottom-4 left-4 w-6 h-6 bg-cyan-500/10 rounded-full"></div>
            </div>
          </div>
        </div>
      )}

      {/* Empty State Illustration */}
      {projects.length === 0 && (
        <div className="text-center py-12">
          <div className="max-w-2xl mx-auto">
            <div className="relative inline-block mb-8">
              <div className="w-48 h-48 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center">
                <div className="text-6xl">🎯</div>
              </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-3">Ready to launch your first project?</h3>
            <p className="text-gray-600 text-lg mb-8 max-w-md mx-auto">
              Create a project to organize tasks, collaborate with team members, and track progress in real-time.
            </p>
            <Button 
              size="xlarge"
              icon={<FaRocket />}
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 shadow-xl text-lg px-8 py-4"
              onClick={() => setShowAddProjectModal(true)}
            >
              Launch Your First Project
            </Button>
          </div>
        </div>
      )}

      {/* Modals */}
      {showDetailsModal && selectedProject && (
        <ProjectDetailsModal
          project={selectedProject}
          onClose={() => {
            setShowDetailsModal(false);
            setSelectedProject(null);
          }}
          onAddMember={() => handleAddMember(selectedProject)}
          onEditProject={() => handleEditProject(selectedProject)}
          onDeleteProject={() => handleDeleteProject(selectedProject.id)}
          onStartChat={() => {}}
        />
      )}

      {showAddProjectModal && (
        <AddProjectModal
          onClose={() => setShowAddProjectModal(false)}
          onSave={handleAddProject}
        />
      )}

      {showEditProjectModal && selectedProject && (
        <EditProjectModal
          project={selectedProject}
          onClose={() => {
            setShowEditProjectModal(false);
            setSelectedProject(null);
          }}
          onSave={handleEditProjectSave}
        />
      )}

      {showAddMemberModal && selectedProject && (
        <AddMemberModal
          project={selectedProject}
          onClose={() => {
            setShowAddMemberModal(false);
            setSelectedProject(null);
          }}
          onSave={handleAddMemberToProject}
        />
      )}
    </div>
  );
};

export default Projects;