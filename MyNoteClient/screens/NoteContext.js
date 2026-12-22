import React, { createContext, useState, useContext, useEffect } from 'react';
import API from '../api/noteApi';

const NoteContext = createContext();

const createThemeObject = color => ({
  background: color,
  text: '#000000',
  statusBar: 'dark-content',
  containerBackground: '#FFFFFF',
  inputPlaceholder: '#bcb6b6',
  subText: '#777777',
  headerBorder: '#dddddd',
});

const formatNote = item => {
  const noteColor = item.color || '#E0E7F4';

  return {
    id: String(item.id),
    title: item.title || '',
    text: item.content || '',
    color: noteColor,
    isAutoTitled: item.is_auto_titled ?? item.isAutoTitled ?? false,
    createdAt: item.created_at,
    updatedAt: item.updated_at,
    themeObject: createThemeObject(noteColor),
  };
};

export const NoteProvider = ({ children }) => {
  const [notes, setNotes] = useState([]);
  const [isLoadingNotes, setIsLoadingNotes] = useState(false);

  const fetchNotes = async () => {
    try {
      setIsLoadingNotes(true);
      const response = await API.get('/notes');
      setNotes(response.data.map(formatNote));
    } catch (error) {
      console.error('Error fetching notes:', error.response?.data || error.message);
    } finally {
      setIsLoadingNotes(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const addNote = async newNote => {
    const tempId = newNote.id;

    setNotes(prev => [newNote, ...prev]);

    try {
      const response = await API.post('/notes', {
        title: newNote.title,
        content: newNote.text,
        color: newNote.color,
        isAutoTitled: newNote.isAutoTitled,
      });

      const savedNote = formatNote(response.data);

      setNotes(prev =>
        prev.map(note => (note.id === tempId ? savedNote : note)),
      );

      return savedNote;
    } catch (error) {
      setNotes(prev => prev.filter(note => note.id !== tempId));
      console.error('Failed to save note:', error.response?.data || error.message);
      throw error;
    }
  };

  const updateNote = async updatedNote => {
    setNotes(prev =>
      prev.map(note => (note.id === updatedNote.id ? updatedNote : note)),
    );

    try {
      const response = await API.put(`/notes/${updatedNote.id}`, {
        title: updatedNote.title,
        content: updatedNote.text,
        color: updatedNote.color,
        isAutoTitled: updatedNote.isAutoTitled,
      });

      const savedNote = formatNote(response.data);

      setNotes(prev =>
        prev.map(note => (note.id === updatedNote.id ? savedNote : note)),
      );

      return savedNote;
    } catch (error) {
      await fetchNotes();
      console.error('Failed to update note:', error.response?.data || error.message);
      throw error;
    }
  };

  const deleteNote = async id => {
    setNotes(prev => prev.filter(note => note.id !== id));

    try {
      await API.delete(`/notes/${id}`);
    } catch (error) {
      await fetchNotes();
      console.error('Failed to delete note:', error.response?.data || error.message);
      throw error;
    }
  };

  return (
    <NoteContext.Provider
      value={{ notes, isLoadingNotes, fetchNotes, addNote, updateNote, deleteNote }}
    >
      {children}
    </NoteContext.Provider>
  );
};

export const useNotes = () => useContext(NoteContext);