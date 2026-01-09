// src/context/AppContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const useAppContext = () => useContext(AppContext);

export const AppProvider = ({ children }) => {
  // Load initial data from localStorage or use defaults
  const loadInitialData = (key, defaultValue) => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : defaultValue;
    } catch {
      return defaultValue;
    }
  };

  // Unified Members Structure
  const initialMembers = loadInitialData('members', [
    {
      id: 1,
      name: 'Sarah Johnson',
      initials: 'SJ',
      email: 'sarah@example.com',
      role: 'Content Writer',
      avatarColor: 'bg-purple-500',
      teamIds: [1], // Belongs to Marketing Team
      status: 'online'
    },
    {
      id: 2,
      name: 'Mike Chen',
      initials: 'MC',
      email: 'mike@example.com',
      role: 'Content Strategist',
      avatarColor: 'bg-blue-500',
      teamIds: [1, 2], // Belongs to Marketing and Design Teams
      status: 'online'
    },
    {
      id: 3,
      name: 'Emma Wilson',
      initials: 'EW',
      email: 'emma@example.com',
      role: 'SEO Specialist',
      avatarColor: 'bg-green-500',
      teamIds: [1], // Marketing Team
      status: 'offline'
    },
    {
      id: 4,
      name: 'Lisa Taylor',
      initials: 'LT',
      email: 'lisa@example.com',
      role: 'UI Designer',
      avatarColor: 'bg-pink-500',
      teamIds: [2], // Design Team
      status: 'online'
    },
    {
      id: 5,
      name: 'Alex Rodriguez',
      initials: 'AR',
      email: 'alex@example.com',
      role: 'Frontend Developer',
      avatarColor: 'bg-indigo-500',
      teamIds: [3], // Development Team
      status: 'online'
    },
    {
      id: 6,
      name: 'David Brown',
      initials: 'DB',
      email: 'david@example.com',
      role: 'Backend Developer',
      avatarColor: 'bg-red-500',
      teamIds: [3], // Development Team
      status: 'away'
    },
    {
      id: 7,
      name: 'John Smith',
      initials: 'JS',
      email: 'john@example.com',
      role: 'DevOps Engineer',
      avatarColor: 'bg-yellow-500',
      teamIds: [3], // Development Team
      status: 'offline'
    }
  ]);

  // Unified Teams Structure
  const initialTeams = loadInitialData('teams', [
    {
      id: 1,
      name: 'Marketing Team',
      description: 'Handles all marketing campaigns and content creation',
      color: 'bg-purple-500',
      memberIds: [1, 2, 3], // Sarah, Mike, Emma
      projectIds: [1],
      isFavorite: true,
      teamLead: 'Sarah Johnson',
      createdAt: '2024-01-15',
      pendingTasks: 12
    },
    {
      id: 2,
      name: 'Design Team',
      description: 'UI/UX design and creative assets',
      color: 'bg-pink-500',
      memberIds: [2, 4], // Mike, Lisa
      projectIds: [2],
      isFavorite: true,
      teamLead: 'Mike Chen',
      createdAt: '2024-01-20',
      pendingTasks: 8
    },
    {
      id: 3,
      name: 'Development Team',
      description: 'Software development and engineering',
      color: 'bg-blue-500',
      memberIds: [5, 6, 7], // Alex, David, John
      projectIds: [],
      isFavorite: false,
      teamLead: 'Alex Rodriguez',
      createdAt: '2024-01-25',
      pendingTasks: 15
    }
  ]);

  // Projects with unified references
  const initialProjects = loadInitialData('projects', [
    {
      id: 1,
      name: 'Blog Post Writing',
      description: 'Content creation for company blog',
      progress: 75,
      deadline: '2024-02-15',
      client: 'TechCorp Inc.',
      clientLogo: 'TC',
      teamId: 1, // Marketing Team
      memberIds: [1, 2, 3], // Sarah, Mike, Emma
      status: 'active',
      priority: 'high',
      budget: '$15,000',
      tasks: [
        { id: 1, title: 'Research topics', assignedTo: [1], status: 'completed' },
        { id: 2, title: 'Write Q2 articles', assignedTo: [1], status: 'in-progress' },
        { id: 3, title: 'Edit final drafts', assignedTo: [2], status: 'pending' },
        { id: 4, title: 'SEO optimization', assignedTo: [3], status: 'in-progress' }
      ],
      messages: [
        { id: 1, sender: 1, text: 'Just finished the research for Q2 topics', time: '10:30 AM', isMe: false },
        { id: 2, sender: 'You', text: 'Great! Please share the findings with the team', time: '10:35 AM', isMe: true },
        { id: 3, sender: 2, text: 'I\'ll start editing next week', time: '11:00 AM', isMe: false },
      ]
    },
    {
      id: 2,
      name: 'New Website',
      description: 'Redesign and development of main website',
      progress: 45,
      deadline: '2024-03-30',
      client: 'StartUpXYZ',
      clientLogo: 'SX',
      teamId: 2, // Design Team
      memberIds: [2, 4], // Mike, Lisa
      status: 'active',
      priority: 'high',
      budget: '$45,000',
      tasks: [
        { id: 1, title: 'Design mockups', assignedTo: [4], status: 'completed' },
        { id: 2, title: 'Frontend development', assignedTo: [5], status: 'in-progress' },
        { id: 3, title: 'Backend API', assignedTo: [6], status: 'in-progress' },
        { id: 4, title: 'Database setup', assignedTo: [7], status: 'pending' }
      ],
      messages: [
        { id: 1, sender: 5, text: 'Frontend components are ready for review', time: '9:15 AM', isMe: false },
        { id: 2, sender: 'You', text: 'Perfect! Please create a PR', time: '9:30 AM', isMe: true },
      ]
    }
  ]);

  // Tasks with member ID references
  const initialTasks = loadInitialData('tasks', [
    { 
      id: 1, 
      title: 'Analyze last week results', 
      project: 'Marketing', 
      timeEstimate: '0:30m', 
      status: 'completed', 
      priority: 'medium', 
      dueDate: 'Today',
      assignedTo: [1], // Sarah Johnson
      projectId: 1
    },
    { 
      id: 2, 
      title: 'Discuss website languages', 
      project: 'Website Translation', 
      timeEstimate: '45m', 
      status: 'upcoming', 
      priority: 'high', 
      dueDate: 'Today',
      assignedTo: [2, 5], // Mike Chen, Alex Rodriguez
      projectId: 2
    },
    { 
      id: 3, 
      title: 'Customer segmentation analysis', 
      project: 'Marketing', 
      timeEstimate: '3:00m', 
      status: 'in-progress', 
      priority: 'high', 
      dueDate: 'Tomorrow',
      assignedTo: [1, 3], // Sarah Johnson, Emma Wilson
      projectId: 1
    },
    { 
      id: 4, 
      title: 'Content marketing plan', 
      project: 'Blog Post Writing', 
      timeEstimate: '1:30m', 
      status: 'pending', 
      priority: 'medium', 
      dueDate: 'Feb 15',
      assignedTo: [2], // Mike Chen
      projectId: 1
    },
    { 
      id: 5, 
      title: 'Choose design drafts', 
      project: 'Website Development', 
      timeEstimate: '1:00m', 
      status: 'pending', 
      priority: 'low', 
      dueDate: 'Feb 20',
      assignedTo: [4], // Lisa Taylor
      projectId: 2
    },
  ]);

  // Kanban tasks with member ID references
  const initialKanban = loadInitialData('kanban', {
    todo: [
      { 
        id: 1, 
        title: 'Review design mockups', 
        description: 'Review new website design concepts', 
        priority: 'high', 
        assignedTo: [4], // Lisa Taylor
        column: 'todo' 
      },
      { 
        id: 2, 
        title: 'Write blog post', 
        description: 'Write about marketing trends 2024', 
        priority: 'medium', 
        assignedTo: [1], // Sarah Johnson
        column: 'todo' 
      },
      { 
        id: 3, 
        title: 'Update documentation', 
        description: 'Update API documentation', 
        priority: 'low', 
        assignedTo: [5], // Alex Rodriguez
        column: 'todo' 
      },
    ],
    'in-progress': [
      { 
        id: 4, 
        title: 'Customer segmentation', 
        description: 'Analyze customer data for segmentation', 
        priority: 'high', 
        assignedTo: [1, 3], // Sarah & Emma
        column: 'in-progress' 
      },
      { 
        id: 5, 
        title: 'Fix login bug', 
        description: 'Fix authentication issue on mobile', 
        priority: 'high', 
        assignedTo: [6], // David Brown
        column: 'in-progress' 
      },
    ],
    review: [
      { 
        id: 6, 
        title: 'Test new features', 
        description: 'QA testing for latest release', 
        priority: 'medium', 
        assignedTo: [7], // John Smith
        column: 'review' 
      },
      { 
        id: 7, 
        title: 'Code review', 
        description: 'Review PR #342', 
        priority: 'medium', 
        assignedTo: [5], // Alex Rodriguez
        column: 'review' 
      },
    ],
    done: [
      { 
        id: 8, 
        title: 'Analyze last week results', 
        description: 'Marketing performance analysis', 
        priority: 'medium', 
        assignedTo: [1], // Sarah Johnson
        column: 'done' 
      },
      { 
        id: 9, 
        title: 'Update homepage', 
        description: 'Add new testimonials section', 
        priority: 'low', 
        assignedTo: [5], // Alex Rodriguez
        column: 'done' 
      },
    ]
  });

  // State
  const [projects, setProjects] = useState(initialProjects);
  const [teams, setTeams] = useState(initialTeams);
  const [members, setMembers] = useState(initialMembers);
  const [tasks, setTasks] = useState(initialTasks);
  const [kanban, setKanban] = useState(initialKanban);

  // Save to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem('projects', JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem('teams', JSON.stringify(teams));
  }, [teams]);

  useEffect(() => {
    localStorage.setItem('members', JSON.stringify(members));
  }, [members]);

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('kanban', JSON.stringify(kanban));
  }, [kanban]);

  // Helper: Get member by ID
  const getMemberById = (id) => {
    return members.find(member => member.id === id);
  };

  // Helper: Get team by ID
  const getTeamById = (id) => {
    return teams.find(team => team.id === id);
  };

  // Helper: Get members by IDs
  const getMembersByIds = (ids) => {
    if (!Array.isArray(ids)) return [];
    return ids.map(id => getMemberById(id)).filter(Boolean);
  };

  // Helper: Get team members
  const getTeamMembers = (teamId) => {
    const team = getTeamById(teamId);
    if (!team) return [];
    return getMembersByIds(team.memberIds);
  };

  // Helper: Get member initials
  const getMemberInitials = (memberId) => {
    const member = getMemberById(memberId);
    return member ? member.initials : '??';
  };

  // Projects Functions
  const addProject = (projectData) => {
    const newProject = {
      id: Date.now(),
      ...projectData,
      progress: 0,
      memberIds: projectData.memberIds || [],
      tasks: [],
      messages: [],
      clientLogo: projectData.client.substring(0, 2).toUpperCase(),
      status: projectData.status || 'planning',
      priority: projectData.priority || 'medium'
    };
    
    setProjects(prev => [...prev, newProject]);
    
    // Update team's project list
    if (projectData.teamId) {
      updateTeam(projectData.teamId, {
        projectIds: [...getTeamById(projectData.teamId).projectIds, newProject.id]
      });
    }
    
    return newProject;
  };

  const updateProject = (projectId, updates) => {
    setProjects(prev => prev.map(project => 
      project.id === projectId ? { ...project, ...updates } : project
    ));
  };

  const deleteProject = (projectId) => {
    setProjects(prev => prev.filter(project => project.id !== projectId));
  };

  const addProjectMember = (projectId, memberId) => {
    const project = projects.find(p => p.id === projectId);
    if (!project) return null;
    
    setProjects(prev => prev.map(proj => 
      proj.id === projectId 
        ? { 
            ...proj, 
            memberIds: [...proj.memberIds, memberId],
            messages: [
              ...proj.messages,
              {
                id: Date.now(),
                sender: memberId,
                text: 'has joined the project',
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                isMe: false
              }
            ]
          }
        : proj
    ));
    
    return getMemberById(memberId);
  };

  // Teams Functions
  const addTeam = (teamData) => {
    const newTeam = {
      id: Date.now(),
      ...teamData,
      memberIds: teamData.memberIds || [],
      projectIds: [],
      isFavorite: false,
      createdAt: new Date().toISOString().split('T')[0],
      pendingTasks: 0
    };
    
    setTeams(prev => [...prev, newTeam]);
    return newTeam;
  };

  const updateTeam = (teamId, updates) => {
    setTeams(prev => prev.map(team => 
      team.id === teamId ? { ...team, ...updates } : team
    ));
  };

  const addTeamMember = (teamId, memberId) => {
    const team = getTeamById(teamId);
    if (!team) return null;
    
    setTeams(prev => prev.map(t => 
      t.id === teamId 
        ? { 
            ...t, 
            memberIds: [...t.memberIds, memberId],
            members: t.members + 1
          }
        : t
    ));
    
    // Update member's team list
    setMembers(prev => prev.map(member => 
      member.id === memberId 
        ? { ...member, teamIds: [...member.teamIds, teamId] }
        : member
    ));
    
    return getMemberById(memberId);
  };

  // Members Functions
  const addMember = (memberData) => {
    const newMember = {
      id: Date.now(),
      ...memberData,
      initials: memberData.name.split(' ').map(n => n[0]).join(''),
      avatarColor: getRandomColor(),
      teamIds: [],
      status: 'online'
    };
    
    setMembers(prev => [...prev, newMember]);
    return newMember;
  };

  // Tasks Functions
  const addTask = (taskData) => {
    const newTask = {
      id: Date.now(),
      ...taskData,
      assignedTo: Array.isArray(taskData.assignedTo) ? taskData.assignedTo : [],
      status: taskData.status || 'pending',
      priority: taskData.priority || 'medium',
      timeEstimate: taskData.timeEstimate || taskData.time || '1:00m'
    };
    
    setTasks(prev => [...prev, newTask]);
    
    // Also add to kanban if it's a kanban task
    if (taskData.kanbanColumn) {
      addKanbanTask({
        ...taskData,
        column: taskData.kanbanColumn
      });
    }
    
    return newTask;
  };

  const updateTask = (taskId, updates) => {
    setTasks(prev => prev.map(task => 
      task.id === taskId ? { ...task, ...updates } : task
    ));
  };

  const deleteTask = (taskId) => {
    setTasks(prev => prev.filter(task => task.id !== taskId));
  };

  // Kanban Functions
  const addKanbanTask = (taskData) => {
    const newTask = {
      id: Date.now(),
      ...taskData,
      column: taskData.column || 'todo',
      assignedTo: Array.isArray(taskData.assignedTo) ? taskData.assignedTo : []
    };
    
    setKanban(prev => ({
      ...prev,
      [newTask.column]: [...(prev[newTask.column] || []), newTask]
    }));
    
    return newTask;
  };

  const moveKanbanTask = (taskId, fromColumn, toColumn) => {
    setKanban(prev => {
      const task = prev[fromColumn].find(t => t.id === taskId);
      if (!task) return prev;
      
      return {
        ...prev,
        [fromColumn]: prev[fromColumn].filter(t => t.id !== taskId),
        [toColumn]: [...prev[toColumn], { ...task, column: toColumn }]
      };
    });
  };

  const updateKanbanTask = (taskId, column, updates) => {
    setKanban(prev => ({
      ...prev,
      [column]: prev[column].map(task => 
        task.id === taskId ? { ...task, ...updates } : task
      )
    }));
  };

  const deleteKanbanTask = (taskId, column) => {
    setKanban(prev => ({
      ...prev,
      [column]: prev[column].filter(task => task.id !== taskId)
    }));
  };

  // Helper Functions
  const getRandomColor = () => {
    const colors = [
      'bg-blue-500',
      'bg-purple-500',
      'bg-green-500',
      'bg-yellow-500',
      'bg-red-500',
      'bg-pink-500',
      'bg-indigo-500',
      'bg-teal-500'
    ];
    return colors[Math.floor(Math.random() * colors.length)];
  };

  // Get all available members (for suggestions)
  const getAllMembers = () => {
    return members;
  };

  // Get all available teams (for suggestions)
  const getAllTeams = () => {
    return teams;
  };

  // Get members not in a specific team
  const getAvailableMembersForTeam = (teamId) => {
    const team = getTeamById(teamId);
    if (!team) return members;
    
    return members.filter(member => !team.memberIds.includes(member.id));
  };

  // Context Value
  const value = {
    // State
    projects,
    teams,
    members,
    tasks,
    kanban,
    
    // Helper Functions
    getMemberById,
    getTeamById,
    getMembersByIds,
    getTeamMembers,
    getMemberInitials,
    getAllMembers,
    getAllTeams,
    getAvailableMembersForTeam,
    
    // Project Functions
    addProject,
    updateProject,
    deleteProject,
    addProjectMember,
    
    // Team Functions
    addTeam,
    updateTeam,
    addTeamMember,
    
    // Member Functions
    addMember,
    
    // Task Functions
    addTask,
    updateTask,
    deleteTask,
    
    // Kanban Functions
    addKanbanTask,
    moveKanbanTask,
    updateKanbanTask,
    deleteKanbanTask,
    
    // Helper Functions
    getRandomColor,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};