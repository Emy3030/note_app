import React from 'react';
import { View, Text } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { UseNoteEditorReturn } from './types';

export default function NoteMetaRow({ editor }: { editor: UseNoteEditorReturn }) {
  const t = editor.currentTheme;

  return (
    <View className="mb-3 flex-row items-center">
      <Text className="text-xs" style={{ color: t.subText }}>
        {editor.lastUpdated.toLocaleDateString()} {editor.lastUpdated.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
      </Text>

      <View className="mx-2 h-4 w-px" style={{ backgroundColor: t.headerBorder }} />

      <Text className="text-xs" style={{ color: t.subText }}>
        {editor.text.length} characters
      </Text>

      {editor.reminderDate && (
        <View className="flex-row items-center">
          <View className="mx-2 h-4 w-px" style={{ backgroundColor: t.headerBorder }} />
          <MaterialCommunityIcons name="bell-outline" size={14} color={t.subText} />
          <Text className="ml-1 text-xs" style={{ color: t.subText }}>
            {editor.getAlarmText()}
          </Text>
        </View>
      )}
    </View>
  );
}
