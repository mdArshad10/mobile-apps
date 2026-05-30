/**
 * dev-snippt Design System
 * 
 * Theme: Midnight Obsidian & Neon Violet (Terminal-Native Hybrid)
 * Register: Product (Design serves the developer's snippet-saving workflow)
 * Scene: A developer at 11 PM, dark room, glowing high-legibility screen,
 *        seeking absolute speed, minimal cognitive load, and premium aesthetics.
 */

import { Platform, StyleSheet } from 'react-native';

// ==========================================
// 1. Primitive Design Tokens (System Specs)
// ==========================================

export const spacing = {
    zero: 0,
    xxs: 4,     // Micro gaps, badge padding, thin dividers
    xs: 8,      // Inner card padding, list item gaps
    sm: 12,     // Standard element gaps, input label spacing
    md: 16,     // Primary margins, card padding, content gutters
    lg: 24,     // Section spacing, screen padding, large header offset
    xl: 32,     // Deep content gaps
    xxl: 48,    // Hero area, splash offsets
    xxxl: 64,   // Extreme margins
} as const;

export const radius = {
    none: 0,
    xs: 4,      // Subtle corners for pills or tooltips
    sm: 8,      // Compact inputs, minor badges
    md: 12,     // Primary buttons, standard cards, toast notifications
    lg: 16,     // Premium editor containers, complex modal plates
    xl: 24,     // Onboarding sheet headers, splash elements
    full: 9999, // Dynamic pills and perfect circles
} as const;

export const fonts = {
    // Premium fallback font stack matching SF Pro and Inter for UI, and Fira Code / JetBrains Mono for Code
    sans: Platform.select({
        ios: 'System',
        android: 'sans-serif',
        default: 'sans-serif',
    }),
    mono: Platform.select({
        ios: 'Menlo',
        android: 'monospace',
        default: 'monospace',
    }),
} as const;

export const fontSizes = {
    xxs: 10,    // Tiny tags, micro byte counters
    xs: 12,     // Subtitle captions, meta indicators, line numbers
    sm: 13,     // Code block default text, form labels
    base: 14,   // Primary UI body text, input fields
    md: 16,     // Secondary headings, list item titles
    lg: 18,     // Main card titles, secondary navigation titles
    xl: 20,     // Card headers, detail views
    xxl: 24,    // Page headings, modal primary titles
    xxxl: 32,   // Onboarding titles, hero stats
} as const;

export const fontWeights = {
    light: '300',
    regular: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
} as const;

// Proportional line heights for flawless typesetting (WCAG & high-legibility guidelines)
export const lineHeights = {
    xxs: 14,
    xs: 16,
    sm: 18,
    base: 20,
    md: 22,
    lg: 24,
    xl: 28,
    xxl: 32,
    xxxl: 40,
} as const;

// Transition durations for elegant micro-interactions (no layout-breaking bounce)
export const transition = {
    instant: 0,
    fast: 120,     // Micro-presses, active states
    normal: 180,   // Drawer toggles, screen navigation transitions
    slow: 300,     // Expandable code views, modal reveals
} as const;

// ==========================================
// 2. Semantic Color Palettes (OKLCH-tinted Hex)
// ==========================================

export const darkPalette = {
    // Tinted Obsidian Neutrals: deep obsidian slate tinted towards neon violet (hue: 265, chroma: 0.015)
    background: '#0A0812',     // Pure Obsidian Night (dark room absolute background)
    surface: '#110F1A',        // Elevated panel (cards, code editor background)
    surfaceElevated: '#171524',// Third level depth (modals, active item cards)
    surfaceMuted: '#211E30',   // Fourth depth level (disabled/inactive inputs, inactive tabs)

    border: '#2A263E',         // Subtle container borders, code lines dividers
    borderFocus: '#4C426D',    // Active form input boundary
    borderMuted: '#1E1B2D',    // Super faint dividers

    text: '#F4F3F7',           // Pure contrast high-legibility body & titles
    textSecondary: '#B9B5C9',  // Medium emphasis metadata, secondary body labels
    textMuted: '#78738D',      // Muted descriptive copy, placeholder fields
    textDisabled: '#484457',   // Disabled inputs, inactive actions

    // Neon committed accent (Indigo-Violet hue)
    primary: '#6366F1',        // Electric Indigo (Core CTA, brand signifier)
    primaryHover: '#4F46E5',   // Deeper Indigo (Active click states)
    primaryMuted: '#29254C',   // Low-light translucent primary container
    accent: '#A78BFA',         // Soft glowing violet (Highlights, tags, stars)

    // Semantic status layers
    success: '#10B981',        // Emerald success status
    successMuted: '#064E3B',
    warning: '#F59E0B',        // Amber warning sign
    warningMuted: '#78350F',
    error: '#EF4444',          // Ruby error alert
    errorMuted: '#7F1D1D',
    info: '#3B82F6',           // Royal blue metadata
    infoMuted: '#1E3A8A',
} as const;

