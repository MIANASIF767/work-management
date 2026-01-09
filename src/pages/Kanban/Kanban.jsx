// src/pages/Kanban/Kanban.jsx
import React, { useState } from 'react';
import { FaPlus, FaFilter, FaUsers, FaProjectDiagram, FaTasks, FaChartLine } from 'react-icons/fa';
import { useAppContext } from '../../context/AppContext';
import Card from '../../components/UI/Card';
import Button from '../../components/UI/Button';
import KanbanColumn from '../../components/Kanban/KanbanColumn';
import AddTaskModal from '../../components/Tasks/AddTaskModal';

const Kanban = () => {
  const { kanban, addKanbanTask, moveKanbanTask, deleteKanbanTask, projects } = useAppContext();
  const [showAddTaskModal, setShowAddTaskModal] = useState(false);
  const [draggedTask, setDraggedTask] = useState(null);
  const [activeProject, setActiveProject] = useState('all');

  const projectsList = ['all', ...projects.map(p => p.name)];

  const columns = [
    { id: 'todo', title: 'To Do', color: 'border-blue-300 bg-blue-50' },
    { id: 'in-progress', title: 'In Progress', color: 'border-yellow-300 bg-yellow-50' },
    { id: 'review', title: 'Review', color: 'border-purple-300 bg-purple-50' },
    { id: 'done', title: 'Done', color: 'border-green-300 bg-green-50' },
  ];

  const handleDragStart = (e, taskId, columnId) => {
    setDraggedTask({ taskId, columnId });
    e.dataTransfer.setData('text/plain', taskId);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e, columnId) => {
    e.preventDefault();
    if (draggedTask) {
      moveKanbanTask(draggedTask.taskId, draggedTask.columnId, columnId);
      setDraggedTask(null);
    }
  };

  const handleAddTask = (taskData) => {
    addKanbanTask({
      ...taskData,
      column: 'todo'
    });
    setShowAddTaskModal(false);
  };

  const handleDeleteTask = (taskId, columnId) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      deleteKanbanTask(taskId, columnId);
    }
  };

  // Filter tasks by project
  const filteredKanban = activeProject === 'all' 
    ? kanban 
    : Object.keys(kanban).reduce((acc, column) => {
        acc[column] = kanban[column].filter(task => 
          task.project === activeProject
        );
        return acc;
      }, {});

  // Calculate stats
  const stats = [
    { 
      label: 'Total Tasks', 
      value: Object.values(filteredKanban).reduce((acc, tasks) => acc + tasks.length, 0), 
      color: 'text-blue-600' 
    },
    { 
      label: 'In Progress', 
      value: filteredKanban['in-progress']?.length || 0, 
      color: 'text-yellow-600' 
    },
    { 
      label: 'In Review', 
      value: filteredKanban['review']?.length || 0, 
      color: 'text-purple-600' 
    },
    { 
      label: 'Completed', 
      value: filteredKanban['done']?.length || 0, 
      color: 'text-green-600' 
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Kanban Board</h1>
          <p className="text-gray-600">Drag and drop to manage your workflow</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" icon={<FaFilter />}>
            Filter
          </Button>
          <Button 
            variant="primary" 
            icon={<FaPlus />}
            onClick={() => setShowAddTaskModal(true)}
          >
            Add Task
          </Button>
        </div>
      </div>

      {/* Project Filter */}
      <Card>
        <div className="flex flex-wrap gap-2">
          {projectsList.map((project) => (
            <button
              key={project}
              onClick={() => setActiveProject(project)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                activeProject === project
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {project === 'all' ? 'All Projects' : project}
            </button>
          ))}
        </div>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="text-center">
            <div className={`text-3xl font-bold ${stat.color}`}>{stat.value}</div>
            <div className="text-gray-600 mt-1">{stat.label}</div>
          </Card>
        ))}
      </div>

      {/* Kanban Board */}
      <div className="overflow-x-auto pb-4">
        <div className="flex space-x-6 min-w-max">
          {columns.map((column) => (
            <div
              key={column.id}
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, column.id)}
              className="flex-shrink-0"
            >
              <KanbanColumn
                column={column}
                tasks={filteredKanban[column.id] || []}
                onDragStart={handleDragStart}
                onDeleteTask={handleDeleteTask}
                onAddTask={() => setShowAddTaskModal(true)}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Instructions */}
      <Card>
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-lg">How to use Kanban Board</h3>
            <p className="text-gray-600">Drag tasks between columns to update their status</p>
          </div>
          <div className="flex items-center space-x-4 text-sm text-gray-500">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
              <span>To Do</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-yellow-500 rounded-full mr-2"></div>
              <span>In Progress</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-purple-500 rounded-full mr-2"></div>
              <span>Review</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
              <span>Done</span>
            </div>
          </div>
        </div>
      </Card>

      {/* Add Task Modal */}
      {showAddTaskModal && (
        <AddTaskModal
          onClose={() => setShowAddTaskModal(false)}
          onSave={handleAddTask}
          projects={projects}
          isKanban={true}
        />
      )}
    </div>
  );
};

export default Kanban;