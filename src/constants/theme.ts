import { Platform } from 'react-native';

export const colors = {
  paper: '#F8F5EC',
  surface: '#FFFDF7',
  ink: '#182E27',
  muted: '#4F6358',
  pine: '#163C32',
  lime: '#E5EDAA',
  border: '#DDDCD0',
} as const;

export const headingFont = Platform.select({
  ios: 'ui-serif',
  android: 'serif',
  web: 'Georgia, serif',
});

export const maxContentWidth = 640;
