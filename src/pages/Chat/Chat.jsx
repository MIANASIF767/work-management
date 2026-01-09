// src/pages/Chat/Chat.jsx
import React, { useState, useEffect, useRef } from 'react';
import { FaSearch, FaPaperPlane, FaPaperclip, FaSmile, FaVideo, FaPhone, FaUserFriends, FaTimes, FaImage, FaFile, FaSpinner } from 'react-icons/fa';
import { useAppContext } from '../../context/AppContext';
import Card from '../../components/UI/Card';
import Button from '../../components/UI/Button';
import Input from '../../components/UI/Input';

const Chat = () => {
  const { projects, teams, members, getMemberById } = useAppContext();
  const [activeChat, setActiveChat] = useState('team');
  const [message, setMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [messages, setMessages] = useState({});
  const [showFileUpload, setShowFileUpload] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const messagesEndRef = useRef(null);

  // Sample user chats with unique IDs
  const sampleUsers = [
    { id: 'user-1', name: 'Sarah Johnson', role: 'Content Writer', avatarColor: 'bg-purple-500', status: 'online' },
    { id: 'user-2', name: 'Mike Chen', role: 'Content Strategist', avatarColor: 'bg-blue-500', status: 'online' },
    { id: 'user-3', name: 'Emma Wilson', role: 'SEO Specialist', avatarColor: 'bg-green-500', status: 'offline' },
    { id: 'user-4', name: 'Lisa Taylor', role: 'UI Designer', avatarColor: 'bg-pink-500', status: 'online' },
    { id: 'user-5', name: 'Alex Rodriguez', role: 'Frontend Developer', avatarColor: 'bg-indigo-500', status: 'online' }
  ];

  // All chats with unique IDs
  const chats = [
    { 
      id: 'team', 
      name: 'Team Chat', 
      lastMessage: 'Let\'s discuss the Q2 plan', 
      time: '10:30 AM', 
      unread: 3, 
      type: 'group', 
      members: 12,
      avatarColor: 'bg-green-500'
    },
    { 
      id: 'project-1', 
      name: 'Blog Post Writing', 
      lastMessage: 'Content review tomorrow', 
      time: 'Yesterday', 
      unread: 0, 
      type: 'project',
      avatarColor: 'bg-blue-500'
    },
    { 
      id: 'project-2', 
      name: 'New Website', 
      lastMessage: 'Design mockups ready', 
      time: '2 days ago', 
      unread: 1, 
      type: 'project',
      avatarColor: 'bg-blue-500'
    },
    // Add sample users with guaranteed unique IDs
    ...sampleUsers.map(user => ({
      id: user.id,
      name: user.name,
      lastMessage: 'Hey, how are you?',
      time: 'Recently',
      unread: 0,
      type: 'user',
      role: user.role,
      avatarColor: user.avatarColor,
      status: user.status
    }))
  ];

  // Initial messages with unique IDs
  const initialMessages = {
    'team': [
      { id: 'team-msg-1', sender: 'Sarah Johnson', text: 'Hey team! Let\'s discuss the Q2 marketing plan', time: '10:00 AM', isMe: false, avatarColor: 'bg-purple-500', senderId: 1 },
      { id: 'team-msg-2', sender: 'You', text: 'Sounds good! I\'ve prepared some data analysis', time: '10:05 AM', isMe: true, senderId: 'me' },
      { id: 'team-msg-3', sender: 'Mike Chen', text: 'I\'ll share the content calendar draft', time: '10:10 AM', isMe: false, avatarColor: 'bg-blue-500', senderId: 2 },
      { id: 'team-msg-4', sender: 'You', text: 'Great! Let\'s schedule a meeting for tomorrow', time: '10:15 AM', isMe: true, senderId: 'me' },
      { id: 'team-msg-5', sender: 'Alex Rodriguez', text: 'Can we include the new campaign results?', time: '10:20 AM', isMe: false, avatarColor: 'bg-indigo-500', senderId: 5 },
    ],
    'project-1': [
      { id: 'project1-msg-1', sender: 'Sarah Johnson', text: 'Just finished the research for Q2 topics', time: '10:30 AM', isMe: false, avatarColor: 'bg-purple-500', senderId: 1 },
      { id: 'project1-msg-2', sender: 'You', text: 'Great! Please share the findings with the team', time: '10:35 AM', isMe: true, senderId: 'me' },
      { id: 'project1-msg-3', sender: 'Mike Chen', text: 'I\'ll start editing next week', time: '11:00 AM', isMe: false, avatarColor: 'bg-blue-500', senderId: 2 },
    ],
    'project-2': [
      { id: 'project2-msg-1', sender: 'Alex Rodriguez', text: 'Frontend components are ready for review', time: '9:15 AM', isMe: false, avatarColor: 'bg-indigo-500', senderId: 5 },
      { id: 'project2-msg-2', sender: 'You', text: 'Perfect! Please create a PR', time: '9:30 AM', isMe: true, senderId: 'me' },
    ],
    'user-1': [
      { id: 'user1-msg-1', sender: 'Sarah Johnson', text: 'Hi! Do you have time to review my article?', time: '9:00 AM', isMe: false, avatarColor: 'bg-purple-500', senderId: 1 },
      { id: 'user1-msg-2', sender: 'You', text: 'Sure, send it over and I\'ll take a look', time: '9:05 AM', isMe: true, senderId: 'me' },
    ],
    'user-2': [
      { id: 'user2-msg-1', sender: 'Mike Chen', text: 'The design mockups are ready for feedback', time: '2:00 PM', isMe: false, avatarColor: 'bg-blue-500', senderId: 2 },
      { id: 'user2-msg-2', sender: 'You', text: 'Awesome! I\'ll review them this afternoon', time: '2:05 PM', isMe: true, senderId: 'me' },
    ],
    'user-3': [
      { id: 'user3-msg-1', sender: 'Emma Wilson', text: 'The SEO report is ready', time: '11:00 AM', isMe: false, avatarColor: 'bg-green-500', senderId: 3 },
      { id: 'user3-msg-2', sender: 'You', text: 'Thanks! Please share it with the marketing team', time: '11:05 AM', isMe: true, senderId: 'me' },
    ],
    'user-4': [
      { id: 'user4-msg-1', sender: 'Lisa Taylor', text: 'Need your feedback on the new UI designs', time: '3:00 PM', isMe: false, avatarColor: 'bg-pink-500', senderId: 4 },
      { id: 'user4-msg-2', sender: 'You', text: 'I\'ll check them out and get back to you', time: '3:05 PM', isMe: true, senderId: 'me' },
    ],
    'user-5': [
      { id: 'user5-msg-1', sender: 'Alex Rodriguez', text: 'The login bug is fixed, ready for testing', time: '4:00 PM', isMe: false, avatarColor: 'bg-indigo-500', senderId: 5 },
      { id: 'user5-msg-2', sender: 'You', text: 'Great work! I\'ll test it right away', time: '4:05 PM', isMe: true, senderId: 'me' },
    ]
  };

  // Filter chats based on search
  const filteredChats = chats.filter(chat => 
    chat.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    chat.lastMessage.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Get current chat
  const currentChat = chats.find(chat => chat.id === activeChat);
  const currentMessages = messages[activeChat] || initialMessages[activeChat] || [];

  // Load messages from localStorage on component mount
  useEffect(() => {
    setIsLoading(true);
    
    // Simulate loading delay
    const timer = setTimeout(() => {
      try {
        // Try to load saved messages from localStorage
        const savedMessages = localStorage.getItem('chat-messages');
        if (savedMessages) {
          setMessages(JSON.parse(savedMessages));
        }
      } catch (error) {
        console.error('Failed to load chat messages:', error);
      } finally {
        setIsLoading(false);
      }
    }, 500); // Simulate 500ms loading time

    return () => clearTimeout(timer);
  }, []);

  // Save messages to localStorage whenever they change
  useEffect(() => {
    try {
      localStorage.setItem('chat-messages', JSON.stringify(messages));
    } catch (error) {
      console.error('Failed to save chat messages:', error);
    }
  }, [messages]);

  // Scroll to bottom when messages change
  useEffect(() => {
    scrollToBottom();
  }, [currentMessages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    const newMessage = {
      id: `msg-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      sender: 'You',
      text: message,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isMe: true,
      senderId: 'me'
    };
    
    setMessages(prev => ({
      ...prev,
      [activeChat]: [...(prev[activeChat] || []), newMessage]
    }));
    
    setMessage('');
    
    // Simulate AI reply after 1 second
    setTimeout(() => {
      const replies = [
        "Got it, thanks!",
        "I'll work on that tomorrow.",
        "Can we discuss this in the meeting?",
        "Perfect timing!",
        "I've added it to my tasks.",
        "Let me review and get back to you.",
        "Sounds good, I'll update the team.",
        "On it!"
      ];
      
      const randomReply = replies[Math.floor(Math.random() * replies.length)];
      let sender = 'Colleague';
      let senderId = 1;
      let avatarColor = 'bg-blue-500';
      
      if (currentChat?.type === 'user') {
        sender = currentChat.name;
        senderId = parseInt(currentChat.id.split('-')[1]);
        avatarColor = currentChat.avatarColor;
      } else if (currentChat?.type === 'project') {
        sender = 'Team Member';
      }
      
      const replyMessage = {
        id: `reply-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        sender: sender,
        text: randomReply,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isMe: false,
        avatarColor: avatarColor,
        senderId: senderId
      };
      
      setMessages(prev => ({
        ...prev,
        [activeChat]: [...(prev[activeChat] || []), replyMessage]
      }));
    }, 1000);
  };

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    const filePreviews = files.map(file => ({
      id: `file-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      name: file.name,
      size: (file.size / 1024).toFixed(2) + ' KB',
      type: file.type.split('/')[0],
      url: URL.createObjectURL(file)
    }));
    
    setUploadedFiles(prev => [...prev, ...filePreviews]);
    
    // Add file message
    files.forEach(file => {
      const fileMessage = {
        id: `filemsg-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        sender: 'You',
        text: `📎 ${file.name}`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isMe: true,
        isFile: true,
        fileName: file.name,
        fileSize: (file.size / 1024).toFixed(2) + ' KB',
        senderId: 'me'
      };
      
      setMessages(prev => ({
        ...prev,
        [activeChat]: [...(prev[activeChat] || []), fileMessage]
      }));
    });
    
    setShowFileUpload(false);
  };

  const handleRemoveFile = (fileId) => {
    setUploadedFiles(prev => prev.filter(file => file.id !== fileId));
  };

  const handleClearAllFiles = () => {
    setUploadedFiles([]);
  };

  const getChatIcon = (chat) => {
    if (!chat) return '💬';
    if (chat.type === 'group') return <FaUserFriends />;
    if (chat.type === 'project') return '📋';
    return '👤';
  };

  const getChatColor = (chat) => {
    if (!chat) return 'bg-gray-500';
    if (chat.type === 'group') return chat.avatarColor || 'bg-green-500';
    if (chat.type === 'project') return chat.avatarColor || 'bg-blue-500';
    return chat.avatarColor || 'bg-purple-500';
  };

  const getStatusIndicator = (chat) => {
    if (chat.type !== 'user') return null;
    
    const status = chat.status || 'offline';
    const statusColors = {
      'online': 'bg-green-500',
      'offline': 'bg-gray-400',
      'away': 'bg-yellow-500',
      'busy': 'bg-red-500'
    };
    
    return (
      <div className={`absolute bottom-0 right-0 w-3 h-3 ${statusColors[status]} rounded-full border-2 border-white`}></div>
    );
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-center">
          <FaSpinner className="animate-spin h-12 w-12 text-blue-600 mx-auto mb-4" />
          <p className="text-gray-600">Loading chat...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Chat</h1>
          <p className="text-gray-600">Real-time communication with your team</p>
        </div>
        <div className="flex space-x-2">
          <Button 
            variant="outline" 
            icon={<FaVideo />}
            onClick={() => alert('Video call functionality will be added with backend integration')}
          >
            Video Call
          </Button>
          <Button 
            variant="outline" 
            icon={<FaPhone />}
            onClick={() => alert('Audio call functionality will be added with backend integration')}
          >
            Audio Call
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Chat List */}
        <div className="lg:col-span-1">
          <Card>
            <div className="space-y-4">
              {/* Search */}
              <Input 
                placeholder="Search chats..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                icon={<FaSearch />}
              />
              
              {/* Tabs */}
              <div className="flex space-x-2">
                <button
                  onClick={() => setSearchTerm('')}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    !searchTerm
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  All
                </button>
                <button
                  onClick={() => setSearchTerm('project')}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    searchTerm === 'project'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Projects
                </button>
                <button
                  onClick={() => setSearchTerm('team')}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    searchTerm === 'team'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Teams
                </button>
              </div>
              
              {/* Chat List */}
              <div className="space-y-2 max-h-[calc(100vh-300px)] overflow-y-auto pr-1">
                {filteredChats.map((chat) => (
                  <button
                    key={chat.id}
                    onClick={() => setActiveChat(chat.id)}
                    className={`w-full text-left p-3 rounded-lg transition-all ${
                      activeChat === chat.id
                        ? 'bg-blue-50 border border-blue-200 shadow-sm'
                        : 'hover:bg-gray-50 hover:shadow-sm'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex items-center">
                        <div className="relative">
                          <div className={`w-10 h-10 ${getChatColor(chat)} rounded-full flex items-center justify-center text-white font-semibold mr-3`}>
                            {getChatIcon(chat)}
                          </div>
                          {getStatusIndicator(chat)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center">
                            <h4 className="font-medium truncate">{chat.name}</h4>
                            {chat.unread > 0 && (
                              <span className="ml-2 w-5 h-5 bg-blue-600 text-white text-xs rounded-full flex items-center justify-center">
                                {chat.unread}
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-gray-500 truncate">{chat.lastMessage}</p>
                          {chat.role && (
                            <p className="text-xs text-gray-400 truncate">{chat.role}</p>
                          )}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs text-gray-500 whitespace-nowrap">{chat.time}</div>
                        {chat.members && (
                          <div className="text-xs text-gray-400 mt-1">{chat.members} members</div>
                        )}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </Card>
        </div>

        {/* Chat Window */}
        <div className="lg:col-span-3">
          <Card className="h-[calc(100vh-200px)] flex flex-col">
            {/* Chat Header */}
            <div className="flex justify-between items-center border-b pb-4 mb-4">
              <div className="flex items-center">
                <div className={`w-12 h-12 ${getChatColor(currentChat || {})} rounded-full flex items-center justify-center text-white font-semibold text-xl mr-3`}>
                  {getChatIcon(currentChat || {})}
                </div>
                <div>
                  <h3 className="font-semibold text-lg">{currentChat?.name || 'Select a chat'}</h3>
                  <p className="text-sm text-gray-500">
                    {currentChat?.type === 'group' ? `${currentChat.members} members • Online` :
                     currentChat?.type === 'project' ? 'Project team chat' :
                     currentChat?.role || 'Click on a chat to start conversation'}
                  </p>
                </div>
              </div>
              {currentChat && (
                <div className="flex space-x-2">
                  <Button 
                    variant="outline" 
                    size="small" 
                    icon={<FaVideo />}
                    onClick={() => alert('Video call will be available with backend integration')}
                  />
                  <Button 
                    variant="outline" 
                    size="small" 
                    icon={<FaPhone />}
                    onClick={() => alert('Audio call will be available with backend integration')}
                  />
                </div>
              )}
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-2">
              {currentMessages.length > 0 ? (
                currentMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.isMe ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[70%] rounded-2xl px-4 py-2 ${
                        msg.isMe
                          ? 'bg-blue-600 text-white rounded-br-none'
                          : 'bg-gray-100 text-gray-800 rounded-bl-none'
                      }`}
                    >
                      {!msg.isMe && (
                        <div className="flex items-center mb-1">
                          {msg.avatarColor && (
                            <div className={`w-6 h-6 ${msg.avatarColor} rounded-full flex items-center justify-center text-white text-xs font-semibold mr-2`}>
                              {msg.sender.charAt(0)}
                            </div>
                          )}
                          <div className="font-medium text-sm text-blue-600">{msg.sender}</div>
                        </div>
                      )}
                      <div className="break-words">{msg.text}</div>
                      {msg.isFile && (
                        <div className="mt-2 p-2 bg-white/20 rounded">
                          <div className="flex items-center">
                            <FaFile className="mr-2" />
                            <div>
                              <div className="text-sm font-medium">{msg.fileName}</div>
                              <div className="text-xs opacity-75">{msg.fileSize}</div>
                            </div>
                          </div>
                        </div>
                      )}
                      <div className={`text-xs mt-1 ${msg.isMe ? 'text-blue-200' : 'text-gray-500'}`}>
                        {msg.time}
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-12 text-gray-500">
                  <div className="text-6xl mb-4">💬</div>
                  <p className="text-lg">No messages yet</p>
                  <p className="mt-2">Start a conversation with your team</p>
                  <Button 
                    variant="primary" 
                    className="mt-4"
                    onClick={() => setMessage('Hello! 👋')}
                  >
                    Say Hello
                  </Button>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Uploaded Files Preview */}
            {uploadedFiles.length > 0 && (
              <div className="mb-4 p-3 bg-gray-50 rounded-lg border">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700">Uploaded Files</span>
                  <button 
                    onClick={handleClearAllFiles}
                    className="text-xs text-red-600 hover:text-red-800 font-medium"
                  >
                    Clear All
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {uploadedFiles.map((file) => (
                    <div key={file.id} className="flex items-center p-2 bg-white rounded border hover:shadow-sm transition-shadow">
                      {file.type === 'image' ? (
                        <FaImage className="mr-2 text-blue-500 flex-shrink-0" />
                      ) : (
                        <FaFile className="mr-2 text-gray-500 flex-shrink-0" />
                      )}
                      <div className="text-sm min-w-0">
                        <div className="font-medium truncate max-w-[150px]">{file.name}</div>
                        <div className="text-xs text-gray-500">{file.size}</div>
                      </div>
                      <button 
                        onClick={() => handleRemoveFile(file.id)}
                        className="ml-2 text-gray-400 hover:text-red-600 flex-shrink-0"
                      >
                        <FaTimes />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Message Input */}
            <form onSubmit={handleSendMessage} className="border-t pt-4">
              <div className="flex items-center space-x-2">
                <div className="relative">
                  <button 
                    type="button" 
                    onClick={() => setShowFileUpload(!showFileUpload)}
                    className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <FaPaperclip />
                  </button>
                  {showFileUpload && (
                    <div className="absolute bottom-full left-0 mb-2 p-2 bg-white border rounded-lg shadow-lg z-10">
                      <input
                        type="file"
                        multiple
                        onChange={handleFileUpload}
                        className="hidden"
                        id="file-upload"
                      />
                      <label 
                        htmlFor="file-upload"
                        className="block px-4 py-2 text-sm text-blue-600 hover:bg-blue-50 rounded cursor-pointer whitespace-nowrap"
                      >
                        📁 Upload File
                      </label>
                      <div className="text-xs text-gray-500 mt-1 px-2">Max 10MB per file</div>
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <input
                    type="text"
                    placeholder="Type your message..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSendMessage(e);
                      }
                    }}
                  />
                </div>
                <button 
                  type="button" 
                  className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                  onClick={() => {
                    const emojis = ['😊', '👍', '🎉', '🚀', '💡', '👋'];
                    const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];
                    setMessage(prev => prev + randomEmoji);
                  }}
                >
                  <FaSmile />
                </button>
                <Button 
                  type="submit" 
                  icon={<FaPaperPlane />}
                  disabled={!message.trim()}
                  className={!message.trim() ? 'opacity-50 cursor-not-allowed' : ''}
                >
                  Send
                </Button>
              </div>
              <div className="text-xs text-gray-500 mt-2 px-1">
                Press Enter to send • Shift+Enter for new line
              </div>
            </form>
          </Card>
        </div>
      </div>

      {/* Chat Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="text-center hover:shadow-md transition-shadow">
          <div className="text-3xl font-bold text-blue-600">{chats.length}</div>
          <div className="text-gray-600 mt-1">Total Chats</div>
          <div className="text-xs text-gray-500 mt-2">Ready for backend integration</div>
        </Card>
        <Card className="text-center hover:shadow-md transition-shadow">
          <div className="text-3xl font-bold text-green-600">
            {chats.reduce((acc, chat) => acc + chat.unread, 0)}
          </div>
          <div className="text-gray-600 mt-1">Unread Messages</div>
          <div className="text-xs text-gray-500 mt-2">Will sync with backend</div>
        </Card>
        <Card className="text-center hover:shadow-md transition-shadow">
          <div className="text-3xl font-bold text-purple-600">{sampleUsers.length}</div>
          <div className="text-gray-600 mt-1">Team Members</div>
          <div className="text-xs text-gray-500 mt-2">From user database</div>
        </Card>
      </div>

      {/* Backend Integration Note */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-6">
        <div className="flex items-start">
          <div className="flex-shrink-0">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
              🔧
            </div>
          </div>
          <div className="ml-3">
            <h4 className="font-medium text-blue-800">Backend Integration Ready</h4>
            <p className="text-sm text-blue-600 mt-1">
              This chat interface is fully prepared for Flask backend integration. When you're ready, you can:
            </p>
            <ul className="text-sm text-blue-600 mt-2 list-disc list-inside space-y-1">
              <li>Replace mock data with real API calls</li>
              <li>Add WebSocket for real-time messaging</li>
              <li>Integrate user authentication</li>
              <li>Add video/audio call functionality</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chat;