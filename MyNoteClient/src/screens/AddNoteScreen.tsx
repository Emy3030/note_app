import React from 'react';
import { View, KeyboardAvoidingView, Platform, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import ActionMenu from '../components/ActionMenu';
import CustomAlert from '../components/CustomAlert';

import AddNoteHeader from './add-note/AddNoteHeader';
import NoteEditor from './add-note/NoteEditor';
import MainToolbar from './add-note/MainToolbar';
import FormattingToolbar from './add-note/FormattingToolbar';
import useNoteEditor from './add-note/useNoteEditor';
import useAndroidBars from './add-note/useAndroidBars';
import { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'AddNote'>;

export default function AddNoteScreen({ navigation, route }: Props) {
  const editor = useNoteEditor({ navigation, route });
  const theme = editor.currentTheme;

  useAndroidBars({
    theme,
    isThemeModalVisible: editor.isThemeModalVisible,
    isShareModalVisible: editor.isShareModalVisible,
    isMoreModalVisible: editor.isMoreModalVisible,
  });

  return (
    <View className="flex-1" style={{ backgroundColor: theme.background }}>
      <StatusBar
        barStyle={theme.statusBar}
        backgroundColor={theme.background}
      />

      <SafeAreaView
        className="flex-1"
        style={{ backgroundColor: theme.background }}
      >
        <KeyboardAvoidingView
          className="flex-1"
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
          <AddNoteHeader editor={editor} />
          <NoteEditor editor={editor} />

          {editor.isFocused && (
            <View
              className="border-t border-gray-200 bg-white py-2"
              onStartShouldSetResponder={() => true}
            >
              {editor.showFormatting ? (
                <FormattingToolbar editor={editor} />
              ) : (
                <MainToolbar editor={editor} />
              )}
            </View>
          )}
        </KeyboardAvoidingView>

        <CustomAlert
          visible={editor.isDeleteAlertVisible}
          title="Delete Notes?"
          message="Delete this note?"
          theme={theme}
          onCancel={() => editor.setIsDeleteAlertVisible(false)}
          onDelete={editor.confirmDelete}
        />
      </SafeAreaView>

      <ActionMenu
        currentTheme={theme}
        setCurrentTheme={editor.setCurrentTheme}
        isShareModalVisible={editor.isShareModalVisible}
        setIsShareModalVisible={editor.setIsShareModalVisible}
        isThemeModalVisible={editor.isThemeModalVisible}
        setIsThemeModalVisible={editor.setIsThemeModalVisible}
        isMoreModalVisible={editor.isMoreModalVisible}
        setIsMoreModalVisible={editor.setIsMoreModalVisible}
        slideAnim={editor.slideAnim}
        closeThemeMenu={editor.closeThemeMenu}
        onShareAsText={editor.onShareAsText}
        onShareAsImage={editor.onShareAsImage}
        onMakeCopy={editor.onMakeCopy}
        setShowDatePicker={editor.setShowDatePicker}
        setPickerMode={editor.setPickerMode}
        onDeleteNote={editor.handleDeleteAction}
      />
    </View>
  );
}
