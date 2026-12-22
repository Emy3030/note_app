import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  StatusBar,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { useNotes, NoteWithTheme } from '../context/NoteContext';
import { RootStackParamList } from '../navigation/types';
import { useTheme } from '../theme/ThemeProvider';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

interface CalendarDay {
  dayName: string;
  dayNum: number;
  month: string;
  isToday: boolean;
}

export default function HomeScreen({ navigation }: Props) {
  const { notes, deleteNote } = useNotes();
  const [isSelectionMode, setIsSelectionMode] = useState(false);
  const [selectedNoteIds, setSelectedNoteIds] = useState<string[]>([]);

  // Single source of truth for light/dark/system — see src/theme/.
  // Previously this screen kept its own separate Themes{light,dark}
  // object and read useColorScheme() directly, which was the last of
  // the three duplicate theme systems identified in Phase 1.
  const theme = useTheme();

  const getDaysArray = (): CalendarDay[] => {
    const days: CalendarDay[] = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date();
      date.setDate(date.getDate() + i);
      days.push({
        dayName: date.toLocaleDateString('en-US', { weekday: 'short' }),
        dayNum: date.getDate(),
        month: date.toLocaleDateString('en-US', { month: 'short' }),
        isToday: i === 0,
      });
    }
    return days;
  };

  const calendarDays = getDaysArray();

  const renderSmartTitle = (item: NoteWithTheme) => {
    if (item.isAutoTitled) {
      const words = item.title.split(' ');
      let displayTitle = item.title;

      if (item.title.length > 22) {
        if (words.length >= 4) {
          displayTitle = words.slice(0, 3).join(' ');
        }
        if (displayTitle.length > 22 && words.length >= 3) {
          displayTitle = words.slice(0, 2).join(' ');
        }
      }

      return (
        <Text
          className="mb-[5px] text-base font-bold text-black"
          numberOfLines={1}
          ellipsizeMode="clip"
        >
          {displayTitle}
        </Text>
      );
    } else {
      return (
        <Text
          className="mb-[5px] text-base font-bold text-black"
          numberOfLines={1}
          ellipsizeMode="tail"
        >
          {item.title || 'Untitled'}
        </Text>
      );
    }
  };

  const toggleSelectNote = (id: string) => {
    setSelectedNoteIds(prevSelected => {
      if (prevSelected.includes(id)) {
        const updated = prevSelected.filter(noteId => noteId !== id);
        if (updated.length === 0) setIsSelectionMode(false);
        return updated;
      } else {
        return [...prevSelected, id];
      }
    });
  };

  const handleCardPress = (item: NoteWithTheme) => {
    if (isSelectionMode) {
      toggleSelectNote(item.id);
    } else {
      navigation.navigate('AddNote', { existingNote: item });
    }
  };

  const handleCardLongPress = (item: NoteWithTheme) => {
    if (!isSelectionMode) {
      setIsSelectionMode(true);
      setSelectedNoteIds([item.id]);
    }
  };

  const handleSelectAll = () => {
    if (selectedNoteIds.length === notes.length) {
      setSelectedNoteIds([]);
      setIsSelectionMode(false);
    } else {
      const allIds = notes.map(note => note.id);
      setSelectedNoteIds(allIds);
    }
  };

  function CalText({ children, style }: { children: React.ReactNode; style?: any }) {
    return (
      <Text className="text-[10px]" style={[{ color: theme.colors.text }, style]}>
        {children}
      </Text>
    );
  }

  function CalTextNum({ children, style }: { children: React.ReactNode; style?: any }) {
    return (
      <Text className="text-[15px] font-bold" style={[{ color: theme.colors.text }, style]}>
        {children}
      </Text>
    );
  }

  function Options({
    children,
    style,
    className,
  }: {
    children: React.ReactNode;
    style?: any;
    className?: string;
  }) {
    return (
      <Text
        className={`rounded-lg border border-[#eee] px-3 py-[5px] text-xs ${className || ''}`}
        style={style}
      >
        {children}
      </Text>
    );
  }

  return (
    <View className="flex-1" style={{ backgroundColor: theme.colors.background }}>
      <StatusBar
        barStyle={theme.statusBarStyle}
        backgroundColor={theme.colors.background}
      />

      <View className="flex-1 p-5" style={{ backgroundColor: theme.colors.background }}>
        {isSelectionMode ? (
          <View className="mb-[10px] h-10 flex-row items-center justify-between py-[10px]">
            <View className="flex-row items-center">
              <TouchableOpacity
                onPress={() => {
                  setIsSelectionMode(false);
                  setSelectedNoteIds([]);
                }}
              >
                <Ionicons name="close" size={26} color={theme.colors.text} />
              </TouchableOpacity>
              <Text
                className="ml-[15px] text-lg font-bold"
                style={{ color: theme.colors.text }}
              >
                {selectedNoteIds.length}{' '}
                {selectedNoteIds.length === 1 ? 'item' : 'items'} selected
              </Text>
            </View>

            <TouchableOpacity onPress={handleSelectAll}>
              <Ionicons
                name={
                  selectedNoteIds.length === notes.length
                    ? 'checkbox'
                    : 'square-outline'
                }
                size={24}
                color={theme.colors.primary}
              />
            </TouchableOpacity>
          </View>
        ) : (
          <View className="mb-[15px] flex-row items-center">
            <View
              className="mr-[10px] h-10 flex-1 flex-row items-center rounded-full px-[15px]"
              style={{ backgroundColor: theme.colors.surface }}
            >
              <Ionicons name="search" size={16} color={theme.colors.subText} />
              <TextInput
                placeholder="Search for notes"
                className="ml-[10px] flex-1 text-[13px]"
                style={{ color: theme.colors.text }}
                placeholderTextColor={theme.colors.subText}
              />
            </View>
            <TouchableOpacity className="h-10 w-10 items-center justify-center">
              <Ionicons
                name="notifications-outline"
                size={22}
                color={theme.colors.text}
              />
            </TouchableOpacity>
          </View>
        )}

        <View className="mt-[10px] flex-row justify-between">
          {calendarDays.map((item, index) => {
            const isActive = item.isToday;

            return (
              <View
                key={index}
                className="h-[75px] w-12 items-center justify-center rounded-xl border"
                style={{
                  backgroundColor: isActive ? 'black' : theme.colors.background,
                  borderColor: isActive ? 'black' : theme.colors.border,
                }}
              >
                <CalText style={{ color: isActive ? 'white' : theme.colors.text }}>
                  {item.dayName}
                </CalText>
                <CalTextNum style={{ color: isActive ? 'white' : theme.colors.text }}>
                  {item.dayNum}
                </CalTextNum>
                <CalText style={{ color: isActive ? 'white' : theme.colors.text }}>
                  {item.month}
                </CalText>
              </View>
            );
          })}
        </View>

        <View className="my-5 flex-row justify-around">
          <Options style={{ backgroundColor: 'black', color: 'white', borderColor: 'black' }}>
            All
          </Options>
          <Options className="text-xl font-bold text-black">Important</Options>
          <Options>Lecture Notes</Options>
          <Options>To-do Lists</Options>
        </View>

        <ScrollView contentContainerClassName="flex-row flex-wrap justify-between pb-[100px]">
          {notes.map(item => {
            const isChecked = selectedNoteIds.includes(item.id);

            return (
              <TouchableOpacity
                key={item.id}
                className={`mb-[15px] h-[160px] w-[48%] rounded-[20px] p-[15px] ${
                  isChecked ? 'border-2 border-[#6C63FF]' : ''
                }`}
                style={[
                  { backgroundColor: item.color || '#E0E7F4' },
                  { elevation: 3 },
                ]}
                onPress={() => handleCardPress(item)}
                onLongPress={() => handleCardLongPress(item)}
                delayLongPress={450}
              >
                <View className="mb-[5px] flex-row items-center justify-between">
                  {renderSmartTitle(item)}

                  {isSelectionMode && (
                    <Ionicons
                      name={isChecked ? 'checkmark-circle' : 'radio-button-off'}
                      size={22}
                      color={isChecked ? '#6C63FF' : '#999'}
                    />
                  )}
                </View>

                <Text className="text-[11px] leading-4 text-[#444]" numberOfLines={6}>
                  {item.text}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {!isSelectionMode && (
          <TouchableOpacity
            className="absolute bottom-[30px] right-5 h-[60px] w-[60px] items-center justify-center rounded-full bg-black/80"
            style={{ elevation: 8 }}
            onPress={() => navigation.navigate('AddNote')}
          >
            <Text className="text-[35px] font-light text-white">+</Text>
          </TouchableOpacity>
        )}

        {isSelectionMode && (
          <View
            className="absolute -bottom-5 -left-[10px] -right-[10px] h-[75px] flex-row items-center justify-around rounded-t-[20px] pb-[10px]"
            style={[{ backgroundColor: theme.colors.surface }, { elevation: 15 }]}
          >
            <TouchableOpacity className="flex-1 items-center justify-center">
              <Ionicons name="eye-off-outline" size={22} color={theme.colors.text} />
              <Text className="mt-1 text-[11px] font-medium" style={{ color: theme.colors.text }}>
                Hide
              </Text>
            </TouchableOpacity>

            <TouchableOpacity className="flex-1 items-center justify-center">
              <Ionicons name="pin-outline" size={22} color={theme.colors.text} />
              <Text className="mt-1 text-[11px] font-medium" style={{ color: theme.colors.text }}>
                Pin
              </Text>
            </TouchableOpacity>

            <TouchableOpacity className="flex-1 items-center justify-center">
              <Ionicons
                name="folder-open-outline"
                size={22}
                color={theme.colors.text}
              />
              <Text className="mt-1 text-[11px] font-medium" style={{ color: theme.colors.text }}>
                Move to
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              className="flex-1 items-center justify-center"
              onPress={async () => {
                try {
                  await Promise.all(selectedNoteIds.map(id => deleteNote(id)));
                  setSelectedNoteIds([]);
                  setIsSelectionMode(false);
                } catch (error) {
                  console.error('Batch delete failed:', error);
                }
              }}
            >
              <Ionicons name="trash-outline" size={22} color="red" />
              <Text className="mt-1 text-[11px] font-medium text-red-600">Delete</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
}
