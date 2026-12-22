import React from 'react';
import {
  View,
  TouchableOpacity,
  Text,
  ScrollView,
  TouchableWithoutFeedback,
  Animated,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Feather from 'react-native-vector-icons/Feather';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { Colors, EditorThemeColors } from '../legacy/noteColorPalettes';
import { PickerMode } from '../screens/add-note/types';

interface ActionMenuProps {
  currentTheme: EditorThemeColors;
  setCurrentTheme: (theme: EditorThemeColors) => void;
  isShareModalVisible: boolean;
  setIsShareModalVisible: (visible: boolean) => void;
  isThemeModalVisible: boolean;
  setIsThemeModalVisible: (visible: boolean) => void;
  isMoreModalVisible: boolean;
  setIsMoreModalVisible: (visible: boolean) => void;
  slideAnim: Animated.Value;
  closeThemeMenu: () => void;
  onShareAsText: () => void;
  onShareAsImage: () => void;
  onMakeCopy: () => void;
  setShowDatePicker: (visible: boolean) => void;
  setPickerMode: (mode: PickerMode) => void;
  onDeleteNote: () => void;
}

// We pass everything as props { ... }
export default function ActionMenu({
  currentTheme,
  setCurrentTheme,
  isShareModalVisible,
  setIsShareModalVisible,
  isThemeModalVisible,
  isMoreModalVisible,
  setIsMoreModalVisible,
  slideAnim,
  closeThemeMenu,
  onShareAsText,
  onShareAsImage,
  onMakeCopy,
  setShowDatePicker,
  setPickerMode,
  onDeleteNote,
}: ActionMenuProps) {
  return (
    <>
      {/* --- SHARE MENU --- */}
      {isShareModalVisible && (
        <View className="absolute inset-0">
          <TouchableOpacity
            className="z-[1000] flex-1 justify-end bg-transparent"
            activeOpacity={1}
            onPress={() => setIsShareModalVisible(false)}
          >
            <TouchableWithoutFeedback onPress={e => e.stopPropagation()}>
              <View
                className="z-[1001] w-full rounded-t-[30px] p-[25px]"
                style={{ backgroundColor: currentTheme.containerBackground, elevation: 20 }}
              >
                <Text
                  className="mb-[25px] text-center text-xl font-bold"
                  style={{ color: currentTheme.text }}
                >
                  Share note
                </Text>

                <TouchableOpacity
                  className="border-b-[0.5px] py-[15px]"
                  style={{ borderBottomColor: currentTheme.headerBorder }}
                  onPress={onShareAsText}
                >
                  <Text
                    className="pl-[5px] text-[19px] font-semibold"
                    style={{ color: currentTheme.text }}
                  >
                    Share note as text
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  className="border-b-[0.5px] py-[15px]"
                  style={{ borderBottomColor: currentTheme.headerBorder }}
                  onPress={onShareAsImage}
                >
                  <Text
                    className="pl-[5px] text-[19px] font-semibold"
                    style={{ color: currentTheme.text }}
                  >
                    Share note as picture
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  className="border-b-[0.5px] py-[15px]"
                  style={{ borderBottomColor: currentTheme.headerBorder }}
                >
                  <Text
                    className="pl-[5px] text-[19px] font-semibold"
                    style={{ color: currentTheme.text }}
                  >
                    Export as Markdown
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  className="mt-[10px] rounded-full bg-[#565555] py-[15px]"
                  onPress={() => setIsShareModalVisible(false)}
                >
                  <Text className="text-center text-lg font-bold text-black">Cancel</Text>
                </TouchableOpacity>
              </View>
            </TouchableWithoutFeedback>
          </TouchableOpacity>
        </View>
      )}

      {/* --- THEME MENU --- */}
      <View
        className="absolute inset-0"
        pointerEvents={isThemeModalVisible ? 'auto' : 'none'}
      >
        <Animated.View
          className="z-[2000] flex-1 justify-end bg-transparent"
          style={{
            opacity: slideAnim.interpolate({
              inputRange: [0, 500],
              outputRange: [1, 0],
            }),
          }}
        >
          <TouchableOpacity className="flex-1" onPress={closeThemeMenu} />
        </Animated.View>

        <Animated.View
          className="absolute bottom-0 z-[2001] w-full rounded-t-[30px] p-[25px]"
          style={{
            backgroundColor: currentTheme.containerBackground,
            elevation: 25,
            transform: [{ translateY: slideAnim }],
          }}
        >
          <TouchableWithoutFeedback>
            <View>
              <Text
                className="mb-[25px] text-center text-xl font-bold"
                style={{ color: currentTheme.text }}
              >
                Select Theme
              </Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerClassName="flex-row items-center py-[15px]"
              >
                {Object.keys(Colors).map(key => (
                  <TouchableOpacity
                    key={key}
                    className={`mx-[10px] h-[60px] w-[60px] rounded-full ${
                      currentTheme.background === Colors[key].background
                        ? 'border-4 border-[#6C63FF]'
                        : ''
                    }`}
                    style={{ backgroundColor: Colors[key].boxBackground }}
                    onPress={() => setCurrentTheme(Colors[key])}
                  />
                ))}
              </ScrollView>
            </View>
          </TouchableWithoutFeedback>
        </Animated.View>
      </View>

      {isMoreModalVisible && (
        <View className="absolute inset-0">
          <TouchableOpacity
            className="z-[1000] flex-1 bg-transparent"
            activeOpacity={1}
            onPress={() => setIsMoreModalVisible(false)}
          >
            <TouchableWithoutFeedback onPress={e => e.stopPropagation()}>
              <View
                className="absolute right-[15px] top-[85px] z-[1001] w-[230px] rounded-xl py-[5px]"
                style={{ backgroundColor: currentTheme.containerBackground, elevation: 20 }}
              >
                {/* 1. Reminder */}
                <TouchableOpacity
                  className="flex-row items-center px-5 py-3"
                  onPress={() => {
                    setIsMoreModalVisible(false);
                    setPickerMode('date');
                    setShowDatePicker(true);
                  }}
                >
                  <Ionicons
                    name="notifications-outline"
                    size={20}
                    color={currentTheme.text}
                  />
                  <Text className="ml-[15px] text-base font-medium" style={{ color: currentTheme.text }}>
                    Reminder
                  </Text>
                </TouchableOpacity>

                {/* 2. Hide */}
                <TouchableOpacity
                  className="flex-row items-center px-5 py-3"
                  onPress={() => setIsMoreModalVisible(false)}
                >
                  <Feather name="eye-off" size={20} color={currentTheme.text} />
                  <Text className="ml-[15px] text-base font-medium" style={{ color: currentTheme.text }}>
                    Hide
                  </Text>
                </TouchableOpacity>

                {/* 3. Place on Home screen */}
                <TouchableOpacity
                  className="flex-row items-center px-5 py-3"
                  onPress={() => setIsMoreModalVisible(false)}
                >
                  <MaterialCommunityIcons
                    name="home-plus-outline"
                    size={22}
                    color={currentTheme.text}
                  />
                  <Text className="ml-[15px] text-base font-medium" style={{ color: currentTheme.text }}>
                    Place on Home screen
                  </Text>
                </TouchableOpacity>

                <View className="my-[5px] h-px" style={{ backgroundColor: currentTheme.headerBorder }} />

                {/* 4. Make a copy */}
                <TouchableOpacity className="flex-row items-center px-5 py-3" onPress={onMakeCopy}>
                  <MaterialCommunityIcons
                    name="content-copy"
                    size={20}
                    color={currentTheme.text}
                  />
                  <Text className="ml-[15px] text-base font-medium" style={{ color: currentTheme.text }}>
                    Make a copy
                  </Text>
                </TouchableOpacity>

                {/* 5. Move to */}
                <TouchableOpacity
                  className="flex-row items-center px-5 py-3"
                  onPress={() => setIsMoreModalVisible(false)}
                >
                  <MaterialCommunityIcons
                    name="folder-move-outline"
                    size={20}
                    color={currentTheme.text}
                  />
                  <Text className="ml-[15px] text-base font-medium" style={{ color: currentTheme.text }}>
                    Move to
                  </Text>
                </TouchableOpacity>

                {/* 6. Labels */}
                <TouchableOpacity
                  className="flex-row items-center px-5 py-3"
                  onPress={() => setIsMoreModalVisible(false)}
                >
                  <MaterialIcons name="label-outline" size={20} color={currentTheme.text} />
                  <Text className="ml-[15px] text-base font-medium" style={{ color: currentTheme.text }}>
                    Labels
                  </Text>
                </TouchableOpacity>

                <View className="my-[5px] h-px" style={{ backgroundColor: currentTheme.headerBorder }} />

                {/* 7. Delete */}
                <TouchableOpacity
                  className="flex-row items-center px-5 py-3"
                  onPress={() => {
                    setIsMoreModalVisible(false);
                    onDeleteNote();
                  }}
                >
                  <Ionicons name="trash-outline" size={20} color="red" />
                  <Text className="ml-[15px] text-base font-medium text-red-600">Delete</Text>
                </TouchableOpacity>
              </View>
            </TouchableWithoutFeedback>
          </TouchableOpacity>
        </View>
      )}
    </>
  );
}
