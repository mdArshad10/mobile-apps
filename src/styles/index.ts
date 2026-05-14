import { StyleSheet } from "react-native";
export const lightColors = {
    surface: '#fcf8ff',
    surfaceDim: '#dcd8e5',
    surfaceBright: '#fcf8ff',
    surfaceContainerLowest: '#ffffff',
    surfaceContainerLow: '#f5f2ff',
    surfaceContainer: '#f0ecf9',
    surfaceContainerHigh: '#eae6f4',
    surfaceContainerHighest: '#e4e1ee',
    onSurface: '#1b1b24',
    onSurfaceVariant: '#464555',
    inverseSurface: '#302f39',
    inverseOnSurface: '#f3effc',
    outline: '#777587',
    outlineVariant: '#c7c4d8',
    surfaceTint: '#4d44e3',
    primary: '#3525cd',
    onPrimary: '#ffffff',
    primaryContainer: '#4f46e5',
    onPrimaryContainer: '#dad7ff',
    inversePrimary: '#c3c0ff',
    secondary: '#505f76',
    onSecondary: '#ffffff',
    secondaryContainer: '#d0e1fb',
    onSecondaryContainer: '#54647a',
    tertiary: '#7e3000',
    onTertiary: '#ffffff',
    tertiaryContainer: '#a44100',
    onTertiaryContainer: '#ffd2be',
    error: '#ba1a1a',
    onError: '#ffffff',
    errorContainer: '#ffdad6',
    onErrorContainer: '#93000a',
    primaryFixed: '#e2dfff',
    primaryFixedDim: '#c3c0ff',
    onPrimaryFixed: '#0f0069',
    onPrimaryFixedVariant: '#3323cc',
    secondaryFixed: '#d3e4fe',
    secondaryFixedDim: '#b7c8e1',
    onSecondaryFixed: '#0b1c30',
    onSecondaryFixedVariant: '#38485d',
    tertiaryFixed: '#ffdbcc',
    tertiaryFixedDim: '#ffb695',
    onTertiaryFixed: '#351000',
    onTertiaryFixedVariant: '#7b2f00',
    background: '#fcf8ff',
    onBackground: '#1b1b24',
    surfaceVariant: '#e4e1ee'
};

export const darkColors = {
    surface: '#1e1e1e',
    surfaceDim: '#121212',
    surfaceBright: '#252525',
    surfaceContainerLowest: '#121212',
    surfaceContainerLow: '#181818',
    surfaceContainer: '#1e1e1e',
    surfaceContainerHigh: '#282828',
    surfaceContainerHighest: '#333333',
    onSurface: '#e4e4e4',
    onSurfaceVariant: '#a0a0a0',
    inverseSurface: '#e4e4e4',
    inverseOnSurface: '#121212',
    outline: '#606060',
    outlineVariant: '#404040',
    surfaceTint: '#5e6ad2',
    primary: '#5e6ad2',
    onPrimary: '#ffffff',
    primaryContainer: '#3525cd',
    onPrimaryContainer: '#e0e0ff',
    inversePrimary: '#3525cd',
    secondary: '#a0a0a0',
    onSecondary: '#121212',
    secondaryContainer: '#404040',
    onSecondaryContainer: '#e4e4e4',
    tertiary: '#ffb695',
    onTertiary: '#351000',
    tertiaryContainer: '#7b2f00',
    onTertiaryContainer: '#ffdbcc',
    error: '#ffdad6',
    onError: '#93000a',
    errorContainer: '#93000a',
    onErrorContainer: '#ffdad6',
    primaryFixed: '#e2dfff',
    primaryFixedDim: '#c3c0ff',
    onPrimaryFixed: '#0f0069',
    onPrimaryFixedVariant: '#3323cc',
    secondaryFixed: '#d3e4fe',
    secondaryFixedDim: '#b7c8e1',
    onSecondaryFixed: '#0b1c30',
    onSecondaryFixedVariant: '#38485d',
    tertiaryFixed: '#ffdbcc',
    tertiaryFixedDim: '#ffb695',
    onTertiaryFixed: '#351000',
    onTertiaryFixedVariant: '#7b2f00',
    background: '#121212',
    onBackground: '#e4e4e4',
    surfaceVariant: '#333333'
};

export const typography = {
    display: {
        fontFamily: 'Inter',
        fontSize: 40,
        fontWeight: '700' as const,
        lineHeight: 48,
        letterSpacing: -0.8
    },
    h1: {
        fontFamily: 'Inter',
        fontSize: 32,
        fontWeight: '600' as const,
        lineHeight: 41.6,
        letterSpacing: -0.64
    },
    h2: {
        fontFamily: 'Inter',
        fontSize: 24,
        fontWeight: '600' as const,
        lineHeight: 31.2,
        letterSpacing: -0.24
    },
    h3: {
        fontFamily: 'Inter',
        fontSize: 20,
        fontWeight: '600' as const,
        lineHeight: 28,
    },
    bodyLg: {
        fontFamily: 'Inter',
        fontSize: 18,
        fontWeight: '400' as const,
        lineHeight: 28.8,
    },
    bodyMd: {
        fontFamily: 'Inter',
        fontSize: 16,
        fontWeight: '400' as const,
        lineHeight: 25.6,
    },
    bodySm: {
        fontFamily: 'Inter',
        fontSize: 14,
        fontWeight: '400' as const,
        lineHeight: 21,
    },
    labelMd: {
        fontFamily: 'Inter',
        fontSize: 12,
        fontWeight: '600' as const,
        lineHeight: 12,
        letterSpacing: 0.6
    },
    h1Mobile: {
        fontFamily: 'Inter',
        fontSize: 28,
        fontWeight: '600' as const,
        lineHeight: 36.4,
    }
};

export const rounded = {
    sm: 4,
    DEFAULT: 8,
    md: 12,
    lg: 16,
    xl: 24,
    full: 9999
};

export const spacing = {
    unit: 4,
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 40,
    containerMax: 1200,
    gutter: 24,
    marginMobile: 16
};

export const theme = {
    lightColors,
    darkColors,
    typography,
    rounded,
    spacing
};

// Removed basicStyles to prevent static theme references. Use the theme context in components instead.