import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';
import axios from 'axios';
import {
  listNotes,
  createNote as createNoteUseCase,
  updateNote as updateNoteUseCase,
  deleteNote as deleteNoteUseCase,
} from '../usecases/noteUseCases';
import { Note, NoteInput } from '../types/note';
import { EditorThemeColors } from '../legacy/noteColorPalettes';

export type NoteWithTheme = Note & { themeObject: EditorThemeColors };

interface NoteContextValue {
  notes: NoteWithTheme[];
  isLoadingNotes: boolean;
  fetchNotes: () => Promise<void>;
  addNote: (newNote: NoteInput) => Promise<NoteWithTheme>;
  updateNote: (updatedNote: NoteInput) => Promise<NoteWithTheme>;
  deleteNote: (id: string) => Promise<void>;
}

const NoteContext = createContext<NoteContextValue | undefined>(undefined);

function describeError(error: unknown): unknown {
  if (axios.isAxiosError(error)) {
    return error.response?.data ?? error.message;
  }
  return error instanceof Error ? error.message : error;
}

// TODO(Phase 4): this stays here as a per-note color→theme derivation
// (used by the editor for the colored note background), separate from
// the app-wide light/dark/system ThemeProvider in src/theme/.
const createThemeObject = (color: string): EditorThemeColors => ({
  background: color,
  text: '#000000',
  statusBar: 'dark-content',
  containerBackground: '#FFFFFF',
  inputPlaceholder: '#bcb6b6',
  subText: '#777777',
  headerBorder: '#dddddd',
  boxBackground: color,
});

const withDerivedFields = (note: Note): NoteWithTheme => ({
  ...note,
  themeObject: createThemeObject(note.color),
});

export const NoteProvider = ({ children }: { children: ReactNode }) => {
  const [notes, setNotes] = useState<NoteWithTheme[]>([]);
  const [isLoadingNotes, setIsLoadingNotes] = useState(false);

  const fetchNotes = async () => {
    try {
      setIsLoadingNotes(true);
      const fetched = await listNotes();
      setNotes(fetched.map(withDerivedFields));
    } catch (error) {
      console.error('Error fetching notes:', describeError(error));
    } finally {
      setIsLoadingNotes(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const addNote = async (newNote: NoteInput): Promise<NoteWithTheme> => {
    // The ID is a client-generated UUID (see src/utils/uuid.ts) and is
    // already permanent — unlike the old Date.now() scheme, there's no
    // server-assigned ID to reconcile afterwards, which is exactly what
    // makes offline note creation (Phase 7) safe.
    const optimisticNote = withDerivedFields({
      ...newNote,
      deletedAt: null,
      version: 1,
      isDirty: true,
      lastSyncedAt: null,
    });
    setNotes(prev => [optimisticNote, ...prev]);

    try {
      const saved = await createNoteUseCase(newNote);
      const savedWithFields = withDerivedFields(saved);
      setNotes(prev => prev.map(note => (note.id === newNote.id ? savedWithFields : note)));
      return savedWithFields;
    } catch (error) {
      setNotes(prev => prev.filter(note => note.id !== newNote.id));
      console.error('Failed to save note:', describeError(error));
      throw error;
    }
  };

  const updateNote = async (updatedNote: NoteInput): Promise<NoteWithTheme> => {
    setNotes(prev =>
      prev.map(note =>
        note.id === updatedNote.id
          ? withDerivedFields({ ...note, ...updatedNote })
          : note,
      ),
    );

    try {
      const saved = await updateNoteUseCase(updatedNote);
      const savedWithFields = withDerivedFields(saved);
      setNotes(prev => prev.map(note => (note.id === updatedNote.id ? savedWithFields : note)));
      return savedWithFields;
    } catch (error) {
      await fetchNotes();
      console.error('Failed to update note:', describeError(error));
      throw error;
    }
  };

  const deleteNote = async (id: string): Promise<void> => {
    setNotes(prev => prev.filter(note => note.id !== id));

    try {
      await deleteNoteUseCase(id);
    } catch (error) {
      await fetchNotes();
      console.error('Failed to delete note:', describeError(error));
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

export const useNotes = (): NoteContextValue => {
  const context = useContext(NoteContext);
  if (!context) {
    throw new Error('useNotes() must be called within a <NoteProvider>');
  }
  return context;
};
