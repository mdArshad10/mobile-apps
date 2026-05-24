/**
 * Food Delivery App — Design System
 * src/style/index.ts
 *
 * Usage:
 *   import { Colors, Typography, Spacing, Radius, Shadows, ZIndex, Animation, commonStyles } from '../style';
 */

import { StyleSheet, TextStyle, ViewStyle } from 'react-native';

// ─────────────────────────────────────────────
// 1. COLOR SYSTEM
// ─────────────────────────────────────────────
// Strategy: Committed — deep amber-saffron carries 40-60% of the surface.
// Scene: Someone browsing restaurants mid-afternoon on their phone;
//        natural light → warm light mode where food photos breathe.
// Neutrals are warm-tinted toward the brand hue (never pure #000 / #fff).

export const Colors = {
  // ── Brand: Saffron Amber ──────────────────
  primary: {
    50:  '#FFF8EC',
    100: '#FFEECB',
    200: '#FFD98F',
    300: '#FFC14D',
    400: '#FFA620',
    500: '#F58D07',  // main brand
    600: '#DA6E00',
    700: '#B55200',
    800: '#8E3E00',
    900: '#6A2E00',
  },

  // ── Accent: Warm Coral (CTAs, highlights) ─
  accent: {
    50:  '#FFF0ED',
    100: '#FFD9D2',
    200: '#FFB0A0',
    300: '#FF8168',
    400: '#FF5C3F',
    500: '#F03E20',  // main accent
    600: '#CC2E14',
    700: '#A6200C',
    800: '#821508',
    900: '#600E04',
  },

  // ── Success / Error / Warning / Info ──────
  semantic: {
    success:        '#2DB87A',
    successLight:   '#E6F9F1',
    error:          '#E03535',
    errorLight:     '#FDEAEA',
    warning:        '#F5A623',
    warningLight:   '#FEF3E0',
    info:           '#3A8EE6',
    infoLight:      '#E8F2FD',
  },

  // ── Neutrals (warm-tinted, never pure) ────
  neutral: {
    0:   '#FDFAF6',  // warm white — page background
    50:  '#F7F3EC',
    100: '#EDE7DA',
    200: '#D9CFC0',
    300: '#C0B3A1',
    400: '#A49483',
    500: '#82745F',
    600: '#5F5347',
    700: '#403931',
    800: '#28231D',
    900: '#18130E',  // near-black with warm undertone
  },

  // ── Surface roles ─────────────────────────
  surface: {
    background:    '#FDFAF6',
    card:          '#FFFFFF',
    cardMuted:     '#F7F3EC',
    overlay:       'rgba(24, 19, 14, 0.55)',
    overlayLight:  'rgba(24, 19, 14, 0.15)',
    skeleton:      '#EDE7DA',
    skeletonShine: '#F7F3EC',
    divider:       '#EDE7DA',
    inputFill:     '#F7F3EC',
    inputBorder:   '#D9CFC0',
    inputFocus:    '#F58D07',
    badge:         '#F03E20',
  },

  // ── Text roles ────────────────────────────
  text: {
    primary:   '#18130E',
    secondary: '#5F5347',
    tertiary:  '#A49483',
    placeholder:'#C0B3A1',
    inverse:   '#FDFAF6',
    link:      '#F58D07',
    disabled:  '#C0B3A1',
    onPrimary: '#FFFFFF',
    onAccent:  '#FFFFFF',
  },

  // ── Shorthand aliases ─────────────────────
  brand:       '#F58D07',
  brandDark:   '#DA6E00',
  brandLight:  '#FFF8EC',
  cta:         '#F03E20',
  background:  '#FDFAF6',
  white:       '#FFFFFF',
  black:       '#18130E',
  transparent: 'transparent',
} as const;

// ─────────────────────────────────────────────
// 2. TYPOGRAPHY
// ─────────────────────────────────────────────
// Scale ratio ≈ 1.25 (Major Third) for clear hierarchy.
// Font families: React Native system fonts with fallbacks.
// Install @expo-google-fonts/plus-jakarta-sans for the full look.

export const FontFamily = {
  regular:    'System',       // swap with PlusJakartaSans_400Regular
  medium:     'System',       // swap with PlusJakartaSans_500Medium
  semiBold:   'System',       // swap with PlusJakartaSans_600SemiBold
  bold:       'System',       // swap with PlusJakartaSans_700Bold
  extraBold:  'System',       // swap with PlusJakartaSans_800ExtraBold
  mono:       'System',       // swap with SpaceMono_400Regular (prices, codes)
} as const;

