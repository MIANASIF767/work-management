// src/components/Projects/ProjectDetailsModal.jsx
import React, { useState, useEffect, useRef } from 'react';
import { 
  FaTimes, FaUsers, FaCalendar, FaFlag, FaDollarSign, 
  FaBuilding, FaTasks, FaUser, FaCheckCircle, 
  FaPlayCircle, FaClock, FaPlus, FaPaperclip,
  FaPaperPlane, FaSmile, FaEnvelope, FaComment, FaChevronDown
} from 'react-icons/fa';
import Card from '../UI/Card';
import Button from '../UI/Button';

const ProjectDetailsModal = ({ 
  project, 
  onClose, 
  onAddMember,
  messages = [],
  onSendMessage,
  messageInput = '',
  setMessageInput,
  selectedMember,
  onStartChat 
}) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [showChat, setShowChat] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const messagesEndRef = useRef(null);

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'tasks', label: 'Tasks' },
    { id: 'members', label: 'Team Members' },
    { id: 'chat', label: 'Chat', icon: <FaComment /> },
    { id: 'files', label: 'Files' },
    { id: 'timeline', label: 'Timeline' },
  ];

  // Scroll to bottom when messages change
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'completed': return <FaCheckCircle className="text-green-500" />;
      case 'in-progress': return <FaPlayCircle className="text-yellow-500" />;
      default: return <FaClock className="text-blue-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'in-progress': return 'bg-yellow-100 text-yellow-800';
      case 'pending': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColorClass = (status) => {
    switch(status) {
      case 'online': return 'bg-green-500';
      case 'offline': return 'bg-gray-400';
      case 'away': return 'bg-yellow-500';
      default: return 'bg-gray-400';
    }
  };

  const handleSendChatMessage = (e) => {
    e.preventDefault();
    if (chatInput.trim()) {
      // Use the parent's send message function
      if (setMessageInput && onSendMessage) {
        setMessageInput(chatInput);
        onSendMessage(e);
        setChatInput('');
      }
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="bg-white rounded-xl w-full max-w-6xl max-h-[90vh] overflow-hidden animate-fade-in">
        {/* Modal Header */}
        <div className="flex justify-between items-center p-6 border-b bg-gradient-to-r from-blue-50 to-purple-50">
          <div className="flex items-center">
            <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 font-bold text-xl mr-4">
              {project.name.charAt(0)}
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-800">{project.name}</h2>
              <div className="flex items-center space-x-4 mt-2">
                <div className="flex items-center text-gray-600">
                  <FaBuilding className="mr-2" />
                  <span className="font-medium">{project.client}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <FaUsers className="mr-2" />
                  <span>{project.team} Team</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <FaFlag className="mr-2" />
                  <span className="capitalize">{project.priority} Priority</span>
                </div>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button 
              variant="outline" 
              size="small"
              icon={<FaComment />}
              onClick={() => {
                setActiveTab('chat');
                setShowChat(true);
              }}
            >
              Chat ({messages.length})
            </Button>
            <button 
              onClick={onClose}
              className="p-3 hover:bg-white rounded-xl transition-colors"
            >
              <FaTimes className="text-xl text-gray-600" />
            </button>
          </div>
        </div>

        <div className="p-6 max-h-[calc(90vh-120px)] overflow-y-auto">
          {/* Progress and Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            {/* ... (Stats cards remain the same) */}
          </div>

          {/* Tabs */}
          <div className="mb-6">
            <div className="flex space-x-2 overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    if (tab.id === 'chat') setShowChat(true);
                  }}
                  className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors flex items-center ${
                    activeTab === tab.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {tab.icon && <span className="mr-2">{tab.icon}</span>}
                  {tab.label}
                  {tab.id === 'chat' && messages.length > 0 && (
                    <span className="ml-2 bg-white/20 px-2 py-0.5 rounded-full text-xs">
                      {messages.length}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          <div className="space-y-6">
            {activeTab === 'overview' && (
              <>
                <Card title="Project Description">
                  <p className="text-gray-700">{project.description}</p>
                </Card>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Team Members */}
                  <Card 
                    title="Team Members"
                    action={
                      <Button 
                        variant="outline" 
                        size="small" 
                        icon={<FaPlus />}
                        onClick={onAddMember}
                      >
                        Add Member
                      </Button>
                    }
                  >
                    <div className="space-y-4">
                      {project.members.map((member) => (
                        <div key={member.id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
                          <div className="flex items-center">
                            <div className="relative">
                              <div className={`w-10 h-10 ${member.avatarColor} rounded-full flex items-center justify-center text-white font-semibold mr-3`}>
                                {member.name.charAt(0)}
                              </div>
                              <div className={`absolute bottom-0 right-2 w-3 h-3 ${getStatusColorClass(member.status)} rounded-full border-2 border-white`}></div>
                            </div>
                            <div>
                              <h4 className="font-medium">{member.name}</h4>
                              <p className="text-sm text-gray-500">{member.role}</p>
                              <div className="flex items-center mt-1">
                                <FaEnvelope className="text-xs text-gray-400 mr-1" />
                                <span className="text-xs text-gray-500">{member.email}</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <div className="text-right">
                              <div className="font-bold text-blue-600">{member.tasks}</div>
                              <div className="text-xs text-gray-500">Tasks</div>
                            </div>
                            <Button 
                              size="small"
                              icon={<FaComment />}
                              onClick={() => onStartChat && onStartChat(member)}
                            >
                              Chat
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </Card>

                  {/* Recent Tasks */}
                  <Card title="Recent Tasks">
                    <div className="space-y-3">
                      {project.tasks.slice(0, 4).map((task) => (
                        <div key={task.id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
                          <div className="flex items-center">
                            <div className="p-2 bg-gray-100 rounded-lg mr-3">
                              {getStatusIcon(task.status)}
                            </div>
                            <div>
                              <h4 className="font-medium">{task.title}</h4>
                              <p className="text-sm text-gray-500">Assigned to {task.assignedTo}</p>
                            </div>
                          </div>
                          <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(task.status)}`}>
                            {task.status}
                          </span>
                        </div>
                      ))}
                      <Button variant="outline" size="small" icon={<FaPlus />} className="w-full">
                        Add New Task
                      </Button>
                    </div>
                  </Card>
                </div>
              </>
            )}

            {activeTab === 'tasks' && (
              <Card title="Project Tasks">
                {/* ... (Tasks content remains the same) */}
              </Card>
            )}

            {activeTab === 'members' && (
              <Card 
                title="Team Members"
                action={
                  <Button 
                    variant="primary" 
                    size="small" 
                    icon={<FaPlus />}
                    onClick={onAddMember}
                  >
                    Add Member
                  </Button>
                }
              >
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {project.members.map((member) => (
                    <div key={member.id} className="border rounded-xl p-4 hover:shadow-md transition-shadow">
                      <div className="flex flex-col items-center text-center">
                        <div className="relative mb-3">
                          <div className={`w-16 h-16 ${member.avatarColor} rounded-full flex items-center justify-center text-white font-bold text-xl`}>
                            {member.name.charAt(0)}
                          </div>
                          <div className={`absolute bottom-0 right-0 w-4 h-4 ${getStatusColorClass(member.status)} rounded-full border-2 border-white`}></div>
                        </div>
                        <h4 className="font-semibold text-lg">{member.name}</h4>
                        <p className="text-gray-600 mb-2">{member.role}</p>
                        
                        <div className="w-full space-y-3 mt-3">
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-500">Assigned Tasks:</span>
                            <span className="font-bold text-blue-600">{member.tasks}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-500">Email:</span>
                            <span className="text-blue-600 truncate">{member.email}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-500">Status:</span>
                            <span className={`px-2 py-1 rounded text-xs font-medium ${
                              member.status === 'online' ? 'bg-green-100 text-green-800' :
                              member.status === 'offline' ? 'bg-gray-100 text-gray-800' :
                              'bg-yellow-100 text-yellow-800'
                            }`}>
                              {member.status}
                            </span>
                          </div>
                        </div>

                        <div className="flex space-x-2 mt-4">
                          <Button 
                            variant="outline" 
                            size="small" 
                            className="flex-1"
                            onClick={() => onStartChat && onStartChat(member)}
                            icon={<FaComment />}
                          >
                            Message
                          </Button>
                          <Button size="small" className="flex-1">
                            Tasks
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {/* Add Member Card */}
                  <div className="border-2 border-dashed border-gray-300 rounded-xl p-4 flex flex-col items-center justify-center hover:border-blue-400 transition-colors cursor-pointer"
                       onClick={onAddMember}>
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mb-3">
                      <FaPlus className="text-2xl" />
                    </div>
                    <h4 className="font-semibold text-lg">Add Member</h4>
                    <p className="text-gray-600 text-sm text-center mb-4">Add new team member to this project</p>
                    <Button variant="primary" size="small" icon={<FaPlus />}>
                      Add Member
                    </Button>
                  </div>
                </div>
              </Card>
            )}

            {activeTab === 'chat' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Chat Members Sidebar */}
                <Card className="lg:col-span-1">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <h3 className="font-semibold">Team Members</h3>
                      <span className="text-sm text-gray-500">{project.members.length} online</span>
                    </div>
                    
                    <div className="space-y-2">
                      {project.members.map((member) => (
                        <button
                          key={member.id}
                          onClick={() => onStartChat && onStartChat(member)}
                          className={`w-full flex items-center p-3 rounded-lg transition-colors ${
                            selectedMember?.id === member.id
                              ? 'bg-blue-50 border border-blue-200'
                              : 'hover:bg-gray-50'
                          }`}
                        >
                          <div className="relative">
                            <div className={`w-10 h-10 ${member.avatarColor} rounded-full flex items-center justify-center text-white font-semibold mr-3`}>
                              {member.name.charAt(0)}
                            </div>
                            <div className={`absolute bottom-0 right-2 w-3 h-3 ${getStatusColorClass(member.status)} rounded-full border-2 border-white`}></div>
                          </div>
                          <div className="flex-1 text-left">
                            <h4 className="font-medium">{member.name}</h4>
                            <p className="text-sm text-gray-500">{member.role}</p>
                          </div>
                          {selectedMember?.id === member.id && (
                            <FaChevronDown className="text-blue-500" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                </Card>

                {/* Chat Window */}
                <Card className="lg:col-span-2 flex flex-col h-[500px]">
                  {/* Chat Header */}
                  <div className="border-b pb-4 mb-4">
                    <div className="flex items-center">
                      <div className={`w-10 h-10 ${selectedMember?.avatarColor || 'bg-blue-500'} rounded-full flex items-center justify-center text-white font-semibold mr-3`}>
                        {(selectedMember?.name || 'Team').charAt(0)}
                      </div>
                      <div>
                        <h3 className="font-semibold">{selectedMember ? selectedMember.name : 'Project Team Chat'}</h3>
                        <p className="text-sm text-gray-500">
                          {selectedMember ? selectedMember.role : `${project.members.length} members`}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Messages */}
                  <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-2">
                    {messages.length > 0 ? (
                      messages.map((msg) => (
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
                              <div className="font-medium text-sm text-blue-600">{msg.sender}</div>
                            )}
                            <div>{msg.text}</div>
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
                      </div>
                    )}
                    <div ref={messagesEndRef} />
                  </div>

                  {/* Message Input */}
                  <form onSubmit={handleSendChatMessage} className="border-t pt-4">
                    <div className="flex items-center space-x-2">
                      <button type="button" className="p-2 text-gray-500 hover:text-gray-700">
                        <FaPaperclip />
                      </button>
                      <div className="flex-1">
                        <input
                          type="text"
                          placeholder="Type your message..."
                          value={chatInput}
                          onChange={(e) => setChatInput(e.target.value)}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      <button type="button" className="p-2 text-gray-500 hover:text-gray-700">
                        <FaSmile />
                      </button>
                      <Button type="submit" icon={<FaPaperPlane />}>
                        Send
                      </Button>
                    </div>
                  </form>
                </Card>
              </div>
            )}

            {activeTab === 'files' && (
              <Card title="Project Files">
                {/* ... (Files content remains the same) */}
              </Card>
            )}

            {activeTab === 'timeline' && (
              <Card title="Project Timeline">
                {/* ... (Timeline content remains the same) */}
              </Card>
            )}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="flex justify-between items-center p-6 border-t bg-gray-50">
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <div className={`w-3 h-3 rounded-full mr-2 ${
                project.status === 'active' ? 'bg-green-500' :
                project.status === 'completed' ? 'bg-blue-500' :
                'bg-yellow-500'
              }`}></div>
              <span className="font-medium capitalize">{project.status}</span>
            </div>
            <div className="flex items-center">
              <FaFlag className={`mr-2 ${getPriorityColor(project.priority).replace('bg-', 'text-').replace(' text-', '')}`} />
              <span className="font-medium capitalize">{project.priority} Priority</span>
            </div>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
            <Button variant="primary">
              Edit Project
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetailsModal;