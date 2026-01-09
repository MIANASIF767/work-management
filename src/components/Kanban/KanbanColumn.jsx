// src/components/Kanban/KanbanColumn.jsx
import React from 'react';
import { FaPlus, FaTrash, FaEdit } from 'react-icons/fa';
import KanbanCard from './KanbanCard';

const KanbanColumn = ({ column, tasks, onDragStart, onDeleteTask, onAddTask }) => {
  return (
    <div className={`w-80 border-2 rounded-xl ${column.color} p-4 flex flex-col`}>
      {/* Column Header */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center">
          <h3 className="font-semibold text-lg">{column.title}</h3>
          <span className="ml-2 bg-white px-2 py-1 rounded-full text-sm font-medium">
            {tasks.length}
          </span>
        </div>
        <button 
          onClick={onAddTask}
          className="p-2 hover:bg-white rounded-lg transition-colors"
        >
          <FaPlus />
        </button>
      </div>

      {/* Tasks */}
      <div className="flex-1 space-y-3 overflow-y-auto min-h-[400px]">
        {tasks.map((task) => (
          <div
            key={task.id}
            draggable
            onDragStart={(e) => onDragStart(e, task.id, column.id)}
          >
            <KanbanCard
              task={task}
              onDelete={() => onDeleteTask(task.id, column.id)}
            />
          </div>
        ))}
        
        {tasks.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <div className="text-4xl mb-2">📋</div>
            <p>No tasks here</p>
          </div>
        )}
      </div>

      {/* Add Task Button */}
      <button 
        onClick={onAddTask}
        className="mt-4 p-3 text-gray-500 hover:text-gray-700 hover:bg-white rounded-lg border-2 border-dashed border-gray-300 text-center transition-colors"
      >
        <FaPlus className="inline mr-2" />
        Add Task
      </button>
    </div>
  );
};

export default KanbanColumn;