export const FontSize = {
  xs:    11,
  sm:    13,
  base:  15,
  md:    17,
  lg:    20,
  xl:    24,
  '2xl': 28,
  '3xl': 34,
  '4xl': 42,
  '5xl': 52,
} as const;

export const FontWeight = {
  regular:   '400' as TextStyle['fontWeight'],
  medium:    '500' as TextStyle['fontWeight'],
  semiBold:  '600' as TextStyle['fontWeight'],
  bold:      '700' as TextStyle['fontWeight'],
  extraBold: '800' as TextStyle['fontWeight'],
} as const;

export const LineHeight = {
  tight:   1.15,   // headings
  snug:    1.3,    // sub-headings
  normal:  1.5,    // body text
  relaxed: 1.65,   // long-form / descriptions
} as const;

export const LetterSpacing = {
  tight:  -0.5,
  normal:  0,
  wide:    0.3,
  wider:   0.6,
  widest:  1.2,   // labels / caps
} as const;

// Pre-built text style objects for convenience
export const Typography = {
  display: {
    fontSize:      FontSize['4xl'],
    fontWeight:    FontWeight.extraBold,
    lineHeight:    FontSize['4xl'] * LineHeight.tight,
    letterSpacing: LetterSpacing.tight,
    color:         Colors.text.primary,
  } as TextStyle,

  h1: {
    fontSize:      FontSize['3xl'],
    fontWeight:    FontWeight.bold,
    lineHeight:    FontSize['3xl'] * LineHeight.tight,
    letterSpacing: LetterSpacing.tight,
    color:         Colors.text.primary,
  } as TextStyle,

  h2: {
    fontSize:      FontSize['2xl'],
    fontWeight:    FontWeight.bold,
    lineHeight:    FontSize['2xl'] * LineHeight.snug,
    letterSpacing: LetterSpacing.tight,
    color:         Colors.text.primary,
  } as TextStyle,

  h3: {
    fontSize:      FontSize.xl,
    fontWeight:    FontWeight.semiBold,
    lineHeight:    FontSize.xl * LineHeight.snug,
    letterSpacing: LetterSpacing.normal,
    color:         Colors.text.primary,
  } as TextStyle,

  h4: {
    fontSize:      FontSize.lg,
    fontWeight:    FontWeight.semiBold,
    lineHeight:    FontSize.lg * LineHeight.snug,
    letterSpacing: LetterSpacing.normal,
    color:         Colors.text.primary,
  } as TextStyle,

  bodyLarge: {
    fontSize:      FontSize.md,
    fontWeight:    FontWeight.regular,
    lineHeight:    FontSize.md * LineHeight.normal,
    letterSpacing: LetterSpacing.normal,
    color:         Colors.text.primary,
  } as TextStyle,

  body: {
    fontSize:      FontSize.base,
    fontWeight:    FontWeight.regular,
    lineHeight:    FontSize.base * LineHeight.normal,
    letterSpacing: LetterSpacing.normal,
    color:         Colors.text.primary,
  } as TextStyle,

  bodyMedium: {
    fontSize:      FontSize.base,
    fontWeight:    FontWeight.medium,
    lineHeight:    FontSize.base * LineHeight.normal,
    letterSpacing: LetterSpacing.normal,
    color:         Colors.text.primary,
  } as TextStyle,

  caption: {
    fontSize:      FontSize.sm,
    fontWeight:    FontWeight.regular,
    lineHeight:    FontSize.sm * LineHeight.normal,
    letterSpacing: LetterSpacing.normal,
    color:         Colors.text.secondary,
  } as TextStyle,

  label: {
    fontSize:      FontSize.xs,
    fontWeight:    FontWeight.semiBold,
    lineHeight:    FontSize.xs * LineHeight.normal,
    letterSpacing: LetterSpacing.widest,
    textTransform: 'uppercase' as TextStyle['textTransform'],
    color:         Colors.text.secondary,
  } as TextStyle,

  price: {
    fontSize:      FontSize.md,
    fontWeight:    FontWeight.bold,
    lineHeight:    FontSize.md * LineHeight.tight,
    letterSpacing: LetterSpacing.tight,
    color:         Colors.brand,
  } as TextStyle,

  priceLarge: {
    fontSize:      FontSize.xl,
    fontWeight:    FontWeight.extraBold,
    lineHeight:    FontSize.xl * LineHeight.tight,
    letterSpacing: LetterSpacing.tight,
    color:         Colors.brand,
  } as TextStyle,

  badge: {
    fontSize:      FontSize.xs,
    fontWeight:    FontWeight.bold,
    lineHeight:    FontSize.xs * LineHeight.tight,
    letterSpacing: LetterSpacing.wide,
    color:         Colors.text.onPrimary,
  } as TextStyle,
} as const;

