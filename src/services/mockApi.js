// src/services/mockApi.js
// This will later be replaced with real Flask API calls

export const mockApi = {
  // User endpoints
  getUsers: () => {
    return Promise.resolve([
      { id: 1, name: 'Sarah Johnson', email: 'sarah@example.com', role: 'Content Writer', status: 'online' },
      { id: 2, name: 'Mike Chen', email: 'mike@example.com', role: 'Content Strategist', status: 'online' },
      { id: 3, name: 'Emma Wilson', email: 'emma@example.com', role: 'SEO Specialist', status: 'offline' },
      { id: 4, name: 'Lisa Taylor', email: 'lisa@example.com', role: 'UI Designer', status: 'online' },
      { id: 5, name: 'Alex Rodriguez', email: 'alex@example.com', role: 'Frontend Developer', status: 'online' }
    ]);
  },

  // Chat endpoints
  getChats: () => {
    return Promise.resolve([
      { id: 'team', name: 'Team Chat', type: 'group', lastMessage: 'Discussing Q2 plan', unread: 3 },
      { id: 'project-1', name: 'Blog Post Writing', type: 'project', lastMessage: 'Content review', unread: 0 },
      { id: 'project-2', name: 'New Website', type: 'project', lastMessage: 'Design ready', unread: 1 }
    ]);
  },

  getMessages: (chatId) => {
    const messages = {
      'team': [
        { id: 1, senderId: 1, text: 'Hey team! Q2 marketing plan', time: '10:00 AM', isMe: false },
        { id: 2, senderId: 'me', text: 'Sounds good!', time: '10:05 AM', isMe: true }
      ],
      'project-1': [
        { id: 1, senderId: 1, text: 'Research complete', time: '10:30 AM', isMe: false }
      ]
    };
    return Promise.resolve(messages[chatId] || []);
  },

  sendMessage: (chatId, message) => {
    console.log('Mock: Sending message to', chatId, ':', message);
    return Promise.resolve({
      id: Date.now(),
      chatId,
      text: message,
      senderId: 'me',
      time: new Date().toLocaleTimeString(),
      isMe: true
    });
  },

  // Task endpoints
  getTasks: () => {
    return Promise.resolve([
      { id: 1, title: 'Analyze results', project: 'Marketing', status: 'completed' },
      { id: 2, title: 'Discuss languages', project: 'Website', status: 'upcoming' }
    ]);
  },

  createTask: (taskData) => {
    console.log('Mock: Creating task:', taskData);
    return Promise.resolve({
      id: Date.now(),
      ...taskData,
      createdAt: new Date().toISOString()
    });
  }
};

export default mockApi;