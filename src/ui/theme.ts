import { useColorScheme } from 'react-native';

const light = {
  bg: '#FBF7F2',
  card: '#FFFFFF',
  text: '#1D1712',
  textSecondary: '#7A6E63',
  accent: '#D9772B',
  separator: '#E6DDD3',
};

const dark: typeof light = {
  bg: '#14100C',
  card: '#1F1914',
  text: '#F5EEE6',
  textSecondary: '#A89B8E',
  accent: '#F0913F',
  separator: '#3A3027',
};

export type Colors = typeof light;

export function useColors(): Colors {
  return useColorScheme() === 'dark' ? dark : light;
}
