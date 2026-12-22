import React from 'react';
import { View, TextInput, Pressable } from 'react-native';
import ViewShot from 'react-native-view-shot';
import { RichEditor } from 'react-native-pell-rich-editor';
import NoteMetaRow from './NoteMetaRow';
import { UseNoteEditorReturn } from './types';

export default function NoteEditor({ editor }: { editor: UseNoteEditorReturn }) {
  const t = editor.currentTheme;

  return (
    <ViewShot
      ref={editor.viewShotRef}
      options={{ format: 'jpg', quality: 0.9 }}
      style={{ flex: 1 }}
    >
      <Pressable
        className="flex-1"
        style={{ backgroundColor: t.background }}
        onPress={editor.dismissAll}
      >
        <View
          className="flex-1 px-5"
          style={{ backgroundColor: t.background }}
        >
          <View onStartShouldSetResponder={() => true}>
            <TextInput
              className="mb-3 text-[22px] font-semibold"
              style={{ color: t.text }}
              placeholder="Title"
              placeholderTextColor={t.inputPlaceholder}
              value={editor.title}
              onChangeText={editor.setTitle}
              onFocus={() => {
                editor.setIsFocused(false);
                editor.setShowFormatting(false);
              }}
            />
          </View>

          <NoteMetaRow editor={editor} />

          <View className="flex-1" onStartShouldSetResponder={() => true}>
            <RichEditor
              ref={editor.richTextRef}
              initialContentHTML={editor.text}
              placeholder="Start typing..."
              onChange={editor.handleTextChange}
              onFocus={() => editor.setIsFocused(true)}
              editorStyle={{
                backgroundColor: t.background,
                color: t.text,
                placeholderColor: t.inputPlaceholder,
                contentCSSText: `
                  font-size: 16px;
                  line-height: 24px;
                  min-height: 100%;
                `,
              }}
              style={{ flex: 1, backgroundColor: t.background }}
            />
          </View>
        </View>
      </Pressable>
    </ViewShot>
  );
}
