import React, { ReactNode } from 'react';
import { View, TouchableOpacity, ScrollView, Text } from 'react-native';
import { actions } from 'react-native-pell-rich-editor';
import Feather from 'react-native-vector-icons/Feather';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { UseNoteEditorReturn } from './types';

function ToolButton({ children, onPress }: { children: ReactNode; onPress: () => void }) {
  return (
    <TouchableOpacity
      className="h-11 w-11 items-center justify-center"
      activeOpacity={0.7}
      onPress={onPress}
    >
      {children}
    </TouchableOpacity>
  );
}

export default function FormattingToolbar({ editor }: { editor: UseNoteEditorReturn }) {
  const iconColor = '#555555';

  const focusEditor = () => {
    setTimeout(() => {
      editor.richTextRef.current?.focusContentEditor();
    }, 50);
  };

  const runAction = (action: string) => {
    const richEditor = editor.richTextRef.current;
    if (!richEditor) return;

    richEditor.sendAction(action, 'result');
    focusEditor();
  };

  const runCommand = (command: string) => {
    const richEditor = editor.richTextRef.current;
    if (!richEditor) return;

    richEditor.commandDOM(command);
    focusEditor();
  };

  const alignText = (alignment: string) => {
    runCommand(`document.execCommand('${alignment}', false, null);`);
  };

  return (
    <View
      className="flex-row items-center border-t border-gray-200 bg-white"
      onStartShouldSetResponder={() => true}
    >
      <ScrollView
        horizontal
        keyboardShouldPersistTaps="always"
        showsHorizontalScrollIndicator={false}
        contentContainerClassName="items-center px-2"
      >
        <ToolButton onPress={() => runAction(actions.setBold)}>
          <Feather name="bold" size={23} color={iconColor} />
        </ToolButton>

        <ToolButton onPress={() => runAction(actions.setItalic)}>
          <Feather name="italic" size={23} color={iconColor} />
        </ToolButton>

        <ToolButton onPress={() => runAction(actions.setUnderline)}>
          <Feather name="underline" size={23} color={iconColor} />
        </ToolButton>

        <ToolButton onPress={() => runAction(actions.heading1)}>
          <MaterialCommunityIcons
            name="format-header-1"
            size={28}
            color={iconColor}
          />
        </ToolButton>

        <ToolButton onPress={() => runAction(actions.heading2)}>
          <MaterialCommunityIcons
            name="format-header-2"
            size={28}
            color={iconColor}
          />
        </ToolButton>

        <ToolButton onPress={() => runAction(actions.insertBulletsList)}>
          <Feather name="list" size={24} color={iconColor} />
        </ToolButton>

        <ToolButton onPress={() => runAction(actions.insertOrderedList)}>
          <MaterialIcons
            name="format-list-numbered"
            size={25}
            color={iconColor}
          />
        </ToolButton>

        <ToolButton onPress={() => alignText('justifyLeft')}>
          <MaterialIcons
            name="format-align-left"
            size={25}
            color={iconColor}
          />
        </ToolButton>

        <ToolButton onPress={() => alignText('justifyCenter')}>
          <MaterialIcons
            name="format-align-center"
            size={25}
            color={iconColor}
          />
        </ToolButton>

        <ToolButton onPress={() => alignText('justifyRight')}>
          <MaterialIcons
            name="format-align-right"
            size={25}
            color={iconColor}
          />
        </ToolButton>

        <ToolButton onPress={() => runAction(actions.undo)}>
          <Feather name="corner-up-left" size={23} color={iconColor} />
        </ToolButton>

        <ToolButton onPress={() => runAction(actions.redo)}>
          <Feather name="corner-up-right" size={23} color={iconColor} />
        </ToolButton>

        <ToolButton onPress={() => runAction(actions.removeFormat)}>
          <Text className="text-sm font-bold text-gray-700">Tx</Text>
        </ToolButton>
      </ScrollView>

      <View className="border-l border-gray-200 bg-white">
        <ToolButton
          onPress={() => {
            editor.setShowFormatting(false);
            focusEditor();
          }}
        >
          <AntDesign name="close" size={28} color={iconColor} />
        </ToolButton>
      </View>
    </View>
  );
}
