import React, { ReactNode } from 'react';
import { View, TouchableOpacity } from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { UseNoteEditorReturn } from './types';

function ToolButton({ children, onPress }: { children: ReactNode; onPress: () => void }) {
  return (
    <TouchableOpacity
      className="items-center justify-center px-4 py-2"
      activeOpacity={0.7}
      onPress={onPress}
    >
      {children}
    </TouchableOpacity>
  );
}

export default function MainToolbar({ editor }: { editor: UseNoteEditorReturn }) {
  const focusEditor = () => {
    setTimeout(() => {
      editor.richTextRef.current?.focusContentEditor();
    }, 50);
  };

  return (
    <View
      className="w-full flex-row items-center justify-around bg-white"
      onStartShouldSetResponder={() => true}
    >
      <ToolButton onPress={focusEditor}>
        <MaterialIcons name="mic-none" size={26} color="#555" />
      </ToolButton>

      <ToolButton onPress={focusEditor}>
        <Feather name="image" size={26} color="#555" />
      </ToolButton>

      <ToolButton onPress={focusEditor}>
        <MaterialCommunityIcons name="draw" size={26} color="#555" />
      </ToolButton>

      <ToolButton
        onPress={() => {
          editor.richTextRef.current?.insertHTML('<ul><li></li></ul>');
          focusEditor();
        }}
      >
        <MaterialCommunityIcons
          name="checkbox-marked-outline"
          size={26}
          color="#555"
        />
      </ToolButton>

      <ToolButton
        onPress={() => {
          editor.setShowFormatting(true);
          focusEditor();
        }}
      >
        <MaterialIcons name="format-color-text" size={26} color="#555" />
      </ToolButton>
    </View>
  );
}
