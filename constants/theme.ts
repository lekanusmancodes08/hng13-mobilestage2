/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from 'react-native';

const tintColorLight = '#0a7ea4';
const tintColorDark = '#fff';
 
// Theme Configuration
// export const themes = {
//   light: {
//     bg: '#F8F6FF', // soft lavender white
//     cardBg: '#FFFFFF',
//     primary: '#6D28D9', // vibrant royal purple
//     primaryDark: '#4C1D95', // deep, rich purple
//     primaryGradient: 'linear-gradient(135deg, #8B5CF6, #4C1D95)', // smooth purple blend
//     text: '#1E1B4B', // near-navy text for contrast
//     textSecondary: '#5B5F78', // soft slate-purple
//     border: '#E2E0EF', // subtle purple-gray border
//     correct: '#10B981', // mint green (keeps freshness)
//     incorrect: '#EF4444', // warm red
//     unanswered: '#F59E0B', // golden accent
//     shadow: '#0000001A',// soft translucent shadow
//     surface: '#ebe0eed7'
//   },

//   dark: {
//     bg: '#210e3fff', // true deep indigo-purple background
//     cardBg: '#1A0E3F', // slightly lighter purple for card surfaces
//     primary: '#A78BFA', // bright lavender highlight
//     primaryDark: '#7C3AED', // strong mid-tone purple
//     primaryGradient: 'linear-gradient(135deg, #7C3AED, #4C1D95)', // glowing violet gradient
//     text: '#F4F3FF', // soft white-violet for comfortable contrast
//     textSecondary: '#C7C4E9', // muted lavender-gray
//     border: '#2C2155', // subtle border that blends in dark mode
//     correct: '#34D399',
//     incorrect: '#F87171',
//     unanswered: '#FBBF24',
//     shadow: '#00000066', // slightly stronger for depth
//     surface: '#636886ff'

//   }
// };


// ==================== THEME ====================
// // Theme Configuration
// export const themes = {
//   light: {
//     bg: '#FDFBF9',           // soft off-white background
//     card: '#faeadeff',         // pure white cards for clarity
//     text: '#db7b2dff',         // dark slate for easy reading
//     textLight: '#64748B',    // muted blue-gray for secondary text
//     border: '#E2E8F0',       // subtle border color
//     primary: '#F97316',      // vibrant orange (energy & action)
//     primaryDark: '#EA580C',  // darker orange for hover/contrast
//     success: '#10B981',      // emerald green (positive actions)
//     warning: '#F59E0B',      // amber (alerts, low stock)
//     danger: '#DC2626',       // red (errors)
//     surface: '#F8FAFC',      // slightly cooler tone for sections
//     shadow: '#00000012',     // soft shadow
//   },

//   dark: {
//     bg: '#1E1E1E',           // deep neutral gray background
//     card: '#2A2A2A',         // card surface slightly lighter
//     text: '#F9FAFB',         // off-white text
//     textLight: '#D1D5DB',    // softer gray text
//     border: '#3F3F46',       // subtle dark border
//     primary: '#FB923C',      // warm orange highlight
//     primaryDark: '#EA580C',  // rich burnt orange
//     success: '#34D399',      // green for success indicators
//     warning: '#FBBF24',      // amber warning
//     danger: '#F87171',       // lighter red tone
//     surface: '#1F2937',      // neutral layer for contrast
//     shadow: '#00000066',     // deeper shadow for depth
//   },
// };
export const themes = {
  light: {
    bg: '#FFFFFF',           // pure white background
    card: '#F8F9FD',         // faint lavender-white card tone
    text: '#1E1E1E',         // deep neutral text for contrast
    textLight: '#6B6B8C',    // soft indigo-gray for secondary text
    border: '#E4E6F1',       // very light indigo border
    primary: '#2E2E69',      // your chosen rich violet-indigo
    secondary: '#5B5BD6',    // slightly lighter complementary hue
    accent: '#9FA8FF',       // gentle periwinkle highlight
    success: '#2EB67D',      // calm emerald green
    warning: '#F4B400',      // warm balanced yellow
    danger: '#E63946',       // coral red for alerts
    surface: '#F3F4FA',      // muted lavender surface tone
    shadow: '#00000010',     // subtle shadow for elevation
  },

  dark: {
    bg: '#1B1B33',           // deep muted indigo background
    card: '#25254D',         // slightly brighter card tone
    text: '#F8F8FF',         // off-white text
    textLight: '#C5C6E1',    // soft grayish indigo text
    border: '#3C3C6E',       // low-contrast indigo border
    primary: '#A8A8FF',      // glowing soft indigo accent
    secondary: '#7070FF',    // medium purple-blue secondary color
    accent: '#B8B8FF',       // light violet for highlights
    success: '#34D399',      // minty green pop
    warning: '#FACC15',      // balanced golden yellow
    danger: '#F87171',       // gentle coral red
    surface: '#2E2E69',      // your main color as elevated surface
    shadow: '#00000066',     // soft but rich shadow depth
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
