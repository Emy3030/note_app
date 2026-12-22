import { RefObject, Dispatch, SetStateAction } from 'react';
import { Animated, TextInput } from 'react-native';
import { RichEditor } from 'react-native-pell-rich-editor';
import ViewShot from 'react-native-view-shot';

import { EditorThemeColors } from '../../legacy/noteColorPalettes';
import { NoteWithTheme } from '../../context/NoteContext';

export interface Formatting {
  bold: boolean;
  italic: boolean;
  underline: boolean;
  highlight: boolean;
  fontSize: number;
}

export type PickerMode = 'date' | 'time';

/**
 * The full shape returned by useNoteEditor() and threaded through every
 * add-note subcomponent as the `editor` prop. Kept as one interface
 * (rather than splitting per-component) because that's how the hook is
 * actually used today — every consumer takes the whole object. If a
 * component only ever needs a slice of this, narrowing its prop type
 * is a reasonable follow-up, but isn't required for the TS conversion
 * itself.
 */
export interface UseNoteEditorReturn {
  text: string;
  plainText: string;
  title: string;
  currentTheme: EditorThemeColors;
  formatting: Formatting;
  isFocused: boolean;
  showFormatting: boolean;
  undoStack: string[];
  redoStack: string[];
  canUndo: boolean;
  canRedo: boolean;
  lastUpdated: Date;
  reminderDate: Date | null;
  pickerMode: PickerMode;
  showDatePicker: boolean;
  isShareModalVisible: boolean;
  isThemeModalVisible: boolean;
  isMoreModalVisible: boolean;
  isDeleteAlertVisible: boolean;
  noteInputRef: RefObject<TextInput | null>;
  richTextRef: RefObject<RichEditor | null>;
  viewShotRef: RefObject<ViewShot | null>;
  slideAnim: Animated.Value;
  existingNote: NoteWithTheme | undefined;
  setText: Dispatch<SetStateAction<string>>;
  setTitle: Dispatch<SetStateAction<string>>;
  setCurrentTheme: Dispatch<SetStateAction<EditorThemeColors>>;
  setFormatting: Dispatch<SetStateAction<Formatting>>;
  setIsFocused: Dispatch<SetStateAction<boolean>>;
  setShowFormatting: Dispatch<SetStateAction<boolean>>;
  setReminderDate: Dispatch<SetStateAction<Date | null>>;
  setPickerMode: Dispatch<SetStateAction<PickerMode>>;
  setShowDatePicker: Dispatch<SetStateAction<boolean>>;
  setIsShareModalVisible: Dispatch<SetStateAction<boolean>>;
  setIsThemeModalVisible: Dispatch<SetStateAction<boolean>>;
  setIsMoreModalVisible: Dispatch<SetStateAction<boolean>>;
  setIsDeleteAlertVisible: Dispatch<SetStateAction<boolean>>;
  handleTextChange: (newText: string) => void;
  handleUndo: () => void;
  handleRedo: () => void;
  toggleFormat: (key: keyof Formatting) => void;
  setFontSize: (size: number) => void;
  handleSave: () => Promise<void>;
  dismissAll: () => void;
  openThemeMenu: () => void;
  closeThemeMenu: () => void;
  onShareAsText: () => Promise<void>;
  onShareAsImage: () => Promise<void>;
  onMakeCopy: () => void;
  handleDeleteAction: () => void;
  confirmDelete: () => Promise<void>;
  getAlarmText: () => string;
}
