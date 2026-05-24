import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  FlatList,
  LayoutAnimation,
  StyleSheet,
  Text,
  TouchableOpacity,
  UIManager,
  View,
  Platform,
  Pressable,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { useNavigation } from "@react-navigation/native";
import {
  Colors,
  FontSize,
  FontWeight,
  Radius,
  Shadows,
  Spacing,
} from "../style";

// Enable LayoutAnimation on Android
if (
  Platform.OS === "android" &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const { width: SW, height: SH } = Dimensions.get("window");
const ILL_SIZE = SW - Spacing.pagePaddingH * 2 - 8;

// ─────────────────────────────────────────────────────────────────────────────
// Types & slide data
// ─────────────────────────────────────────────────────────────────────────────

type FloatIndex = 0 | 1 | 2 | 3 | 4;

type OrbitItem = {
  emoji: string;
  floatIndex: FloatIndex;
  top?: number;
  bottom?: number;
  left?: number;
  right?: number;
};

type SlideConfig = {
  key: string;
  title: string;
  subtitle: string;
  centerEmoji: string;
  orbit: OrbitItem[];
  primaryColor: string;
  bgTint: string;
  ringColor: string;
  bubbleBg: string;
};

const SLIDES: SlideConfig[] = [
  {
    key: "discover",
    title: "Discover Amazing Food",
    subtitle:
      "Browse hundreds of restaurants and cuisines curated to your taste and neighbourhood.",
    centerEmoji: "🍽️",
    orbit: [
      { emoji: "🍕", top: 10, right: 38, floatIndex: 0 },
      { emoji: "🌮", top: 82, left: 14, floatIndex: 1 },
      { emoji: "🍜", bottom: 28, right: 22, floatIndex: 2 },
      { emoji: "🍣", bottom: 14, left: 50, floatIndex: 3 },
      { emoji: "🍔", top: 26, left: 92, floatIndex: 4 },
    ],
    primaryColor: Colors.primary[500],
    bgTint: Colors.primary[50],
    ringColor: Colors.primary[200],
    bubbleBg: Colors.primary[50],
  },
  {
    key: "delivery",
    title: "Delivered in Minutes",
    subtitle:
      "Fresh meals from kitchen to doorstep, faster than you can set the table.",
    centerEmoji: "🛵",
    orbit: [
      { emoji: "📦", top: 10, right: 44, floatIndex: 0 },
      { emoji: "⏱️", top: 22, left: 22, floatIndex: 1 },
      { emoji: "✅", bottom: 20, right: 18, floatIndex: 2 },
      { emoji: "🏠", bottom: 28, left: 36, floatIndex: 3 },
      { emoji: "⚡", top: 74, right: 8, floatIndex: 4 },
    ],
    primaryColor: Colors.accent[500],
    bgTint: Colors.accent[50],
    ringColor: Colors.accent[200],
    bubbleBg: Colors.accent[50],
  },
  {
    key: "tracking",
    title: "Track Every Step",
    subtitle:
      "Follow your order live from the grill to your front door, never in the dark.",
    centerEmoji: "📍",
    orbit: [
      { emoji: "🗺️", top: 10, right: 34, floatIndex: 0 },
      { emoji: "👨‍🍳", top: 18, left: 18, floatIndex: 1 },
      { emoji: "🎉", bottom: 18, right: 26, floatIndex: 2 },
      { emoji: "🔔", bottom: 26, left: 42, floatIndex: 3 },
      { emoji: "⭐", top: 58, right: 10, floatIndex: 4 },
    ],
    primaryColor: Colors.primary[600],
    bgTint: Colors.primary[50],
    ringColor: Colors.primary[200],
    bubbleBg: Colors.primary[50],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// Hook: five independent float animations per illustration
// ─────────────────────────────────────────────────────────────────────────────

const FLOAT_CONFIGS: { amplitude: number; period: number; delay: number }[] = [
  { amplitude: 10, period: 1800, delay: 0 },
  { amplitude: 8, period: 2000, delay: 320 },
  { amplitude: 12, period: 1600, delay: 720 },
  { amplitude: 9, period: 2200, delay: 160 },
  { amplitude: 11, period: 1900, delay: 560 },
];

function useFloatSet() {
  const anims = useRef(FLOAT_CONFIGS.map(() => new Animated.Value(0))).current;

  useEffect(() => {
    const loops = FLOAT_CONFIGS.map((cfg, i) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(cfg.delay),
          Animated.timing(anims[i], {
            toValue: -cfg.amplitude,
            duration: cfg.period,
            useNativeDriver: true,
          }),
          Animated.timing(anims[i], {
            toValue: 0,
            duration: cfg.period,
            useNativeDriver: true,
          }),
        ]),
      ),
    );
    loops.forEach((l) => l.start());
    return () => loops.forEach((l) => l.stop());
  }, []);

  return anims;
}

