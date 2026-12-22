export interface EditorThemeColors {
  background: string;
  boxBackground: string;
  containerBackground: string;
  text: string;
  subText: string;
  headerBorder: string;
  statusBar: 'dark-content' | 'light-content';
  inputPlaceholder: string;
}

export const Colors: Record<string, EditorThemeColors> = {
  light: {
    background: '#ffffff',
    boxBackground: '#ebe9e9',
    containerBackground: '#ebe3e3',
    text: '#1A1A1A',
    subText: '#7C7C7C',
    headerBorder: '#EEEEEE',
    statusBar: 'dark-content',
    inputPlaceholder: '#ADB5BD',
  },
  sunset: {
    background: '#FF5733',
    boxBackground: '#FF8D1A',
    containerBackground: '#E64A19',
    text: '#FFFFFF',
    subText: '#FFCCBC',
    headerBorder: '#D84315',
    statusBar: 'light-content',
    inputPlaceholder: '#FFAB91',
  },
  royal: {
    background: '#2A2A72',
    boxBackground: '#009FFD',
    containerBackground: '#1B1B4B',
    text: '#FFFFFF',
    subText: '#A0A0FF',
    headerBorder: '#1A1A3A',
    statusBar: 'light-content',
    inputPlaceholder: '#5A5A9A',
  },
  berry: {
    background: '#C2185B',
    boxBackground: '#F06292',
    containerBackground: '#880E4F',
    text: '#FFFFFF',
    subText: '#F48FB1',
    headerBorder: '#AD1457',
    statusBar: 'light-content',
    inputPlaceholder: '#F06292',
  },
  forest: {
    background: '#1B5E20',
    boxBackground: '#4CAF50',
    containerBackground: '#0D3310',
    text: '#E8F5E9',
    subText: '#A5D6A7',
    headerBorder: '#144617',
    statusBar: 'light-content',
    inputPlaceholder: '#66BB6A',
  },
  gold: {
    background: '#FFD700',
    boxBackground: '#FFEA00',
    containerBackground: '#FBC02D',
    text: '#3E2723',
    subText: '#5D4037',
    headerBorder: '#F9A825',
    statusBar: 'dark-content',
    inputPlaceholder: '#8D6E63',
  },
  purple: {
    background: '#6200EA',
    boxBackground: '#7C4DFF',
    containerBackground: '#4A00B0',
    text: '#FFFFFF',
    subText: '#B39DDB',
    headerBorder: '#311B92',
    statusBar: 'light-content',
    inputPlaceholder: '#9575CD',
  },
  ruby: {
    background: '#D50000',
    boxBackground: '#FF1744',
    containerBackground: '#9D0000',
    text: '#FFFFFF',
    subText: '#FF8A80',
    headerBorder: '#B71C1C',
    statusBar: 'light-content',
    inputPlaceholder: '#EF5350',
  },
  midnight: {
    background: '#000000',
    boxBackground: '#333333',
    containerBackground: '#1A1A1A',
    text: '#FFFFFF',
    subText: '#777777',
    headerBorder: '#222222',
    statusBar: 'light-content',
    inputPlaceholder: '#555555',
  },
};
