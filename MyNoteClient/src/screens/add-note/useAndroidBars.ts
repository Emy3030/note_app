import { useEffect } from 'react';
import { Platform, StatusBar } from 'react-native';
import changeNavigationBarColor from 'react-native-navigation-bar-color';
import { EditorThemeColors } from '../../legacy/noteColorPalettes';

interface UseAndroidBarsParams {
  theme: EditorThemeColors;
  isThemeModalVisible: boolean;
  isShareModalVisible: boolean;
  isMoreModalVisible: boolean;
}

export default function useAndroidBars({
  theme,
  isThemeModalVisible,
  isShareModalVisible,
  isMoreModalVisible,
}: UseAndroidBarsParams) {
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [theme, isThemeModalVisible, isShareModalVisible, isMoreModalVisible]);
}
