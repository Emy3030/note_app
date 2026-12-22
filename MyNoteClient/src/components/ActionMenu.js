import React from 'react';
import {
  View,
  StyleSheet,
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
import { Colors } from '../legacy/EditorColors';

// We pass everything as props { ... }
export default function ActionMenu({
  currentTheme,
  setCurrentTheme,
  isShareModalVisible,
  setIsShareModalVisible,
  isThemeModalVisible,
  setIsThemeModalVisible,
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
}) {
  return (
    <>
      {/* --- SHARE MENU --- */}
      {isShareModalVisible && (
        <View style={StyleSheet.absoluteFill}>
          <TouchableOpacity
            style={styles.modalOverlay}
            activeOpacity={1}
            onPress={() => setIsShareModalVisible(false)}
          >
            <TouchableWithoutFeedback onPress={e => e.stopPropagation()}>
              <View
                style={[
                  styles.shareMenu,
                  { backgroundColor: currentTheme.containerBackground },
                ]}
              >
                <Text
                  style={[styles.shareHeading, { color: currentTheme.text }]}
                >
                  Share note
                </Text>

                <TouchableOpacity
                  style={[
                    styles.shareOption,
                    { borderBottomColor: currentTheme.headerBorder },
                  ]}
                  onPress={onShareAsText}
                >
                  <Text
                    style={[
                      styles.shareOptionText,
                      { color: currentTheme.text },
                    ]}
                  >
                    Share note as text
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.shareOption,
                    { borderBottomColor: currentTheme.headerBorder },
                  ]}
                  onPress={onShareAsImage}
                >
                  <Text
                    style={[
                      styles.shareOptionText,
                      { color: currentTheme.text },
                    ]}
                  >
                    Share note as picture
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.shareOption,
                    { borderBottomColor: currentTheme.headerBorder },
                  ]}
                >
                  <Text
                    style={[
                      styles.shareOptionText,
                      { color: currentTheme.text },
                    ]}
                  >
                    Export as Markdown
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.shareOption, styles.cancelButton]}
                  onPress={() => setIsShareModalVisible(false)}
                >
                  <Text style={styles.cancelButtonText}>Cancel</Text>
                </TouchableOpacity>
              </View>
            </TouchableWithoutFeedback>
          </TouchableOpacity>
        </View>
      )}

      {/* --- THEME MENU --- */}
      <View
        style={[
          StyleSheet.absoluteFill,
          { pointerEvents: isThemeModalVisible ? 'auto' : 'none' },
        ]}
      >
        <Animated.View
          style={[
            styles.modalOverlayTheme,
            {
              opacity: slideAnim.interpolate({
                inputRange: [0, 500],
                outputRange: [1, 0],
              }),
            },
          ]}
        >
          <TouchableOpacity style={{ flex: 1 }} onPress={closeThemeMenu} />
        </Animated.View>

        <Animated.View
          style={[
            styles.themeMenu,
            {
              backgroundColor: currentTheme.containerBackground,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <TouchableWithoutFeedback>
            <View>
              <Text style={[styles.shareHeading, { color: currentTheme.text }]}>
                Select Theme
              </Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.themeScroll}
              >
                {Object.keys(Colors).map(key => (
                  <TouchableOpacity
                    key={key}
                    style={[
                      styles.themeCircle,
                      { backgroundColor: Colors[key].boxBackground },
                      currentTheme.background === Colors[key].background &&
                        styles.activeCircle,
                    ]}
                    onPress={() => setCurrentTheme(Colors[key])}
                  />
                ))}
              </ScrollView>
            </View>
          </TouchableWithoutFeedback>
        </Animated.View>
      </View>

      {isMoreModalVisible && (
        <View style={StyleSheet.absoluteFill}>
          <TouchableOpacity
            style={styles.modalOverlayTransparent}
            activeOpacity={1}
            onPress={() => setIsMoreModalVisible(false)}
          >
            <TouchableWithoutFeedback onPress={e => e.stopPropagation()}>
              <View
                style={[
                  styles.morePopUpMenu,
                  { backgroundColor: currentTheme.containerBackground },
                ]}
              >
                {/* 1. Reminder */}
                <TouchableOpacity
                  style={styles.moreOptionItem}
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
                  <Text
                    style={[
                      styles.moreOptionText,
                      { color: currentTheme.text },
                    ]}
                  >
                    Reminder
                  </Text>
                </TouchableOpacity>

                {/* 2. Hide */}
                <TouchableOpacity
                  style={styles.moreOptionItem}
                  onPress={() => setIsMoreModalVisible(false)}
                >
                  <Feather name="eye-off" size={20} color={currentTheme.text} />
                  <Text
                    style={[
                      styles.moreOptionText,
                      { color: currentTheme.text },
                    ]}
                  >
                    Hide
                  </Text>
                </TouchableOpacity>

                {/* 3. Place on Home screen */}
                <TouchableOpacity
                  style={styles.moreOptionItem}
                  onPress={() => setIsMoreModalVisible(false)}
                >
                  <MaterialCommunityIcons
                    name="home-plus-outline"
                    size={22}
                    color={currentTheme.text}
                  />
                  <Text
                    style={[
                      styles.moreOptionText,
                      { color: currentTheme.text },
                    ]}
                  >
                    Place on Home screen
                  </Text>
                </TouchableOpacity>

                <View
                  style={{
                    height: 1,
                    backgroundColor: currentTheme.headerBorder,
                    marginVertical: 5,
                  }}
                />

                {/* 4. Make a copy */}
                <TouchableOpacity
                  style={styles.moreOptionItem}
                  onPress={onMakeCopy}
                >
                  <MaterialCommunityIcons
                    name="content-copy"
                    size={20}
                    color={currentTheme.text}
                  />
                  <Text
                    style={[
                      styles.moreOptionText,
                      { color: currentTheme.text },
                    ]}
                  >
                    Make a copy
                  </Text>
                </TouchableOpacity>

                {/* 5. Move to */}
                <TouchableOpacity
                  style={styles.moreOptionItem}
                  onPress={() => setIsMoreModalVisible(false)}
                >
                  <MaterialCommunityIcons
                    name="folder-move-outline"
                    size={20}
                    color={currentTheme.text}
                  />
                  <Text
                    style={[
                      styles.moreOptionText,
                      { color: currentTheme.text },
                    ]}
                  >
                    Move to
                  </Text>
                </TouchableOpacity>

                {/* 6. Labels */}
                <TouchableOpacity
                  style={styles.moreOptionItem}
                  onPress={() => setIsMoreModalVisible(false)}
                >
                  <MaterialIcons
                    name="label-outline"
                    size={20}
                    color={currentTheme.text}
                  />
                  <Text
                    style={[
                      styles.moreOptionText,
                      { color: currentTheme.text },
                    ]}
                  >
                    Labels
                  </Text>
                </TouchableOpacity>

                <View
                  style={{
                    height: 1,
                    backgroundColor: currentTheme.headerBorder,
                    marginVertical: 5,
                  }}
                />

                {/* 7. Delete */}
                <TouchableOpacity
                  style={styles.moreOptionItem}
                  onPress={() => {
                    setIsMoreModalVisible(false);
                    onDeleteNote();
                  }}
                >
                  <Ionicons name="trash-outline" size={20} color="red" />
                  <Text style={[styles.moreOptionText, { color: 'red' }]}>
                    Delete
                  </Text>
                </TouchableOpacity>
              </View>
            </TouchableWithoutFeedback>
          </TouchableOpacity>
        </View>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0)', // 0.5 is a bit darker and looks better on colors
    justifyContent: 'flex-end',
    zIndex: 1000,
  },

  shareMenu: {
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 25,
    width: '100%',
    elevation: 20,
    zIndex: 1001,
  },
  shareHeading: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 25,
    textAlign: 'center',
    color: '#333',
  },
  shareOption: {
    paddingVertical: 15,
    borderBottomWidth: 0.5,
    borderBottomColor: '#eee',
  },
  shareOptionText: {
    fontSize: 19,
    fontWeight: '600',
    paddingLeft: 5,
    color: '#000',
  },
  cancelButton: {
    marginTop: 10,
    borderRadius: 30,
    backgroundColor: '#565555',
  },
  cancelButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#000',
  },

  modalOverlayTheme: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0)', // Dim background
    justifyContent: 'flex-end', // Pushes the menu to the bottom
    zIndex: 2000,
  },
  themeMenu: {
    position: 'absolute', // <--- Important for custom animation
    bottom: 0, // <--- Lands at the very bottom
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 25,
    width: '100%',
    elevation: 25,
    zIndex: 2001,
  },
  themeScroll: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
  },
  themeCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginHorizontal: 10,
  },
  activeCircle: {
    borderWidth: 4,
    borderColor: '#6C63FF', // Shows which color is active
  },

  modalOverlayTransparent: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0)', // Slight dimming
    zIndex: 1000,
  },
  morePopUpMenu: {
    position: 'absolute',
    top: 85,
    right: 15,
    width: 230,
    borderRadius: 12,
    paddingVertical: 5,
    elevation: 20, // Forces the shadow on Android
    zIndex: 1001,
  },
  moreOptionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
  },
  moreOptionText: {
    fontSize: 16,
    marginLeft: 15,
    fontWeight: '500',
  },
});