// ─────────────────────────────────────────────
// 3. SPACING SCALE
// ─────────────────────────────────────────────
// Base unit: 4px. Vary spacing for rhythm — same padding everywhere is monotony.

export const Spacing = {
  0:    0,
  0.5:  2,
  1:    4,
  1.5:  6,
  2:    8,
  2.5:  10,
  3:    12,
  3.5:  14,
  4:    16,
  5:    20,
  6:    24,
  7:    28,
  8:    32,
  9:    36,
  10:   40,
  12:   48,
  14:   56,
  16:   64,
  20:   80,
  24:   96,
  28:   112,
  32:   128,

  // Semantic spacing
  pagePaddingH:    20,  // horizontal page padding
  pagePaddingV:    24,  // vertical page padding
  sectionGap:      32,  // gap between major sections
  cardPadding:     16,  // internal card padding
  cardPaddingLg:   20,  // large card internal padding
  listItemGap:     12,  // gap between list items
  inputPaddingH:   16,
  inputPaddingV:   14,
  iconGap:         8,   // gap between icon and label
  chipPaddingH:    14,
  chipPaddingV:    7,
  tabBarHeight:    64,
  headerHeight:    56,
  bottomSafeArea:  34,  // typical iOS home indicator height
} as const;

// ─────────────────────────────────────────────
// 4. BORDER RADIUS
// ─────────────────────────────────────────────

export const Radius = {
  none:    0,
  xs:      4,
  sm:      8,
  md:      12,
  lg:      16,
  xl:      20,
  '2xl':   24,
  '3xl':   32,
  full:    9999,

  // Semantic radii
  button:      14,
  buttonSm:    10,
  card:        20,
  cardSm:      14,
  input:       12,
  chip:        9999,   // pill
  avatar:      9999,
  badge:       9999,
  modal:       28,
  image:       16,
  imageSm:     10,
  tab:         9999,
} as const;

// ─────────────────────────────────────────────
// 5. ELEVATION / SHADOWS
// ─────────────────────────────────────────────
// React Native shadows: use elevation (Android) + shadow* (iOS)

export const Shadows = {
  none: {
    elevation:         0,
    shadowColor:       'transparent',
    shadowOffset:      { width: 0, height: 0 },
    shadowOpacity:     0,
    shadowRadius:      0,
  } as ViewStyle,

  xs: {
    elevation:         1,
    shadowColor:       Colors.neutral[900],
    shadowOffset:      { width: 0, height: 1 },
    shadowOpacity:     0.05,
    shadowRadius:      2,
  } as ViewStyle,

  sm: {
    elevation:         2,
    shadowColor:       Colors.neutral[900],
    shadowOffset:      { width: 0, height: 2 },
    shadowOpacity:     0.07,
    shadowRadius:      4,
  } as ViewStyle,

  md: {
    elevation:         4,
    shadowColor:       Colors.neutral[900],
    shadowOffset:      { width: 0, height: 4 },
    shadowOpacity:     0.09,
    shadowRadius:      8,
  } as ViewStyle,

  lg: {
    elevation:         8,
    shadowColor:       Colors.neutral[900],
    shadowOffset:      { width: 0, height: 8 },
    shadowOpacity:     0.11,
    shadowRadius:      16,
  } as ViewStyle,

  xl: {
    elevation:         16,
    shadowColor:       Colors.neutral[900],
    shadowOffset:      { width: 0, height: 12 },
    shadowOpacity:     0.14,
    shadowRadius:      24,
  } as ViewStyle,

  // Colored brand shadow for CTAs / primary buttons
  brand: {
    elevation:         6,
    shadowColor:       Colors.brand,
    shadowOffset:      { width: 0, height: 6 },
    shadowOpacity:     0.35,
    shadowRadius:      12,
  } as ViewStyle,

  // Colored accent shadow for accent elements
  accent: {
    elevation:         6,
    shadowColor:       Colors.cta,
    shadowOffset:      { width: 0, height: 6 },
    shadowOpacity:     0.3,
    shadowRadius:      12,
  } as ViewStyle,
} as const;

// ─────────────────────────────────────────────
// 6. Z-INDEX SCALE
// ─────────────────────────────────────────────

export const ZIndex = {
  below:    -1,
  base:      0,
  raised:    1,
  dropdown:  10,
  sticky:    20,
  overlay:   30,
  modal:     40,
  toast:     50,
  tooltip:   60,
} as const;

// ─────────────────────────────────────────────
// 7. ANIMATION & TIMING
// ─────────────────────────────────────────────

