import React, { useState } from 'react'; // Added React import
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  useColorScheme, // Added for theming
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { StatusBar } from 'react-native';

import { useNotes } from '../context/NoteContext';

// Professional Theme Object for HomeScreen
const Themes = {
  light: {
    background: '#FFFFFF',
    text: '#000000',
    subText: '#7C7C7C',
    searchBar: '#E8E8E8',
    cardBorder: '#D9D9D9',
    calendarText: '#000000',
  },
  dark: {
    background: '#121212',
    text: '#FFFFFF',
    subText: '#AAAAAA',
    searchBar: '#2C2C2C',
    cardBorder: '#333333',
    calendarText: '#FFFFFF',
  },
};

export default function HomeScreen({ navigation }) {
  const { notes, deleteNote } = useNotes(); // Get notes from the "Cloud"
  // 📁 Drop these states near the top of your HomeScreen component function block:
  const [isSelectionMode, setIsSelectionMode] = useState(false);
  const [selectedNoteIds, setSelectedNoteIds] = useState([]); // Stores the list of checked IDs

  const scheme = useColorScheme() || 'light';
  const theme = Themes[scheme];

  const getDaysArray = () => {
    const days = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date();
      date.setDate(date.getDate() + i);
      days.push({
        dayName: date.toLocaleDateString('en-US', { weekday: 'short' }), // e.g., "Tue"
        dayNum: date.getDate(), // e.g., 20
        month: date.toLocaleDateString('en-US', { month: 'short' }), // e.g., "Apr"
        isToday: i === 0, // The first item is always today
      });
    }
    return days;
  };

  const calendarDays = getDaysArray();

  // 🌟 1. Add this smart layout helper function at the top of your HomeScreen component block:
  const renderSmartTitle = item => {
    if (item.isAutoTitled) {
      // 🧠 SMART LAYOUT CELL WORD REDUCER
      // If the 4 words are too long for a single row, we slice it down to 3 or 2 words on the fly!
      let words = item.title.split(' ');
      let displayTitle = item.title;

      // If the 4 words combined are longer than 22 characters, it will cause overflow.
      // We safely chop it down to 3 words or 2 words to make sure it fits perfectly with NO dots.
      if (item.title.length > 22) {
        if (words.length >= 4) {
          displayTitle = words.slice(0, 3).join(' '); // Try 3 words
        }
        if (displayTitle.length > 22 && words.length >= 3) {
          displayTitle = words.slice(0, 2).join(' '); // Try 2 words if still too long
        }
      }

      return (
        <Text
          style={[styles.noteTitle, { color: item.textColor || '#000' }]}
          numberOfLines={1}
          ellipsizeMode="clip" // 🌟 "clip" cuts the text cleanly at the layout wall with ZERO dots!
        >
          {displayTitle}
        </Text>
      );
    } else {
      // If the user typed a custom title, keep your original trailing dot layout rule!
      return (
        <Text
          style={[styles.noteTitle, { color: item.textColor || '#000' }]}
          numberOfLines={1}
          ellipsizeMode="tail" // 🌟 Slaps a trailing dot (...) at the end if custom title overflows
        >
          {item.title || 'Untitled'}
        </Text>
      );
    }
  };

  // 🔘 Check / Uncheck Card Handler
  const toggleSelectNote = id => {
    setSelectedNoteIds(prevSelected => {
      if (prevSelected.includes(id)) {
        const updated = prevSelected.filter(noteId => noteId !== id);
        if (updated.length === 0) setIsSelectionMode(false); // Turn off selection mode if none are left
        return updated;
      } else {
        return [...prevSelected, id];
      }
    });
  };

  // 🖱️ Short Press Behavior
  const handleCardPress = item => {
    if (isSelectionMode) {
      toggleSelectNote(item.id);
    } else {
      navigation.navigate('AddNote', { existingNote: item });
    }
  };

  // 🛑 Long Press Behavior
  const handleCardLongPress = item => {
    if (!isSelectionMode) {
      setIsSelectionMode(true);
      setSelectedNoteIds([item.id]); // Automatically checks the held card
    }
  };

  // 🎛️ Select All Toggler
  const handleSelectAll = () => {
    if (selectedNoteIds.length === notes.length) {
      setSelectedNoteIds([]);
      setIsSelectionMode(false);
    } else {
      const allIds = notes.map(note => note.id);
      setSelectedNoteIds(allIds);
    }
  };

  // Helper components moved inside to use the 'theme' variable
  function CalText({ children, style }) {
    return (
      <Text style={[styles.calText, { color: theme.calendarText }, style]}>
        {children}
      </Text>
    );
  }

  function CalTextNum({ children, style }) {
    return (
      <Text style={[styles.calTextNum, { color: theme.calendarText }, style]}>
        {children}
      </Text>
    );
  }

  function Options({ children, style, className  }) {
    return (
      <Text 
        className={className}
        style={[styles.noteOptionsNav, style]}>
        {children}
      </Text>
    );
  }

  return (
    <View style={[styles.root, { backgroundColor: theme.background }]}>
      {/* Dynamic StatusBar */}
      <StatusBar
        barStyle={scheme === 'dark' ? 'light-content' : 'dark-content'}
        backgroundColor={theme.background}
      />

      <View style={[styles.container, { backgroundColor: theme.background }]}>
        {/* 🔄 CONDITIONAL TOP HEADER SWAP */}
        {isSelectionMode ? (
          <View style={styles.actionHeader}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <TouchableOpacity
                onPress={() => {
                  setIsSelectionMode(false);
                  setSelectedNoteIds([]);
                }}
              >
                <Ionicons name="close" size={26} color={theme.text} />
              </TouchableOpacity>
              <Text style={[styles.selectionCount, { color: theme.text }]}>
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
                color="#6C63FF"
              />
            </TouchableOpacity>
          </View>
        ) : (
          /* Your Original Search Top Bar Code */
          <View style={styles.topBar}>
            <View
              style={[
                styles.searchContainer,
                { backgroundColor: theme.searchBar },
              ]}
            >
              <Ionicons name="search" size={16} color={theme.subText} />
              <TextInput
                placeholder="Search for notes"
                style={[styles.searchInput, { color: theme.text }]}
                placeholderTextColor={theme.subText}
              />
            </View>
            <TouchableOpacity style={styles.notificationBtn}>
              <Ionicons
                name="notifications-outline"
                size={22}
                color={theme.text}
              />
            </TouchableOpacity>
          </View>
        )}

        {/* Calendar Row */}
        <View style={styles.calender}>
          {calendarDays.map((item, index) => {
            // Define if this specific box is the "Active" (Today) box
            const isActive = item.isToday;

            return (
              <View
                key={index}
                style={[
                  styles.calenderDates,
                  {
                    // If active, use black; otherwise use theme border/background
                    backgroundColor: isActive ? 'black' : theme.background,
                    borderColor: isActive ? 'black' : theme.cardBorder,
                  },
                ]}
              >
                <CalText
                  style={{ color: isActive ? 'white' : theme.calendarText }}
                >
                  {item.dayName}
                </CalText>
                <CalTextNum
                  style={{ color: isActive ? 'white' : theme.calendarText }}
                >
                  {item.dayNum}
                </CalTextNum>
                <CalText
                  style={{ color: isActive ? 'white' : theme.calendarText }}
                >
                  {item.month}
                </CalText>
              </View>
            );
          })}
        </View>

        {/* Categories */}
        <View style={styles.noteOptions}>
          <Options 
            style={{
              backgroundColor: 'black',
              color: 'white',
              borderColor: 'black',
            }}
          >
            All
          </Options>
          <Options className="text-xl font-bold text-black">Important</Options>
          <Options>Lecture Notes</Options>
          <Options>To-do Lists</Options>
        </View>

        <ScrollView contentContainerStyle={styles.boxForNotes}>
          {notes.map(item => {
            const isChecked = selectedNoteIds.includes(item.id);

            return (
              <TouchableOpacity
                key={item.id}
                style={[
                  styles.noteBox,
                  { backgroundColor: item.color || '#E0E7F4' },
                  isChecked && styles.selectedNoteBoxBorder, // Highlights checked boxes
                ]}
                onPress={() => handleCardPress(item)}
                onLongPress={() => handleCardLongPress(item)}
                delayLongPress={450}
              >
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: 5,
                  }}
                >
                  {renderSmartTitle(item)}

                  {/* 🔘 CHECKBOX OVERLAY CIRCLE */}
                  {isSelectionMode && (
                    <Ionicons
                      name={isChecked ? 'checkmark-circle' : 'radio-button-off'}
                      size={22}
                      color={isChecked ? '#6C63FF' : '#999'}
                    />
                  )}
                </View>

                <Text
                  style={[
                    styles.notePreview,
                    { color: item.textColor || '#444' },
                  ]}
                  numberOfLines={6}
                >
                  {item.text}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Floating Action Button */}
        {/* Floating Action Button */}
        {!isSelectionMode && (
          <TouchableOpacity
            style={styles.fab}
            onPress={() => navigation.navigate('AddNote')}
          >
            <Text style={styles.fabText}>+</Text>
          </TouchableOpacity>
        )}

        {/* 🧰 BOTTOM MULTI-SELECT OPERATION ACTION TOOLBAR */}
        {isSelectionMode && (
          <View
            style={[
              styles.bottomActionBar,
              { backgroundColor: theme.searchBar },
            ]}
          >
            <TouchableOpacity style={styles.actionItem}>
              <Ionicons name="eye-off-outline" size={22} color={theme.text} />
              <Text style={[styles.actionText, { color: theme.text }]}>
                Hide
              </Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionItem}>
              <Ionicons name="pin-outline" size={22} color={theme.text} />
              <Text style={[styles.actionText, { color: theme.text }]}>
                Pin
              </Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionItem}>
              <Ionicons
                name="folder-open-outline"
                size={22}
                color={theme.text}
              />
              <Text style={[styles.actionText, { color: theme.text }]}>
                Move to
              </Text>
            </TouchableOpacity>

            {/* ❌ BATCH ACTION DELETE BUTTON */}
            <TouchableOpacity
              style={styles.actionItem}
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
              <Text style={[styles.actionText, { color: 'red' }]}>Delete</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  container: { flex: 1, padding: 20 },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 30,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
  },
  fabText: { color: 'white', fontSize: 35, fontWeight: '300' },
  topBar: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 50,
    paddingHorizontal: 15,
    height: 40,
    marginRight: 10,
  },
  searchInput: { flex: 1, marginLeft: 10, fontSize: 13 },
  notificationBtn: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  calender: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  calenderDates: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 75,
    width: 48,
    borderWidth: 1,
    borderRadius: 12,
  },
  calText: { fontSize: 10 },
  calTextNum: { fontSize: 15, fontWeight: 'bold' },
  noteOptions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 20,
  },
  noteOptionsNav: {
    fontSize: 12,
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 5,
    paddingHorizontal: 12,
    borderColor: '#eee',
  },
  boxForNotes: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingBottom: 100, // Space for the FAB button
  },
  noteBox: {
    width: '48%', // Leaves a small gap in the middle
    height: 160,
    borderRadius: 20,
    padding: 15,
    marginBottom: 15,
    elevation: 3,
  },
  noteTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 5 },
  notePreview: { fontSize: 11, color: '#444', lineHeight: 16 },
  actionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    marginBottom: 10,
    height: 40,
  },
  selectionCount: {
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 15,
  },
  selectedNoteBoxBorder: {
    borderWidth: 2,
    borderColor: '#6C63FF',
  },
  bottomActionBar: {
    position: 'absolute',
    bottom: -20, // aligns perfectly with your view containers edge padding
    left: -10,
    right: -10,
    height: 75,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    elevation: 15,
    paddingBottom: 10,
  },
  actionItem: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  actionText: {
    fontSize: 11,
    marginTop: 4,
    fontWeight: '500',
  },
});
