import { NoteWithTheme } from '../context/NoteContext';

export type RootStackParamList = {
  Home: undefined;
  AddNote: { existingNote?: NoteWithTheme } | undefined;
};