export const lightPalette = {
    // Tinted Chalk Neutrals: clean light grey slate tinted towards deep lavender (hue: 265, chroma: 0.008)
    background: '#F8F7FA',     // Crisp daylight background
    surface: '#FFFFFF',        // Primary panel overlay (pure white cards)
    surfaceElevated: '#F1EFF5',// Elevated secondary surface
    surfaceMuted: '#E9E6EF',   // Low-light fields, disabled overlays

    border: '#E2DFE8',         // Subtle card outlines
    borderFocus: '#A097B8',    // Focused boundaries
    borderMuted: '#ECE9F1',    // Super faint separators

    text: '#121017',           // Ultra-dark contrast text
    textSecondary: '#4F4B5E',  // Dark grey metadata
    textMuted: '#8E8A9E',      // Low emphasis text, placeholders
    textDisabled: '#BDB9C9',   // Inactive buttons, static content

    primary: '#6366F1',        // Electric Indigo (CTA and active signifiers remain consistent)
    primaryHover: '#4F46E5',
    primaryMuted: '#EEEDFC',   // Transparent light primary container
    accent: '#8B5CF6',         // Glowing Violet (Vibrant accent for light background)

    success: '#10B981',
    successMuted: '#D1FAE5',
    warning: '#F59E0B',
    warningMuted: '#FEF3C7',
    error: '#EF4444',
    errorMuted: '#FEE2E2',
    info: '#3B82F6',
    infoMuted: '#DBEAFE',
} as const;

export type ThemePalette = typeof darkPalette;

// ==========================================
// 3. Language Branding Map (Developer UX)
// ==========================================

export interface LanguageDef {
    name: string;
    color: string;
    bgColor: string;
    border: string;
}

export const languageThemes: Record<string, LanguageDef> = {
    javascript: {
        name: 'JavaScript',
        color: '#F7DF1E',
        bgColor: 'rgba(247, 223, 30, 0.08)',
        border: 'rgba(247, 223, 30, 0.25)',
    },
    typescript: {
        name: 'TypeScript',
        color: '#3178C6',
        bgColor: 'rgba(49, 120, 198, 0.08)',
        border: 'rgba(49, 120, 198, 0.25)',
    },
    python: {
        name: 'Python',
        color: '#3776AB',
        bgColor: 'rgba(55, 118, 171, 0.08)',
        border: 'rgba(55, 118, 171, 0.25)',
    },
    rust: {
        name: 'Rust',
        color: '#E05D44',
        bgColor: 'rgba(224, 93, 68, 0.08)',
        border: 'rgba(224, 93, 68, 0.25)',
    },
    go: {
        name: 'Go',
        color: '#00ADD8',
        bgColor: 'rgba(0, 173, 216, 0.08)',
        border: 'rgba(0, 173, 216, 0.25)',
    },
    cpp: {
        name: 'C++',
        color: '#00599C',
        bgColor: 'rgba(0, 89, 156, 0.08)',
        border: 'rgba(0, 89, 156, 0.25)',
    },
    html: {
        name: 'HTML',
        color: '#E34F26',
        bgColor: 'rgba(227, 79, 38, 0.08)',
        border: 'rgba(227, 79, 38, 0.25)',
    },
    css: {
        name: 'CSS',
        color: '#1572B6',
        bgColor: 'rgba(21, 114, 182, 0.08)',
        border: 'rgba(21, 114, 182, 0.25)',
    },
    swift: {
        name: 'Swift',
        color: '#F05138',
        bgColor: 'rgba(240, 81, 56, 0.08)',
        border: 'rgba(240, 81, 56, 0.25)',
    },
    kotlin: {
        name: 'Kotlin',
        color: '#7F52FF',
        bgColor: 'rgba(127, 82, 255, 0.08)',
        border: 'rgba(127, 82, 255, 0.25)',
    },
    sql: {
        name: 'SQL',
        color: '#4479A1',
        bgColor: 'rgba(68, 121, 161, 0.08)',
        border: 'rgba(68, 121, 161, 0.25)',
    },
    bash: {
        name: 'Shell',
        color: '#4EAA25',
        bgColor: 'rgba(78, 170, 37, 0.08)',
        border: 'rgba(78, 170, 37, 0.25)',
    },
    markdown: {
        name: 'Markdown',
        color: '#000000',
        bgColor: 'rgba(0, 0, 0, 0.08)',
        border: 'rgba(0, 0, 0, 0.15)',
    },
    default: {
        name: 'Plain Text',
        color: '#6366F1',
        bgColor: 'rgba(99, 102, 241, 0.08)',
        border: 'rgba(99, 102, 241, 0.20)',
    },
};

