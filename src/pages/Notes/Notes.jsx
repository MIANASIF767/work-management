// src/pages/Notes/Notes.jsx
import React, { useState } from 'react';
import { FaPlus, FaSearch, FaEdit, FaTrash, FaFolder, FaStickyNote, FaSave, FaTimes, FaTag } from 'react-icons/fa';
import { useAppContext } from '../../context/AppContext';
import Card from '../../components/UI/Card';
import Button from '../../components/UI/Button';
import Input from '../../components/UI/Input';

const Notes = () => {
  const [notes, setNotes] = useState([
    {
      id: 1,
      title: 'Meeting Notes - Q2 Planning',
      content: 'Discussed marketing strategy for next quarter. Need to prepare budget by Friday.',
      folder: 'work',
      date: '2024-02-10',
      tags: ['meeting', 'planning', 'marketing'],
      lastEdited: '2024-02-10 14:30'
    },
    {
      id: 2,
      title: 'Project Ideas',
      content: 'New mobile app concept: Task management with AI assistance. Potential features:',
      folder: 'ideas',
      date: '2024-02-09',
      tags: ['ideas', 'mobile', 'AI'],
      lastEdited: '2024-02-09 11:45'
    },
    {
      id: 3,
      title: 'Learning Resources',
      content: 'React patterns to learn: Compound components, render props, custom hooks.',
      folder: 'personal',
      date: '2024-02-08',
      tags: ['learning', 'react', 'development'],
      lastEdited: '2024-02-08 16:20'
    },
    {
      id: 4,
      title: 'Website Redesign Plan',
      content: 'Key pages to redesign: Homepage, Pricing, About. Need new illustrations.',
      folder: 'projects',
      date: '2024-02-07',
      tags: ['design', 'website', 'redesign'],
      lastEdited: '2024-02-07 09:15'
    },
  ]);

  const [search, setSearch] = useState('');
  const [activeFolder, setActiveFolder] = useState('all');
  const [showAddNoteModal, setShowAddNoteModal] = useState(false);
  const [showEditNoteModal, setShowEditNoteModal] = useState(false);
  const [selectedNote, setSelectedNote] = useState(null);
  const [newNote, setNewNote] = useState({
    title: '',
    content: '',
    folder: 'work',
    tags: []
  });
  const [tagInput, setTagInput] = useState('');

  const folders = [
    { id: 'all', name: 'All Notes', count: notes.length, icon: '📝' },
    { id: 'personal', name: 'Personal', count: notes.filter(n => n.folder === 'personal').length, icon: '👤' },
    { id: 'work', name: 'Work', count: notes.filter(n => n.folder === 'work').length, icon: '💼' },
    { id: 'projects', name: 'Projects', count: notes.filter(n => n.folder === 'projects').length, icon: '📂' },
    { id: 'ideas', name: 'Ideas', count: notes.filter(n => n.folder === 'ideas').length, icon: '💡' },
  ];

  const allTags = [...new Set(notes.flatMap(note => note.tags))];

  const filteredNotes = notes.filter(note => {
    if (activeFolder !== 'all' && note.folder !== activeFolder) return false;
    if (search && !note.title.toLowerCase().includes(search.toLowerCase()) && 
        !note.content.toLowerCase().includes(search.toLowerCase()) &&
        !note.tags.some(tag => tag.toLowerCase().includes(search.toLowerCase()))) return false;
    return true;
  });

  const handleAddNote = () => {
    if (!newNote.title.trim()) {
      alert('Please enter a note title');
      return;
    }

    const note = {
      id: Date.now(),
      ...newNote,
      date: new Date().toISOString().split('T')[0],
      lastEdited: new Date().toLocaleString()
    };

    setNotes(prev => [...prev, note]);
    setShowAddNoteModal(false);
    setNewNote({
      title: '',
      content: '',
      folder: 'work',
      tags: []
    });
  };

  const handleEditNote = (note) => {
    setSelectedNote(note);
    setNewNote({
      title: note.title,
      content: note.content,
      folder: note.folder,
      tags: [...note.tags]
    });
    setShowEditNoteModal(true);
  };

  const handleSaveEdit = () => {
    if (!newNote.title.trim()) {
      alert('Please enter a note title');
      return;
    }

    setNotes(prev => prev.map(note => 
      note.id === selectedNote.id 
        ? { 
            ...note, 
            ...newNote,
            lastEdited: new Date().toLocaleString()
          }
        : note
    ));

    setShowEditNoteModal(false);
    setSelectedNote(null);
    setNewNote({
      title: '',
      content: '',
      folder: 'work',
      tags: []
    });
  };

  const handleDeleteNote = (noteId) => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      setNotes(prev => prev.filter(note => note.id !== noteId));
    }
  };

  const handleAddTag = () => {
    if (tagInput.trim() && !newNote.tags.includes(tagInput.trim())) {
      setNewNote(prev => ({
        ...prev,
        tags: [...prev.tags, tagInput.trim()]
      }));
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setNewNote(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }));
  };

  const getFolderIcon = (folderId) => {
    const folder = folders.find(f => f.id === folderId);
    return folder?.icon || '📝';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Notes</h1>
          <p className="text-gray-600">Capture and organize your thoughts</p>
        </div>
        <Button 
          variant="primary" 
          icon={<FaPlus />}
          onClick={() => setShowAddNoteModal(true)}
        >
          New Note
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar - Folders */}
        <div className="lg:col-span-1">
          <Card>
            <div className="space-y-2">
              {folders.map((folder) => (
                <button
                  key={folder.id}
                  onClick={() => setActiveFolder(folder.id)}
                  className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${
                    activeFolder === folder.id
                      ? 'bg-blue-50 text-blue-600'
                      : 'hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center">
                    <span className="text-lg mr-3">{folder.icon}</span>
                    <span className="font-medium">{folder.name}</span>
                  </div>
                  <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs">
                    {folder.count}
                  </span>
                </button>
              ))}
            </div>

            {/* Tags */}
            <div className="mt-8 pt-6 border-t">
              <h4 className="font-semibold text-gray-700 mb-3">Popular Tags</h4>
              <div className="flex flex-wrap gap-2">
                {allTags.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setSearch(tag)}
                    className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-gray-200 transition-colors"
                  >
                    #{tag}
                  </button>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="mt-8 pt-6 border-t">
              <h4 className="font-semibold text-gray-700 mb-3">Notes Stats</h4>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Total Notes:</span>
                  <span className="font-medium">{notes.length}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Words:</span>
                  <span className="font-medium">
                    {notes.reduce((acc, note) => acc + note.content.split(' ').length, 0)}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Last Edited:</span>
                  <span className="font-medium">
                    {notes.length > 0 ? new Date(Math.max(...notes.map(n => new Date(n.lastEdited))))?.toLocaleDateString() : 'Never'}
                  </span>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          {/* Search */}
          <Card>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex-1">
                <Input
                  placeholder="Search notes..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  icon={<FaSearch />}
                />
              </div>
              <div className="flex space-x-2">
                <Button variant="outline">Sort by Date</Button>
                <Button variant="outline">Filter</Button>
              </div>
            </div>
          </Card>

          {/* Notes Grid */}
          {filteredNotes.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
              {filteredNotes.map((note) => (
                <Card key={note.id} className="hover:shadow-lg transition-shadow h-64 flex flex-col group">
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <span className="text-lg mr-2">{getFolderIcon(note.folder)}</span>
                        <h3 className="font-semibold text-lg inline">{note.title}</h3>
                      </div>
                      <div className="flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button 
                          onClick={() => handleEditNote(note)}
                          className="p-1 text-gray-400 hover:text-blue-600"
                        >
                          <FaEdit />
                        </button>
                        <button 
                          onClick={() => handleDeleteNote(note.id)}
                          className="p-1 text-gray-400 hover:text-red-600"
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm line-clamp-4 mb-4">{note.content}</p>
                  </div>
                  
                  <div className="pt-4 mt-4 border-t">
                    <div className="flex justify-between items-center">
                      <div className="flex flex-wrap gap-1">
                        {note.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                      <div className="text-xs text-gray-500 text-right">
                        <div>{note.date}</div>
                        <div className="text-xs">Last: {note.lastEdited.split(' ')[1]}</div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}

              {/* Add New Note Card */}
              <Card 
                className="border-2 border-dashed border-gray-300 hover:border-blue-400 transition-colors flex items-center justify-center min-h-64 cursor-pointer"
                onClick={() => setShowAddNoteModal(true)}
              >
                <div className="text-center text-gray-600 hover:text-blue-600">
                  <div className="text-4xl mb-3">📝</div>
                  <p className="font-medium">Create New Note</p>
                  <p className="text-sm mt-1">Add a new note</p>
                </div>
              </Card>
            </div>
          ) : (
            <Card className="text-center py-12 mt-6">
              <div className="text-6xl mb-4">📝</div>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">No notes found</h3>
              <p className="text-gray-600 mb-6">Try changing your search or create a new note</p>
              <Button 
                variant="primary" 
                icon={<FaPlus />}
                onClick={() => setShowAddNoteModal(true)}
              >
                Create New Note
              </Button>
            </Card>
          )}
        </div>
      </div>

      {/* Add Note Modal */}
      {showAddNoteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl w-full max-w-2xl animate-fade-in">
            <div className="flex justify-between items-center p-6 border-b">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 mr-3">
                  <FaStickyNote />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">Create New Note</h3>
                  <p className="text-gray-600">Add a new note to your collection</p>
                </div>
              </div>
              <button onClick={() => setShowAddNoteModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <FaTimes />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Note Title *
                </label>
                <Input
                  value={newNote.title}
                  onChange={(e) => setNewNote(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="Note title"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Content
                </label>
                <textarea
                  value={newNote.content}
                  onChange={(e) => setNewNote(prev => ({ ...prev, content: e.target.value }))}
                  placeholder="Write your note here..."
                  className="input-field min-h-48"
                  rows="8"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Folder
                  </label>
                  <select
                    value={newNote.folder}
                    onChange={(e) => setNewNote(prev => ({ ...prev, folder: e.target.value }))}
                    className="input-field"
                  >
                    {folders.filter(f => f.id !== 'all').map((folder) => (
                      <option key={folder.id} value={folder.id}>{folder.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Tags
                  </label>
                  <div className="flex space-x-2">
                    <Input
                      value={tagInput}
                      onChange={(e) => setTagInput(e.target.value)}
                      placeholder="Add tag"
                      onKeyPress={(e) => e.key === 'Enter' && handleAddTag()}
                    />
                    <Button onClick={handleAddTag} icon={<FaTag />}>
                      Add
                    </Button>
                  </div>
                </div>
              </div>

              {newNote.tags.length > 0 && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Current Tags
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {newNote.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm flex items-center"
                      >
                        #{tag}
                        <button
                          onClick={() => handleRemoveTag(tag)}
                          className="ml-2 text-blue-600 hover:text-blue-800"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex justify-end space-x-3 pt-6 border-t">
                <Button variant="outline" onClick={() => setShowAddNoteModal(false)}>
                  Cancel
                </Button>
                <Button variant="primary" icon={<FaSave />} onClick={handleAddNote}>
                  Save Note
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Note Modal */}
      {showEditNoteModal && selectedNote && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl w-full max-w-2xl animate-fade-in">
            <div className="flex justify-between items-center p-6 border-b">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 mr-3">
                  <FaStickyNote />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">Edit Note</h3>
                  <p className="text-gray-600">Edit your note</p>
                </div>
              </div>
              <button onClick={() => setShowEditNoteModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <FaTimes />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Note Title *
                </label>
                <Input
                  value={newNote.title}
                  onChange={(e) => setNewNote(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="Note title"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Content
                </label>
                <textarea
                  value={newNote.content}
                  onChange={(e) => setNewNote(prev => ({ ...prev, content: e.target.value }))}
                  placeholder="Write your note here..."
                  className="input-field min-h-48"
                  rows="8"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Folder
                  </label>
                  <select
                    value={newNote.folder}
                    onChange={(e) => setNewNote(prev => ({ ...prev, folder: e.target.value }))}
                    className="input-field"
                  >
                    {folders.filter(f => f.id !== 'all').map((folder) => (
                      <option key={folder.id} value={folder.id}>{folder.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Tags
                  </label>
                  <div className="flex space-x-2">
                    <Input
                      value={tagInput}
                      onChange={(e) => setTagInput(e.target.value)}
                      placeholder="Add tag"
                      onKeyPress={(e) => e.key === 'Enter' && handleAddTag()}
                    />
                    <Button onClick={handleAddTag} icon={<FaTag />}>
                      Add
                    </Button>
                  </div>
                </div>
              </div>

              {newNote.tags.length > 0 && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Current Tags
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {newNote.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm flex items-center"
                      >
                        #{tag}
                        <button
                          onClick={() => handleRemoveTag(tag)}
                          className="ml-2 text-blue-600 hover:text-blue-800"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex justify-between space-x-3 pt-6 border-t">
                <Button 
                  variant="outline" 
                  className="bg-red-50 text-red-600 hover:bg-red-100 border-red-200"
                  onClick={() => handleDeleteNote(selectedNote.id)}
                >
                  <FaTrash className="mr-2" />
                  Delete Note
                </Button>
                <div className="flex space-x-2">
                  <Button variant="outline" onClick={() => setShowEditNoteModal(false)}>
                    Cancel
                  </Button>
                  <Button variant="primary" icon={<FaSave />} onClick={handleSaveEdit}>
                    Save Changes
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Notes;