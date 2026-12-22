import { useEffect } from 'react';
import { Platform, StatusBar } from 'react-native';
import changeNavigationBarColor from 'react-native-navigation-bar-color';

export default function useAndroidBars({
  theme,
  isThemeModalVisible,
  isShareModalVisible,
  isMoreModalVisible,
}) {
  useEffect(() => {
    if (Platform.OS !== 'android') return;

    const applyColors = async () => {
      try {
        const barColor = isThemeModalVisible
          ? theme.containerBackground
          : theme.background;

        const darkIcons = theme.statusBar === 'dark-content';

        await changeNavigationBarColor(barColor, darkIcons, true);
        StatusBar.setBackgroundColor(theme.background);
        StatusBar.setBarStyle(theme.statusBar);
      } catch (error) {
        console.log('Bar Color Error:', error);
      }
    };

    applyColors();

    return () => {
      changeNavigationBarColor('#FFFFFF', true, true);
    };
  }, [theme, isThemeModalVisible, isShareModalVisible, isMoreModalVisible]);
}