// Helper utility to safely pull language design config
export function getLanguageStyle(lang: string = ''): LanguageDef {
    const normalized = lang.toLowerCase().trim();
    if (normalized in languageThemes) {
        return languageThemes[normalized];
    }
    return languageThemes.default;
}

// ==========================================
// 4. Tokyo Night / Monokai Syntax Theme
// ==========================================

export const syntaxDark = {
    keyword: '#BB9AF7',     // purple (import, const, return, function)
    function: '#7AA2F7',    // blue (function name, method call)
    string: '#9ECE6A',      // green ('hello world', "text")
    number: '#F7768E',      // red-orange (123, 0xff)
    comment: '#565F89',     // dark slate-blue (// comments)
    variable: '#E0AF68',    // yellow-orange (props, parameter)
    operator: '#89DDFF',    // light-cyan (+, -, ===, &&)
    punctuation: '#ABB2BF', // light grey ([, ], {, })
    tag: '#F7768E',         // tags (<div>)
    attribute: '#BB9AF7',   // attributes (className, style)
} as const;

export const syntaxLight = {
    keyword: '#8F5BBA',     // dark purple
    function: '#2E75B6',    // blue
    string: '#509E2F',      // dark green
    number: '#C84C4C',      // deep red
    comment: '#8C94A0',     // muted grey
    variable: '#AD7F2E',    // ochre yellow
    operator: '#2C8CA8',    // teal cyan
    punctuation: '#5F6062', // slate grey
    tag: '#C84C4C',
    attribute: '#8F5BBA',
} as const;

// ==========================================
// 5. Typesetting System (Typography Generator)
// ==========================================

export function createTypographyStyles(palette: ThemePalette) {
    return StyleSheet.create({
        h1: {
            fontFamily: fonts.sans,
            fontSize: fontSizes.xxl,
            fontWeight: fontWeights.bold,
            lineHeight: lineHeights.xxl,
            color: palette.text,
        },
        h2: {
            fontFamily: fonts.sans,
            fontSize: fontSizes.xl,
            fontWeight: fontWeights.semibold,
            lineHeight: lineHeights.xl,
            color: palette.text,
        },
        h3: {
            fontFamily: fonts.sans,
            fontSize: fontSizes.lg,
            fontWeight: fontWeights.medium,
            lineHeight: lineHeights.lg,
            color: palette.text,
        },
        body: {
            fontFamily: fonts.sans,
            fontSize: fontSizes.base,
            fontWeight: fontWeights.regular,
            lineHeight: lineHeights.base,
            color: palette.text,
        },
        bodySecondary: {
            fontFamily: fonts.sans,
            fontSize: fontSizes.base,
            fontWeight: fontWeights.regular,
            lineHeight: lineHeights.base,
            color: palette.textSecondary,
        },
        caption: {
            fontFamily: fonts.sans,
            fontSize: fontSizes.xs,
            fontWeight: fontWeights.regular,
            lineHeight: lineHeights.xs,
            color: palette.textMuted,
        },
        captionSemibold: {
            fontFamily: fonts.sans,
            fontSize: fontSizes.xs,
            fontWeight: fontWeights.semibold,
            lineHeight: lineHeights.xs,
            color: palette.textSecondary,
        },
        label: {
            fontFamily: fonts.sans,
            fontSize: fontSizes.sm,
            fontWeight: fontWeights.semibold,
            lineHeight: lineHeights.sm,
            color: palette.textSecondary,
            textTransform: 'uppercase',
            letterSpacing: 0.8,
        },
        codeBlock: {
            fontFamily: fonts.mono,
            fontSize: fontSizes.sm,
            lineHeight: lineHeights.sm,
            color: palette.text,
        },
        codeInline: {
            fontFamily: fonts.mono,
            fontSize: fontSizes.xs,
            paddingHorizontal: spacing.xxs,
            paddingVertical: spacing.zero,
            borderRadius: radius.xs,
            backgroundColor: palette.surfaceElevated,
            color: palette.primary,
            overflow: 'hidden',
        },
    });
}

// ==========================================
// 6. Premium UI Layout & Utility Styles
// ==========================================

