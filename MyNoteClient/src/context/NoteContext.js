import React, { createContext, useState, useContext, useEffect } from 'react';
import {
  listNotes,
  createNote as createNoteUseCase,
  updateNote as updateNoteUseCase,
  deleteNote as deleteNoteUseCase,
} from '../usecases/noteUseCases';

const NoteContext = createContext();

// TODO(Phase 4): this stays here as a per-note color→theme derivation
// (used by the editor for the colored note background), separate from
// the app-wide light/dark/system ThemeProvider in src/theme/.
const createThemeObject = color => ({
  background: color,
  text: '#000000',
  statusBar: 'dark-content',
  containerBackground: '#FFFFFF',
  inputPlaceholder: '#bcb6b6',
  subText: '#777777',
  headerBorder: '#dddddd',
});

const withDerivedFields = note => ({
  ...note,
  themeObject: createThemeObject(note.color),
});

export const NoteProvider = ({ children }) => {
  const [notes, setNotes] = useState([]);
  const [isLoadingNotes, setIsLoadingNotes] = useState(false);

  const fetchNotes = async () => {
    try {
      setIsLoadingNotes(true);
      const fetched = await listNotes();
      setNotes(fetched.map(withDerivedFields));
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
    // The ID is a client-generated UUID (see src/utils/uuid.js) and is
    // already permanent — unlike the old Date.now() scheme, there's no
    // server-assigned ID to reconcile afterwards, which is exactly what
    // makes offline note creation (Phase 7) safe.
    setNotes(prev => [withDerivedFields(newNote), ...prev]);

    try {
      const saved = await createNoteUseCase(newNote);
      const savedWithFields = withDerivedFields(saved);
      setNotes(prev => prev.map(note => (note.id === newNote.id ? savedWithFields : note)));
      return savedWithFields;
    } catch (error) {
      setNotes(prev => prev.filter(note => note.id !== newNote.id));
      console.error('Failed to save note:', error.response?.data || error.message);
      throw error;
    }
  };

  const updateNote = async updatedNote => {
    setNotes(prev =>
      prev.map(note => (note.id === updatedNote.id ? withDerivedFields(updatedNote) : note)),
    );

    try {
      const saved = await updateNoteUseCase(updatedNote);
      const savedWithFields = withDerivedFields(saved);
      setNotes(prev => prev.map(note => (note.id === updatedNote.id ? savedWithFields : note)));
      return savedWithFields;
    } catch (error) {
      await fetchNotes();
      console.error('Failed to update note:', error.response?.data || error.message);
      throw error;
    }
  };

  const deleteNote = async id => {
    setNotes(prev => prev.filter(note => note.id !== id));

    try {
      await deleteNoteUseCase(id);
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
