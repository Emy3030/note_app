import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Feather from 'react-native-vector-icons/Feather';
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

import { UseNoteEditorReturn } from './types';

export default function AddNoteHeader({ editor }: { editor: UseNoteEditorReturn }) {
  const t = editor.currentTheme;

  return (
    <View className="h-[70px] flex-row items-center justify-between px-4 py-2" style={{ backgroundColor: t.background }}>
      <TouchableOpacity onPress={editor.handleSave}>
        <Ionicons name="arrow-back" size={26} color={t.text} />
      </TouchableOpacity>

      {editor.isFocused ? (
        <View className="flex-row items-center">
          <TouchableOpacity onPress={editor.handleUndo} disabled={!editor.canUndo} className="mr-5">
            <Feather name="corner-up-left" size={24} color={editor.canUndo ? t.text : t.inputPlaceholder} />
          </TouchableOpacity>

          <TouchableOpacity onPress={editor.handleRedo} disabled={!editor.canRedo} className="mr-5">
            <Feather name="corner-up-right" size={24} color={editor.canRedo ? t.text : t.inputPlaceholder} />
          </TouchableOpacity>

          <TouchableOpacity onPress={editor.handleSave}>
            <Feather name="check" size={24} color={t.text} />
          </TouchableOpacity>
        </View>
      ) : (
        <View className="flex-row items-center">
          <TouchableOpacity onPress={() => editor.setIsShareModalVisible(true)} className="mr-4 rounded-lg p-2">
            <SimpleLineIcons name="share-alt" size={22} color={t.text} />
          </TouchableOpacity>

          <TouchableOpacity onPress={editor.openThemeMenu} className="mr-4 rounded-lg p-2">
            <Ionicons name="shirt-outline" size={22} color={t.text} />
          </TouchableOpacity>

          <TouchableOpacity onPress={() => editor.setIsMoreModalVisible(true)} className="rounded-lg p-2">
            <MaterialCommunityIcons name="dots-vertical" size={23} color={t.text} />
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}
