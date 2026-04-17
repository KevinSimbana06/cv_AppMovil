/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from 'react-native';

export const EPNPalette = {
  primary: '#001A35',
  secondary: '#F56954',
  accent: '#5A6E82',
  background: '#FFFFFF',
  surface: '#FFFFFF',
  textPrimary: '#000000',
  textOnPrimary: '#FFFFFF',
  error: '#F56954',
} as const;

export const Colors = {
  light: {
    text: EPNPalette.textPrimary,
    background: EPNPalette.background,
    tint: EPNPalette.primary,
    icon: EPNPalette.accent,
    tabIconDefault: EPNPalette.accent,
    tabIconSelected: EPNPalette.primary,
  },
  dark: {
    text: EPNPalette.textPrimary,
    background: EPNPalette.background,
    tint: EPNPalette.primary,
    icon: EPNPalette.accent,
    tabIconDefault: EPNPalette.accent,
    tabIconSelected: EPNPalette.primary,
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