export const Animation = {
  // Durations (ms)
  duration: {
    instant:   80,
    fast:      150,
    normal:    250,
    slow:      400,
    slower:    600,
    page:      350,    // screen transitions
    skeleton:  1200,   // shimmer loop
  },

  // Easing strings for Animated / Reanimated
  easing: {
    easeOut:      'cubic-bezier(0.16, 1, 0.3, 1)',   // ease-out-quart
    easeIn:       'cubic-bezier(0.7, 0, 1, 1)',
    easeInOut:    'cubic-bezier(0.45, 0, 0.55, 1)',
    spring:       'spring',
  },

  // Spring config for Reanimated withSpring
  spring: {
    gentle: {
      damping:   18,
      stiffness: 120,
      mass:      1,
    },
    snappy: {
      damping:   15,
      stiffness: 200,
      mass:      0.8,
    },
    bouncy: {
      damping:   10,
      stiffness: 180,
      mass:      0.8,
    },
  },
} as const;

// ─────────────────────────────────────────────
// 8. ICON SIZES
// ─────────────────────────────────────────────

export const IconSize = {
  xs:   12,
  sm:   16,
  md:   20,
  lg:   24,
  xl:   28,
  '2xl':32,
  '3xl':40,
} as const;

// ─────────────────────────────────────────────
// 9. AVATAR / IMAGE SIZES
// ─────────────────────────────────────────────

export const AvatarSize = {
  xs:   24,
  sm:   32,
  md:   40,
  lg:   48,
  xl:   64,
  '2xl':80,
} as const;

// ─────────────────────────────────────────────
// 10. COMMON REUSABLE STYLES
// ─────────────────────────────────────────────

