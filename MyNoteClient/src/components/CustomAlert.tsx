import React from 'react';
import { Modal, View, Text, TouchableOpacity } from 'react-native';
import { EditorThemeColors } from '../legacy/noteColorPalettes';

interface CustomAlertProps {
  visible: boolean;
  title: string;
  message: string;
  onCancel: () => void;
  onDelete: () => void;
  theme: EditorThemeColors;
}

export default function CustomAlert({ visible, title, message, onCancel, onDelete, theme }: CustomAlertProps) {
  return (
    <Modal visible={visible} transparent={true} animationType="fade">
      <View className="flex-1 items-center justify-center bg-black/50">
        <View
          className="w-4/5 items-center rounded-[20px] p-[25px]"
          style={{ backgroundColor: theme.containerBackground || '#FFF', elevation: 10 }}
        >
          <Text
            className="mb-[10px] text-xl font-bold"
            style={{ color: theme.text || '#000' }}
          >
            {title}
          </Text>
          <Text className="mb-[25px] text-center text-[15px] text-[#777]">{message}</Text>

          <View className="w-full flex-row justify-between">
            <TouchableOpacity
              className="mr-[10px] flex-1 items-center rounded-xl bg-[#F0F0F0] py-3"
              onPress={onCancel}
            >
              <Text className="text-base font-bold text-[#333]">Cancel</Text>
            </TouchableOpacity>

            <TouchableOpacity
              className="ml-[10px] flex-1 items-center rounded-xl bg-[#FF3B30] py-3"
              onPress={onDelete}
            >
              <Text className="text-base font-bold text-white">Delete</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}
