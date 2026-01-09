// src/components/UI/TeamSelector.jsx
import React, { useState, useEffect, useRef } from 'react';
import { FaUsers, FaUser, FaSearch, FaTimes } from 'react-icons/fa';
import { useAppContext } from '../../context/AppContext';

const TeamSelector = ({ 
  value = [], 
  onChange, 
  placeholder = "Select teams or members...",
  allowTeams = true,
  allowMembers = true,
  maxSelections = null,
  disabled = false
}) => {
  const { getAllTeams, getAllMembers, getMembersByIds, getTeamById } = useAppContext();
  const [inputValue, setInputValue] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedItems, setSelectedItems] = useState([]);
  const [filteredSuggestions, setFilteredSuggestions] = useState([]);
  const wrapperRef = useRef(null);

  const teams = getAllTeams();
  const members = getAllMembers();

  // Initialize selected items from value (array of IDs)
  useEffect(() => {
    if (Array.isArray(value)) {
      const items = [];
      value.forEach(id => {
        const team = teams.find(t => t.id === id);
        if (team) {
          items.push({ ...team, type: 'team' });
        } else {
          const member = members.find(m => m.id === id);
          if (member) {
            items.push({ ...member, type: 'member' });
          }
        }
      });
      setSelectedItems(items);
    }
  }, [value, teams, members]);

  // Handle click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Filter suggestions
  useEffect(() => {
    if (!inputValue.trim()) {
      // Show all available suggestions when input is empty
      const allSuggestions = [];
      
      if (allowTeams) {
        allSuggestions.push(
          ...teams
            .filter(team => !selectedItems.some(item => item.type === 'team' && item.id === team.id))
            .slice(0, 3)
            .map(team => ({ ...team, type: 'team' }))
        );
      }
      
      if (allowMembers) {
        allSuggestions.push(
          ...members
            .filter(member => !selectedItems.some(item => item.type === 'member' && item.id === member.id))
            .slice(0, 5)
            .map(member => ({ ...member, type: 'member' }))
        );
      }
      
      setFilteredSuggestions(allSuggestions);
    } else {
      const searchLower = inputValue.toLowerCase();
      const filtered = [];
      
      if (allowTeams) {
        const teamSuggestions = teams
          .filter(team => 
            !selectedItems.some(item => item.type === 'team' && item.id === team.id) &&
            (team.name.toLowerCase().includes(searchLower) ||
             team.description.toLowerCase().includes(searchLower))
          )
          .map(team => ({ ...team, type: 'team' }));
        filtered.push(...teamSuggestions);
      }
      
      if (allowMembers) {
        const memberSuggestions = members
          .filter(member => 
            !selectedItems.some(item => item.type === 'member' && item.id === member.id) &&
            (member.name.toLowerCase().includes(searchLower) ||
             member.email.toLowerCase().includes(searchLower) ||
             member.role.toLowerCase().includes(searchLower))
          )
          .map(member => ({ ...member, type: 'member' }));
        filtered.push(...memberSuggestions);
      }
      
      setFilteredSuggestions(filtered.slice(0, 10));
    }
  }, [inputValue, teams, members, selectedItems, allowTeams, allowMembers]);

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
    setShowSuggestions(true);
  };

  const handleSelect = (item) => {
    if (maxSelections && selectedItems.length >= maxSelections) {
      return;
    }
    
    const newSelectedItems = [...selectedItems, item];
    setSelectedItems(newSelectedItems);
    
    // Convert to IDs for parent
    const ids = newSelectedItems.map(i => i.id);
    onChange(ids);
    
    setInputValue('');
    setShowSuggestions(false);
  };

  const handleRemove = (index) => {
    const newSelectedItems = selectedItems.filter((_, i) => i !== index);
    setSelectedItems(newSelectedItems);
    
    const ids = newSelectedItems.map(i => i.id);
    onChange(ids);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && filteredSuggestions.length > 0) {
      e.preventDefault();
      handleSelect(filteredSuggestions[0]);
    } else if (e.key === 'Backspace' && !inputValue && selectedItems.length > 0) {
      handleRemove(selectedItems.length - 1);
    } else if (e.key === 'Escape') {
      setShowSuggestions(false);
    }
  };

  return (
    <div className="relative" ref={wrapperRef}>
      <div className={`relative ${disabled ? 'opacity-60' : ''}`}>
        <div className="flex flex-wrap gap-2 mb-2 min-h-10 p-2 border border-gray-300 rounded-lg bg-white">
          {/* Selected Items */}
          {selectedItems.map((item, index) => (
            <div
              key={`${item.type}-${item.id}`}
              className={`inline-flex items-center px-3 py-1 rounded-full text-sm ${
                item.type === 'team' 
                  ? 'bg-purple-100 text-purple-800' 
                  : 'bg-blue-100 text-blue-800'
              }`}
            >
              {item.type === 'team' ? (
                <>
                  <FaUsers className="mr-1 text-xs" />
                  {item.name}
                  {item.memberIds && (
                    <span className="ml-1 text-xs opacity-75">
                      ({item.memberIds.length})
                    </span>
                  )}
                </>
              ) : (
                <>
                  <FaUser className="mr-1 text-xs" />
                  <div className="w-5 h-5 rounded-full bg-blue-200 flex items-center justify-center text-blue-700 text-xs font-bold mr-1">
                    {item.initials}
                  </div>
                  {item.name}
                </>
              )}
              {!disabled && (
                <button
                  type="button"
                  onClick={() => handleRemove(index)}
                  className="ml-2 hover:opacity-75 text-xs"
                >
                  <FaTimes />
                </button>
              )}
            </div>
          ))}
          
          {/* Input field */}
          {(!maxSelections || selectedItems.length < maxSelections) && !disabled && (
            <input
              type="text"
              value={inputValue}
              onChange={handleInputChange}
              onFocus={() => setShowSuggestions(true)}
              onKeyDown={handleKeyDown}
              placeholder={selectedItems.length === 0 ? placeholder : "Add more..."}
              className="flex-grow min-w-32 outline-none bg-transparent text-sm"
              disabled={disabled}
            />
          )}
        </div>
        
        <div className="absolute right-3 top-3 text-gray-400">
          <FaSearch />
        </div>
      </div>

      {/* Suggestions Dropdown */}
      {showSuggestions && filteredSuggestions.length > 0 && !disabled && (
        <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-64 overflow-y-auto">
          <div className="p-2 text-xs text-gray-500 font-semibold border-b">
            SUGGESTIONS
          </div>
          
          {/* Team Suggestions */}
          {allowTeams && filteredSuggestions.filter(s => s.type === 'team').length > 0 && (
            <div>
              <div className="p-2 text-xs text-gray-500 bg-gray-50">TEAMS</div>
              {filteredSuggestions
                .filter(s => s.type === 'team')
                .map((team) => (
                  <button
                    key={`team-${team.id}`}
                    type="button"
                    onClick={() => handleSelect(team)}
                    className="w-full text-left px-4 py-3 hover:bg-gray-50 flex items-center justify-between border-b"
                  >
                    <div className="flex items-center">
                      <div className="p-2 bg-purple-100 rounded-lg mr-3">
                        <FaUsers className="text-purple-600" />
                      </div>
                      <div>
                        <div className="font-medium">{team.name}</div>
                        <div className="text-sm text-gray-500">{team.description}</div>
                        <div className="text-xs text-gray-400 mt-1">
                          {team.memberIds?.length || 0} members
                        </div>
                      </div>
                    </div>
                    <div className="text-sm text-gray-400">
                      Select team
                    </div>
                  </button>
                ))}
            </div>
          )}

          {/* Member Suggestions */}
          {allowMembers && filteredSuggestions.filter(s => s.type === 'member').length > 0 && (
            <div>
              <div className="p-2 text-xs text-gray-500 bg-gray-50">MEMBERS</div>
              {filteredSuggestions
                .filter(s => s.type === 'member')
                .map((member) => (
                  <button
                    key={`member-${member.id}`}
                    type="button"
                    onClick={() => handleSelect(member)}
                    className="w-full text-left px-4 py-3 hover:bg-gray-50 flex items-center justify-between"
                  >
                    <div className="flex items-center">
                      <div className={`w-8 h-8 ${member.avatarColor} rounded-full flex items-center justify-center text-white font-semibold mr-3`}>
                        {member.initials}
                      </div>
                      <div>
                        <div className="font-medium">{member.name}</div>
                        <div className="text-sm text-gray-500">{member.role}</div>
                        <div className="text-xs text-gray-400 mt-1">
                          {member.email}
                        </div>
                      </div>
                    </div>
                    <div className="text-sm text-gray-400">
                      {member.teamIds?.length > 0 ? 
                        teams.find(t => t.id === member.teamIds[0])?.name : 
                        'Available'}
                    </div>
                  </button>
                ))}
            </div>
          )}

          {filteredSuggestions.length === 0 && (
            <div className="p-4 text-center text-gray-500">
              No suggestions found
            </div>
          )}
        </div>
      )}

      {/* Help text */}
      {!disabled && (
        <p className="text-xs text-gray-500 mt-2">
          Type to search. Select teams to include all team members.
          {maxSelections && ` Maximum ${maxSelections} selections.`}
        </p>
      )}
    </div>
  );
};

export default TeamSelector;