export const commonStyles = StyleSheet.create({
  // ── Layout ──────────────────────────────
  flex1: {
    flex: 1,
  },
  flexRow: {
    flexDirection: 'row',
  },
  flexRowCenter: {
    flexDirection: 'row',
    alignItems:    'center',
  },
  flexRowBetween: {
    flexDirection:  'row',
    alignItems:     'center',
    justifyContent: 'space-between',
  },
  flexRowEnd: {
    flexDirection:  'row',
    alignItems:     'center',
    justifyContent: 'flex-end',
  },
  flexCenter: {
    alignItems:     'center',
    justifyContent: 'center',
  },
  flexColCenter: {
    flexDirection:  'column',
    alignItems:     'center',
    justifyContent: 'center',
  },
  absoluteFill: {
    position: 'absolute',
    top:      0,
    left:     0,
    right:    0,
    bottom:   0,
  },

  // ── Page ────────────────────────────────
  screen: {
    flex:            1,
    backgroundColor: Colors.surface.background,
  },
  screenPadded: {
    flex:            1,
    backgroundColor: Colors.surface.background,
    paddingHorizontal: Spacing.pagePaddingH,
  },
  scrollContent: {
    paddingHorizontal: Spacing.pagePaddingH,
    paddingTop:        Spacing.pagePaddingV,
    paddingBottom:     Spacing.tabBarHeight + Spacing.pagePaddingV,
  },

  // ── Divider ─────────────────────────────
  divider: {
    height:          1,
    backgroundColor: Colors.surface.divider,
    marginVertical:  Spacing[3],
  },
  dividerHeavy: {
    height:          8,
    backgroundColor: Colors.surface.card,
    marginVertical:  Spacing[2],
  },

  // ── Card ────────────────────────────────
  card: {
    backgroundColor: Colors.surface.card,
    borderRadius:    Radius.card,
    padding:         Spacing.cardPadding,
    ...Shadows.md,
  },
  cardMuted: {
    backgroundColor: Colors.surface.cardMuted,
    borderRadius:    Radius.card,
    padding:         Spacing.cardPadding,
  },

  // ── Input ───────────────────────────────
  inputContainer: {
    flexDirection:   'row',
    alignItems:      'center',
    backgroundColor: Colors.surface.inputFill,
    borderRadius:    Radius.input,
    borderWidth:     1.5,
    borderColor:     Colors.surface.inputBorder,
    paddingHorizontal: Spacing.inputPaddingH,
    paddingVertical:   Spacing.inputPaddingV,
  },
  inputText: {
    ...Typography.body,
    flex:            1,
    color:           Colors.text.primary,
  },

  // ── Button: Primary ─────────────────────
  buttonPrimary: {
    backgroundColor:  Colors.brand,
    borderRadius:     Radius.button,
    paddingHorizontal: Spacing[8],
    paddingVertical:   Spacing[4],
    alignItems:       'center',
    justifyContent:   'center',
    ...Shadows.brand,
  },
  buttonPrimaryText: {
    ...Typography.bodyMedium,
    fontWeight: FontWeight.bold,
    color:      Colors.text.onPrimary,
  },

  // ── Button: Accent / CTA ────────────────
  buttonAccent: {
    backgroundColor:  Colors.cta,
    borderRadius:     Radius.button,
    paddingHorizontal: Spacing[8],
    paddingVertical:   Spacing[4],
    alignItems:       'center',
    justifyContent:   'center',
    ...Shadows.accent,
  },
  buttonAccentText: {
    ...Typography.bodyMedium,
    fontWeight: FontWeight.bold,
    color:      Colors.text.onAccent,
  },

  // ── Button: Ghost / Outline ─────────────
  buttonGhost: {
    borderRadius:     Radius.button,
    borderWidth:      1.5,
    borderColor:      Colors.brand,
    paddingHorizontal: Spacing[8],
    paddingVertical:   Spacing[4],
    alignItems:       'center',
    justifyContent:   'center',
  },
  buttonGhostText: {
    ...Typography.bodyMedium,
    fontWeight: FontWeight.semiBold,
    color:      Colors.brand,
  },

  // ── Badge ───────────────────────────────
  badge: {
    backgroundColor: Colors.surface.badge,
    borderRadius:    Radius.badge,
    paddingHorizontal: Spacing[1.5],
    paddingVertical:   Spacing[0.5],
    minWidth:        18,
    alignItems:      'center',
    justifyContent:  'center',
  },
  badgeText: {
    ...Typography.badge,
    color: Colors.text.onPrimary,
  },

  // ── Chip ────────────────────────────────
  chip: {
    borderRadius:     Radius.chip,
    paddingHorizontal: Spacing.chipPaddingH,
    paddingVertical:   Spacing.chipPaddingV,
    backgroundColor:  Colors.surface.cardMuted,
    alignItems:       'center',
    justifyContent:   'center',
  },
  chipActive: {
    borderRadius:     Radius.chip,
    paddingHorizontal: Spacing.chipPaddingH,
    paddingVertical:   Spacing.chipPaddingV,
    backgroundColor:  Colors.brand,
    alignItems:       'center',
    justifyContent:   'center',
    ...Shadows.brand,
  },
  chipText: {
    ...Typography.caption,
    fontWeight: FontWeight.semiBold,
    color:      Colors.text.secondary,
  },
  chipTextActive: {
    ...Typography.caption,
    fontWeight: FontWeight.semiBold,
    color:      Colors.text.onPrimary,
  },

  // ── Avatar ──────────────────────────────
  avatar: {
    width:        AvatarSize.md,
    height:       AvatarSize.md,
    borderRadius: Radius.avatar,
    backgroundColor: Colors.surface.skeleton,
    overflow:     'hidden',
  },

  // ── Skeleton / loading placeholder ──────
  skeleton: {
    backgroundColor: Colors.surface.skeleton,
    borderRadius:    Radius.sm,
  },

  // ── Overlay / scrim ─────────────────────
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: Colors.surface.overlay,
  },
  overlayLight: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: Colors.surface.overlayLight,
  },

  // ── Section header ──────────────────────
  sectionHeader: {
    flexDirection:  'row',
    alignItems:     'center',
    justifyContent: 'space-between',
    marginBottom:   Spacing[3],
  },
  sectionTitle: {
    ...Typography.h4,
  },
  sectionLink: {
    ...Typography.caption,
    fontWeight: FontWeight.semiBold,
    color:      Colors.brand,
  },

  // ── Rating pill ─────────────────────────
  ratingPill: {
    flexDirection:    'row',
    alignItems:       'center',
    backgroundColor:  Colors.primary[50],
    borderRadius:     Radius.chip,
    paddingHorizontal: Spacing[2],
    paddingVertical:   Spacing[0.5],
    gap:              Spacing[0.5],
  },
  ratingText: {
    ...Typography.caption,
    fontWeight: FontWeight.bold,
    color:      Colors.brand,
  },

  // ── Image placeholder ───────────────────
  imagePlaceholder: {
    backgroundColor: Colors.surface.skeleton,
    overflow:        'hidden',
  },
});

// ─────────────────────────────────────────────
// 11. THEME OBJECT (single import convenience)
// ─────────────────────────────────────────────

export const Theme = {
  Colors,
  Typography,
  FontFamily,
  FontSize,
  FontWeight,
  LineHeight,
  LetterSpacing,
  Spacing,
  Radius,
  Shadows,
  ZIndex,
  Animation,
  IconSize,
  AvatarSize,
  commonStyles,
} as const;

export default Theme;