// ─────────────────────────────────────────────────────────────────────────────
// Component: SlideIllustration
// ─────────────────────────────────────────────────────────────────────────────

function SlideIllustration({
  slide,
  visible,
}: {
  slide: SlideConfig;
  visible: boolean;
}) {
  const floatAnims = useFloatSet();

  // Center emoji pulse
  const pulse = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1.1,
          duration: 900,
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 1,
          duration: 900,
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, []);

  // Entrance: scale + opacity spring when slide becomes active
  const entry = useRef(new Animated.Value(visible ? 1 : 0)).current;
  useEffect(() => {
    Animated.spring(entry, {
      toValue: visible ? 1 : 0.75,
      tension: 50,
      friction: 7,
      useNativeDriver: true,
    }).start();
  }, [visible]);

  const entryScale = entry.interpolate({
    inputRange: [0.75, 1],
    outputRange: [0.9, 1],
  });

  const isDelivery = slide.key === "delivery";

  return (
    <Animated.View
      style={[
        illStyles.container,
        { opacity: entry, transform: [{ scale: entryScale }] },
      ]}
    >
      {/* Soft background disc */}
      <View style={[illStyles.bgDisc, { backgroundColor: slide.bgTint }]} />

      {/* Dashed orbit rings */}
      <View
        style={[
          illStyles.ring,
          illStyles.ring1,
          { borderColor: slide.ringColor },
        ]}
      />
      <View
        style={[
          illStyles.ring,
          illStyles.ring2,
          { borderColor: slide.ringColor },
        ]}
      />

      {/* Central glow circle */}
      <View
        style={[
          illStyles.centralCircle,
          { backgroundColor: slide.primaryColor },
          isDelivery ? Shadows.accent : Shadows.brand,
        ]}
      >
        <View
          style={[
            illStyles.innerRing,
            { backgroundColor: slide.primaryColor + "BB" },
          ]}
        />
      </View>

      {/* Center emoji (pulsing) */}
      <Animated.View
        style={[illStyles.absoluteCenter, { transform: [{ scale: pulse }] }]}
      >
        <Text style={illStyles.centerEmoji}>{slide.centerEmoji}</Text>
      </Animated.View>

      {/* Orbiting emoji bubbles */}
      {slide.orbit.map((item) => {
        const pos: Record<string, number> = {};
        if (item.top !== undefined) pos.top = item.top;
        if (item.bottom !== undefined) pos.bottom = item.bottom;
        if (item.left !== undefined) pos.left = item.left;
        if (item.right !== undefined) pos.right = item.right;

        return (
          <Animated.View
            key={item.emoji}
            style={[
              { position: "absolute", ...pos },
              { transform: [{ translateY: floatAnims[item.floatIndex] }] },
            ]}
          >
            <View
              style={[
                illStyles.orbitBubble,
                { backgroundColor: slide.bubbleBg },
              ]}
            >
              <Text style={illStyles.orbitEmoji}>{item.emoji}</Text>
            </View>
          </Animated.View>
        );
      })}
    </Animated.View>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Component: SplashView
// ─────────────────────────────────────────────────────────────────────────────

function SplashView({ opacity }: { opacity: Animated.Value }) {
  const logoScale = useRef(new Animated.Value(0.25)).current;
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const titleY = useRef(new Animated.Value(32)).current;
  const titleOp = useRef(new Animated.Value(0)).current;
  const taglineOp = useRef(new Animated.Value(0)).current;
  const logoFloat = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Continuous float on the logo mark
    Animated.loop(
      Animated.sequence([
        Animated.timing(logoFloat, {
          toValue: -10,
          duration: 1600,
          useNativeDriver: true,
        }),
        Animated.timing(logoFloat, {
          toValue: 0,
          duration: 1600,
          useNativeDriver: true,
        }),
      ]),
    ).start();

    // Reveal sequence
    Animated.sequence([
      Animated.parallel([
        Animated.spring(logoScale, {
          toValue: 1,
          tension: 55,
          friction: 7,
          useNativeDriver: true,
        }),
        Animated.timing(logoOpacity, {
          toValue: 1,
          duration: 280,
          useNativeDriver: true,
        }),
      ]),
      Animated.parallel([
        Animated.spring(titleY, {
          toValue: 0,
          tension: 60,
          friction: 8,
          useNativeDriver: true,
        }),
        Animated.timing(titleOp, {
          toValue: 1,
          duration: 320,
          useNativeDriver: true,
        }),
      ]),
      Animated.timing(taglineOp, {
        toValue: 1,
        duration: 350,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <Animated.View style={[splashStyles.root, { opacity }]}>
      {/* Decorative backdrop blobs */}
      <View style={splashStyles.dec1} />
      <View style={splashStyles.dec2} />
      <View style={splashStyles.dec3} />

      {/* Logo mark */}
      <Animated.View
        style={[
          splashStyles.logoMark,
          {
            opacity: logoOpacity,
            transform: [{ scale: logoScale }, { translateY: logoFloat }],
          },
        ]}
      >
        <Text style={splashStyles.logoEmoji}>🍽️</Text>
      </Animated.View>

      {/* Brand name */}
      <Animated.View
        style={{ opacity: titleOp, transform: [{ translateY: titleY }] }}
      >
        <Text style={splashStyles.brandName}>Feast</Text>
      </Animated.View>

      {/* Tagline */}
      <Animated.Text style={[splashStyles.tagline, { opacity: taglineOp }]}>
        Good food, delivered.
      </Animated.Text>
    </Animated.View>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Component: DotPaginator
// ─────────────────────────────────────────────────────────────────────────────

const DOT_W_ACTIVE = 24;
const DOT_W_INACTIVE = 8;
const DOT_H = 8;

function DotPaginator({
  count,
  current,
  color,
}: {
  count: number;
  current: number;
  color: string;
}) {
  return (
    <View style={dotStyles.row}>
      {Array.from({ length: count }).map((_, i) => (
        <View
          key={i}
          style={[
            dotStyles.dot,
            i === current
              ? { width: DOT_W_ACTIVE, backgroundColor: color }
              : { width: DOT_W_INACTIVE, backgroundColor: Colors.neutral[300] },
          ]}
        />
      ))}
    </View>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Main: OnboardScreen
// ─────────────────────────────────────────────────────────────────────────────

const OnboardScreen = () => {
  const navigation = useNavigation<any>();
  const [idx, setIdx] = useState(0);
  const flatRef = useRef<FlatList<SlideConfig>>(null);

  const splashOp = useRef(new Animated.Value(1)).current;
  const onboardOp = useRef(new Animated.Value(0)).current;
  const [splashVisible, setSplashVisible] = useState(true);

  // After 2.2 s, cross-fade splash → onboarding
  useEffect(() => {
    const t = setTimeout(() => {
      Animated.parallel([
        Animated.timing(splashOp, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(onboardOp, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
      ]).start(() => setSplashVisible(false));
    }, 2200);
    return () => clearTimeout(t);
  }, []);

  const goAuth = useCallback(() => {
    navigation.reset({ index: 0, routes: [{ name: "Home" }] });
  }, [navigation]);

  const handleNext = useCallback(() => {
    if (idx < SLIDES.length - 1) {
      LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
      const next = idx + 1;
      flatRef.current?.scrollToIndex({ index: next, animated: true });
      setIdx(next);
    } else {
      goAuth();
    }
  }, [idx, goAuth]);

  const handleScroll = useCallback(
    (e: { nativeEvent: { contentOffset: { x: number } } }) => {
      const newIdx = Math.round(e.nativeEvent.contentOffset.x / SW);
      if (newIdx !== idx) {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        setIdx(newIdx);
      }
    },
    [idx],
  );

  const isLast = idx === SLIDES.length - 1;
  const slide = SLIDES[idx];

  return (
    <View style={styles.root}>
      {/* ── Splash ─────────────────────────────── */}
      {splashVisible && <SplashView opacity={splashOp} />}

      {/* ── Onboarding ─────────────────────────── */}
      <Animated.View
        pointerEvents={splashVisible ? "none" : "auto"}
        style={[StyleSheet.absoluteFillObject, { opacity: onboardOp }]}
      >
        {/* Slides */}
        <View style={{ flex: 1 }}>
          <FlatList
            ref={flatRef}
            data={SLIDES}
            horizontal
            pagingEnabled
            scrollEnabled
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.key}
            getItemLayout={(_, index) => ({
              length: SW,
              offset: SW * index,
              index,
            })}
            onMomentumScrollEnd={handleScroll}
            renderItem={({ item, index }) => (
              <View style={styles.slide}>
                {/* Illustration */}
                <View style={styles.illustrationWrap}>
                  <SlideIllustration slide={item} visible={index === idx} />
                </View>

                {/* Text */}
                <View style={styles.textWrap}>
                  <Text style={styles.slideTitle}>{item.title}</Text>
                  <Text style={styles.slideSubtitle}>{item.subtitle}</Text>
                </View>
              </View>
            )}
          />
        </View>

        {/* Controls */}
        <View style={styles.controls}>
          <DotPaginator
            count={SLIDES.length}
            current={idx}
            color={slide.primaryColor}
          />

          <View style={styles.btnRow}>
            {!isLast ? (
              <Pressable onPress={goAuth} style={styles.skipBtn}>
                <Text style={styles.skipText}>Skip</Text>
              </Pressable>
            ) : (
              <View style={{ flex: 1 }} />
            )}

            <Pressable
              onPress={handleNext}
              style={({ pressed }) => [
                styles.nextBtn,
                {
                  backgroundColor: slide.primaryColor,
                  opacity: pressed ? 0.82 : 1,
                },
              ]}
            >
              <Text style={styles.nextText}>
                {isLast ? "Get Started" : "Next  →"}
              </Text>
            </Pressable>
          </View>
        </View>
      </Animated.View>
    </View>
  );
};

export default OnboardScreen;

// ─────────────────────────────────────────────────────────────────────────────
// StyleSheets
// ─────────────────────────────────────────────────────────────────────────────

const splashStyles = StyleSheet.create({
  root: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: Colors.primary[900],
    alignItems: "center",
    justifyContent: "center",
    zIndex: 10,
  },
  // Decorative blobs
  dec1: {
    position: "absolute",
    width: 320,
    height: 320,
    borderRadius: 160,
    backgroundColor: Colors.primary[700],
    top: -90,
    right: -90,
    opacity: 0.55,
  },
  dec2: {
    position: "absolute",
    width: 210,
    height: 210,
    borderRadius: 105,
    backgroundColor: Colors.primary[800],
    bottom: -50,
    left: -65,
    opacity: 0.45,
  },
  dec3: {
    position: "absolute",
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.primary[500],
    bottom: 130,
    right: 44,
    opacity: 0.25,
  },
  // Logo
  logoMark: {
    width: 112,
    height: 112,
    borderRadius: 56,
    backgroundColor: "rgba(255, 255, 255, 0.13)",
    borderWidth: 2,
    borderColor: "rgba(255, 255, 255, 0.22)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing[2],
  },
  logoEmoji: {
    fontSize: 58,
  },
  // Brand name
  brandName: {
    fontSize: FontSize["4xl"],
    fontWeight: FontWeight.extraBold,
    color: "#FDFAF6",
    letterSpacing: -1.2,
    textAlign: "center",
    marginTop: Spacing[3],
  },
  tagline: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.regular,
    color: "rgba(253, 250, 246, 0.68)",
    textAlign: "center",
    marginTop: Spacing[2],
    letterSpacing: 0.3,
  },
});

const illStyles = StyleSheet.create({
  container: {
    width: ILL_SIZE,
    height: ILL_SIZE,
    alignItems: "center",
    justifyContent: "center",
  },
  bgDisc: {
    position: "absolute",
    width: ILL_SIZE * 0.82,
    height: ILL_SIZE * 0.82,
    borderRadius: (ILL_SIZE * 0.82) / 2,
  },
  ring: {
    position: "absolute",
    borderRadius: 9999,
    borderStyle: "dashed",
  },
  ring1: {
    width: ILL_SIZE * 0.72,
    height: ILL_SIZE * 0.72,
    borderWidth: 1.5,
  },
  ring2: {
    width: ILL_SIZE * 0.9,
    height: ILL_SIZE * 0.9,
    borderWidth: 1,
    opacity: 0.35,
  },
  centralCircle: {
    width: 144,
    height: 144,
    borderRadius: 72,
    alignItems: "center",
    justifyContent: "center",
  },
  innerRing: {
    width: 110,
    height: 110,
    borderRadius: 55,
  },
  absoluteCenter: {
    position: "absolute",
    alignItems: "center",
    justifyContent: "center",
  },
  centerEmoji: {
    fontSize: 54,
  },
  orbitBubble: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: "center",
    justifyContent: "center",
    // Subtle card shadow
    elevation: 2,
    shadowColor: Colors.neutral[900],
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  orbitEmoji: {
    fontSize: 26,
  },
});

const dotStyles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: Spacing[4],
  },
  dot: {
    height: DOT_H,
    borderRadius: DOT_H / 2,
  },
});

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.surface.background,
  },
  slide: {
    width: SW,
    flex: 1,
    alignItems: "center",
    paddingTop: Spacing[6],
  },
  illustrationWrap: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    maxHeight: SH * 0.52,
  },
  textWrap: {
    width: "100%",
    paddingHorizontal: Spacing.pagePaddingH,
    paddingBottom: Spacing[4],
  },
  slideTitle: {
    fontSize: FontSize["2xl"],
    fontWeight: FontWeight.bold,
    color: Colors.text.primary,
    letterSpacing: -0.5,
    marginBottom: Spacing[2],
  },
  slideSubtitle: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.regular,
    color: Colors.text.secondary,
    lineHeight: FontSize.base * 1.65,
  },
  controls: {
    paddingHorizontal: Spacing.pagePaddingH,
    paddingBottom: Spacing.bottomSafeArea + Spacing[4],
    paddingTop: Spacing[4],
    backgroundColor: Colors.surface.background,
  },
  btnRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  skipBtn: {
    paddingVertical: Spacing[3.5],
    paddingHorizontal: Spacing[4],
  },
  skipText: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.medium,
    color: Colors.text.secondary,
  },
  nextBtn: {
    borderRadius: Radius.button,
    paddingVertical: Spacing[3.5],
    paddingHorizontal: Spacing[8],
    // Brand shadow (inline to avoid const-spread issues in RN StyleSheet)
    elevation: 6,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.32,
    shadowRadius: 12,
  },
  nextText: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.bold,
    color: Colors.text.onPrimary,
  },
});