export function createLayoutStyles(palette: ThemePalette) {
    return StyleSheet.create({
        // Standard layouts
        screenContainer: {
            flex: 1,
            backgroundColor: palette.background,
            paddingHorizontal: spacing.md,
            paddingTop: spacing.sm,
        },
        safeScreen: {
            flex: 1,
            backgroundColor: palette.background,
        },

        // Core Layout Spacing
        rowBetween: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
        },
        rowStart: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'flex-start',
        },
        gapXXS: { gap: spacing.xxs },
        gapXS: { gap: spacing.xs },
        gapSM: { gap: spacing.sm },
        gapMD: { gap: spacing.md },
        gapLG: { gap: spacing.lg },

        // Elegant Interactive Components
        card: {
            backgroundColor: palette.surface,
            borderRadius: radius.md,
            borderWidth: 1,
            borderColor: palette.border,
            padding: spacing.md,
            marginBottom: spacing.sm,
        },
        cardElevated: {
            backgroundColor: palette.surface,
            borderRadius: radius.md,
            borderWidth: 1,
            borderColor: palette.border,
            padding: spacing.md,
            marginBottom: spacing.sm,
            ...Platform.select({
                ios: {
                    shadowColor: palette.primary,
                    shadowOffset: { width: 0, height: 4 },
                    shadowOpacity: 0.05,
                    shadowRadius: 10,
                },
                android: {
                    elevation: 2,
                },
                default: {},
            }),
        },

        // Developer Snippet Container (Midnight editor style)
        editorContainer: {
            backgroundColor: palette.surfaceElevated,
            borderRadius: radius.lg,
            borderWidth: 1,
            borderColor: palette.border,
            overflow: 'hidden',
        },
        editorHeader: {
            backgroundColor: palette.surfaceMuted,
            borderBottomWidth: 1,
            borderBottomColor: palette.border,
            paddingVertical: spacing.xs,
            paddingHorizontal: spacing.md,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
        },
        editorBody: {
            padding: spacing.md,
        },
        editorLine: {
            flexDirection: 'row',
            marginBottom: spacing.xxs,
        },
        editorLineNumber: {
            width: 24,
            fontFamily: fonts.mono,
            fontSize: fontSizes.xs,
            color: palette.textDisabled,
            textAlign: 'right',
            marginRight: spacing.sm,
        },
        editorLineContent: {
            flex: 1,
            fontFamily: fonts.mono,
            fontSize: fontSizes.sm,
            color: palette.text,
        },

        // Ultra-crisp Buttons
        btnPrimary: {
            backgroundColor: palette.primary,
            borderRadius: radius.md,
            paddingVertical: spacing.sm,
            paddingHorizontal: spacing.lg,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
        },
        btnSecondary: {
            backgroundColor: palette.surfaceElevated,
            borderRadius: radius.md,
            borderWidth: 1,
            borderColor: palette.border,
            paddingVertical: spacing.sm,
            paddingHorizontal: spacing.lg,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
        },
        btnText: {
            fontFamily: fonts.sans,
            fontSize: fontSizes.base,
            fontWeight: fontWeights.semibold,
            color: palette.text,
        },
        btnTextPrimary: {
            fontFamily: fonts.sans,
            fontSize: fontSizes.base,
            fontWeight: fontWeights.semibold,
            color: '#FFFFFF',
        },

        // Inputs (High Contrast focus)
        inputWrapper: {
            marginBottom: spacing.md,
        },
        inputLabel: {
            fontFamily: fonts.sans,
            fontSize: fontSizes.xs,
            fontWeight: fontWeights.semibold,
            color: palette.textSecondary,
            marginBottom: spacing.xxs,
        },
        inputField: {
            backgroundColor: palette.surface,
            borderRadius: radius.md,
            borderWidth: 1,
            borderColor: palette.border,
            paddingVertical: spacing.sm,
            paddingHorizontal: spacing.md,
            color: palette.text,
            fontFamily: fonts.sans,
            fontSize: fontSizes.base,
        },
        inputFieldFocused: {
            borderColor: palette.primary,
        },

        // Badge Elements
        badge: {
            paddingHorizontal: spacing.xs,
            paddingVertical: spacing.xxs,
            borderRadius: radius.full,
            borderWidth: 1,
            alignItems: 'center',
            justifyContent: 'center',
        },
        badgeText: {
            fontFamily: fonts.sans,
            fontSize: fontSizes.xs,
            fontWeight: fontWeights.semibold,
        },

        // Glassmorphic accent details
        accentIndicator: {
            width: 4,
            borderRadius: radius.full,
            backgroundColor: palette.primary,
        },
    });
}

// ==========================================
// 7. Core Bundle & Exports
// ==========================================

// export const lightTheme = {
//   palette: lightPalette,
//   syntax: syntaxLight,
//   typography: createTypographyStyles(lightPalette),
//   layout: createLayoutStyles(lightPalette),
// } as const;

export const darkTheme = {
    palette: darkPalette,
    syntax: syntaxDark,
    typography: createTypographyStyles(darkPalette),
    layout: createLayoutStyles(darkPalette),
} as const;

// Default midnight Obsidian first for dev aesthetics
export const defaultTheme = darkTheme;

export type AppTheme = typeof darkTheme;
