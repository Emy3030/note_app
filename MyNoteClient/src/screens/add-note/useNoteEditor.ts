import { useEffect, useRef, useState } from 'react';
import {
  Alert,
  Animated,
  BackHandler,
  Keyboard,
  Platform,
  Share,
  TextInput,
} from 'react-native';
import Clipboard from '@react-native-clipboard/clipboard';
import { RichEditor } from 'react-native-pell-rich-editor';
import ViewShot from 'react-native-view-shot';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Colors } from '../../legacy/noteColorPalettes';
import { useNotes } from '../../context/NoteContext';
import { generateId } from '../../utils/uuid';
import { RootStackParamList } from '../../navigation/types';
import { Formatting, PickerMode, UseNoteEditorReturn } from './types';

type AddNoteProps = NativeStackScreenProps<RootStackParamList, 'AddNote'>;

const stripHtml = (html: string | null | undefined): string =>
  String(html || '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

export default function useNoteEditor({
  navigation,
  route,
}: Pick<AddNoteProps, 'navigation' | 'route'>): UseNoteEditorReturn {
  const { addNote, updateNote, deleteNote } = useNotes();
  const existingNote = route.params?.existingNote;

  const [text, setText] = useState(existingNote ? existingNote.text : '');
  const [title, setTitle] = useState(
    existingNote && !existingNote.isAutoTitled ? existingNote.title : '',
  );
  const [currentTheme, setCurrentTheme] = useState(
    existingNote ? existingNote.themeObject : Colors.light,
  );

  const [formatting, setFormatting] = useState<Formatting>({
    bold: false,
    italic: false,
    underline: false,
    highlight: false,
    fontSize: 16,
  });

  const [isFocused, setIsFocused] = useState(false);
  const [showFormatting, setShowFormatting] = useState(false);
  const [undoStack, setUndoStack] = useState<string[]>([]);
  const [redoStack, setRedoStack] = useState<string[]>([]);
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [reminderDate, setReminderDate] = useState<Date | null>(null);
  const [pickerMode, setPickerMode] = useState<PickerMode>('date');
  const [showDatePicker, setShowDatePicker] = useState(false);

  const [isShareModalVisible, setIsShareModalVisible] = useState(false);
  const [isThemeModalVisible, setIsThemeModalVisible] = useState(false);
  const [isMoreModalVisible, setIsMoreModalVisible] = useState(false);
  const [isDeleteAlertVisible, setIsDeleteAlertVisible] = useState(false);

  const noteInputRef = useRef<TextInput>(null);
  const richTextRef = useRef<RichEditor>(null);
  const viewShotRef = useRef<ViewShot>(null);
  const slideAnim = useRef(new Animated.Value(500)).current;

  const plainText = stripHtml(text);

  const handleTextChange = (newText: string) => {
    setUndoStack(prev => [...prev, text]);
    setRedoStack([]);
    setText(newText);
    setLastUpdated(new Date());
  };

  const handleUndo = () => {
    if (!undoStack.length) return;

    const previous = undoStack[undoStack.length - 1];
    setRedoStack(prev => [...prev, text]);
    setUndoStack(prev => prev.slice(0, -1));
    setText(previous);
    richTextRef.current?.setContentHTML?.(previous);
  };

  const handleRedo = () => {
    if (!redoStack.length) return;

    const next = redoStack[redoStack.length - 1];
    setUndoStack(prev => [...prev, text]);
    setRedoStack(prev => prev.slice(0, -1));
    setText(next);
    richTextRef.current?.setContentHTML?.(next);
  };

  const toggleFormat = (key: keyof Formatting) => {
    setFormatting(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const setFontSize = (size: number) => {
    setFormatting(prev => ({ ...prev, fontSize: size }));
  };

  const dismissAll = () => {
    Keyboard.dismiss();
    noteInputRef.current?.blur();
    richTextRef.current?.blurContentEditor?.();

    setIsFocused(false);
    setShowFormatting(false);
    setIsThemeModalVisible(false);
  };

  const handleSave = async () => {
    if (!plainText && !title.trim()) {
      navigation.goBack();
      return;
    }

    let finalTitle = title.trim();
    let autoTitledFlag = false;

    if (!finalTitle) {
      finalTitle = plainText.split(/\s+/).slice(0, 4).join(' ') || 'Untitled';
      autoTitledFlag = true;
    }

    const noteData = {
      id: existingNote ? existingNote.id : generateId(),
      title: finalTitle,
      text,
      color: currentTheme.background,
      isAutoTitled: autoTitledFlag,
    };

    try {
      if (existingNote) await updateNote(noteData);
      else await addNote(noteData);

      navigation.goBack();
    } catch (error) {
      Alert.alert(
        'Save Failed',
        'Could not save this note. Please check your server.',
      );
    }
  };

  const openThemeMenu = () => {
    setIsThemeModalVisible(true);
    Animated.spring(slideAnim, {
      toValue: 0,
      useNativeDriver: true,
      bounciness: 8,
    }).start();
  };

  const closeThemeMenu = () => {
    Animated.timing(slideAnim, {
      toValue: 500,
      duration: 250,
      useNativeDriver: true,
    }).start(() => setIsThemeModalVisible(false));
  };

  const onShareAsText = async () => {
    if (!plainText) {
      Alert.alert('Empty Note', "There's nothing to share yet!");
      return;
    }

    await Share.share({ message: plainText });
    setIsShareModalVisible(false);
  };

  const onShareAsImage = async () => {
    try {
      setIsShareModalVisible(false);

      setTimeout(async () => {
        const uri = await viewShotRef.current?.capture?.();
        if (!uri) return;

        await Share.share(
          Platform.OS === 'android'
            ? { url: uri, message: `Check out my note! ${uri}` }
            : { url: uri },
        );
      }, 300);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      Alert.alert('Error', `Could not create image: ${message}`);
    }
  };

  const onMakeCopy = () => {
    if (!plainText) {
      Alert.alert('Nothing to copy', 'Your note is empty!');
      return;
    }

    Clipboard.setString(plainText);
    Alert.alert('Success', 'Note copied to clipboard!');
    setIsMoreModalVisible(false);
  };

  const handleDeleteAction = () => {
    if (!existingNote) {
      navigation.goBack();
      return;
    }

    setIsDeleteAlertVisible(true);
  };

  const confirmDelete = async () => {
    setIsDeleteAlertVisible(false);
    if (existingNote) {
      await deleteNote(existingNote.id);
    }
    navigation.goBack();
  };

  const getAlarmText = (): string => {
    if (!reminderDate) return '';

    const diff = reminderDate.getTime() - new Date().getTime();
    const mins = Math.floor(Math.abs(diff) / 60000);
    const hours = Math.floor(mins / 60);
    const days = Math.floor(hours / 24);

    const value = days > 0 ? `${days}d` : hours > 0 ? `${hours}h` : `${mins}m`;
    return diff > 0 ? `in ${value}` : `${value} ago`;
  };

  useEffect(() => {
    const hideEvent =
      Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';

    const keyboardListener = Keyboard.addListener(hideEvent, () => {
      noteInputRef.current?.blur();
      setIsFocused(false);
      setShowFormatting(false);
    });

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        if (isFocused || showFormatting) {
          dismissAll();
          return true;
        }

        if (plainText || title.trim()) {
          handleSave();
          return true;
        }

        navigation.goBack();
        return true;
      },
    );

    return () => {
      keyboardListener.remove();
      backHandler.remove();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isFocused, showFormatting, text, title, currentTheme]);

  return {
    text,
    plainText,
    title,
    currentTheme,
    formatting,
    isFocused,
    showFormatting,
    undoStack,
    redoStack,
    canUndo: undoStack.length > 0,
    canRedo: redoStack.length > 0,
    lastUpdated,
    reminderDate,
    pickerMode,
    showDatePicker,
    isShareModalVisible,
    isThemeModalVisible,
    isMoreModalVisible,
    isDeleteAlertVisible,
    noteInputRef,
    richTextRef,
    viewShotRef,
    slideAnim,
    existingNote,
    setText,
    setTitle,
    setCurrentTheme,
    setFormatting,
    setIsFocused,
    setShowFormatting,
    setReminderDate,
    setPickerMode,
    setShowDatePicker,
    setIsShareModalVisible,
    setIsThemeModalVisible,
    setIsMoreModalVisible,
    setIsDeleteAlertVisible,
    handleTextChange,
    handleUndo,
    handleRedo,
    toggleFormat,
    setFontSize,
    handleSave,
    dismissAll,
    openThemeMenu,
    closeThemeMenu,
    onShareAsText,
    onShareAsImage,
    onMakeCopy,
    handleDeleteAction,
    confirmDelete,
    getAlarmText,
  };
}
