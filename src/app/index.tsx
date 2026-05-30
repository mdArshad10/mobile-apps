/* Hallmark · component: page · genre: modern-minimal · theme: custom-midnight-obsidian
 * states: default · active
 * contrast: pass (46–50)
 */

import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import React from "react";
import {
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import {
  defaultTheme,
  fonts,
  fontSizes,
  fontWeights,
  radius,
  spacing,
} from "../style";

export default function Onboarding() {
  const router = useRouter();
  const { palette, syntax, typography, layout } = defaultTheme;

  // Real React custom hook copy logic
  const handleLaunch = async () => {
    await AsyncStorage.setItem("isLandingOnPage", "true");
    router.push("/home");
  };

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: palette.background }]}
    >
      <StatusBar
        barStyle="light-content"
        backgroundColor={palette.background}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* 1. Header Branding Navigation (Simulating a premium IDE terminal header) */}
        <View style={[layout.rowBetween, styles.header]}>
          <View style={layout.rowStart}>
            <View
              style={[
                styles.brandLogo,
                {
                  backgroundColor: palette.primaryMuted,
                  borderColor: palette.primary,
                },
              ]}
            >
              <Text style={[styles.logoText, { color: palette.accent }]}>
                V
              </Text>
            </View>
            <View style={styles.brandTextWrapper}>
              <Text style={[styles.brandTitle, { color: palette.text }]}>
                VAULT.DEV
              </Text>
              <Text
                style={[styles.brandSubtitle, { color: palette.textMuted }]}
              >
                v1.0.0
              </Text>
            </View>
          </View>

          {/* Network / Offline-First Glowing Status Badge */}
          <View
            style={[layout.rowStart, layout.gapXXS, styles.statusContainer]}
          >
            <View
              style={[styles.statusDot, { backgroundColor: palette.success }]}
            />
            <Text style={[styles.statusText, { color: palette.textSecondary }]}>
              LOCAL_ONLY
            </Text>
          </View>
        </View>

        {/* 2. Hero Section (Typographic emphasis with strong scale & weight contrast) */}
        <View style={styles.heroContainer}>
          <Text style={[typography.h1, styles.heroTitle]}>
            Your Second Brain{"\n"}
            <Text style={{ color: palette.accent }}>for Code Snippets.</Text>
          </Text>
          <Text style={[typography.bodySecondary, styles.heroDescription]}>
            Save, organize, and retrieve syntax in milliseconds. Encrypted local
            vault with zero latency. Built for late-night productivity.
          </Text>
        </View>

        {/* 3. Interactive Mock Workbench (Active syntax-highlighted code editor) */}
        <View style={[layout.editorContainer, styles.workbench]}>
          {/* Header with macOS style window controls and TypeScript badge */}
          <View style={layout.editorHeader}>
            <View style={[layout.rowStart, layout.gapXXS]}>
              <View
                style={[styles.windowDot, { backgroundColor: palette.error }]}
              />
              <View
                style={[styles.windowDot, { backgroundColor: palette.warning }]}
              />
              <View
                style={[styles.windowDot, { backgroundColor: palette.success }]}
              />
            </View>
            <Text
              style={[styles.editorTitle, { color: palette.textSecondary }]}
            >
              useClipboard.ts
            </Text>
            <View
              style={[
                layout.badge,
                {
                  borderColor: palette.border,
                  backgroundColor: palette.surface,
                },
              ]}
            >
              <Text style={[layout.badgeText, { color: palette.accent }]}>
                TypeScript
              </Text>
            </View>
          </View>

          {/* Code body rendering our custom React hook */}
          <View style={layout.editorBody}>
            {/* Line 1 */}
            <View style={layout.editorLine}>
              <Text style={layout.editorLineNumber}>1</Text>
              <Text style={layout.editorLineContent} numberOfLines={1}>
                <Text style={{ color: syntax.keyword }}>import</Text>
                <Text style={{ color: palette.text }}>{" { useState } "}</Text>
                <Text style={{ color: syntax.keyword }}>from</Text>
                <Text style={{ color: syntax.string }}>
                  &quot; react &quot;
                </Text>
                <Text style={{ color: palette.text }}>;</Text>
              </Text>
            </View>

            {/* Line 2 */}
            <View style={layout.editorLine}>
              <Text style={layout.editorLineNumber}>2</Text>
              <Text style={layout.editorLineContent} numberOfLines={1}>
                <Text style={{ color: syntax.keyword }}>export</Text>
                <Text style={{ color: syntax.keyword }}> function</Text>
                <Text style={{ color: syntax.function }}> useClipboard</Text>
                <Text style={{ color: palette.text }}>(timeout = </Text>
                <Text style={{ color: syntax.number }}>2000</Text>
                <Text style={{ color: palette.text }}>) &#123;</Text>
              </Text>
            </View>

            {/* Line 3 */}
            <View style={layout.editorLine}>
              <Text style={layout.editorLineNumber}>3</Text>
              <Text style={layout.editorLineContent} numberOfLines={1}>
                <Text style={{ color: palette.text }}> </Text>
                <Text style={{ color: syntax.keyword }}>const</Text>
                <Text style={{ color: palette.text }}>
                  {" "}
                  [copied, setCopied] ={" "}
                </Text>
                <Text style={{ color: syntax.function }}>useState</Text>
                <Text style={{ color: palette.text }}>(</Text>
                <Text style={{ color: syntax.keyword }}>false</Text>
                <Text style={{ color: palette.text }}>);</Text>
              </Text>
            </View>

            {/* Line 4 */}
            <View style={layout.editorLine}>
              <Text style={layout.editorLineNumber}>4</Text>
              <Text style={layout.editorLineContent} numberOfLines={1}>
                <Text style={{ color: palette.text }}> </Text>
                <Text style={{ color: syntax.keyword }}>const</Text>
                <Text style={{ color: syntax.function }}> copy</Text>
                <Text style={{ color: palette.text }}>
                  {" "}
                  = (text) =&gt; &#123;
                </Text>
              </Text>
            </View>

            {/* Line 5 */}
            <View style={layout.editorLine}>
              <Text style={layout.editorLineNumber}>5</Text>
              <Text style={layout.editorLineContent} numberOfLines={1}>
                <Text style={{ color: palette.text }}> Clipboard.</Text>
                <Text style={{ color: syntax.function }}>setString</Text>
                <Text style={{ color: palette.text }}>(text);</Text>
              </Text>
            </View>

            {/* Line 6 */}
            <View style={layout.editorLine}>
              <Text style={layout.editorLineNumber}>6</Text>
              <Text style={layout.editorLineContent} numberOfLines={1}>
                <Text style={{ color: palette.text }}> </Text>
                <Text style={{ color: syntax.function }}>setCopied</Text>
                <Text style={{ color: palette.text }}>(</Text>
                <Text style={{ color: syntax.keyword }}>true</Text>
                <Text style={{ color: palette.text }}>);</Text>
              </Text>
            </View>

            {/* Line 7 */}
            <View style={layout.editorLine}>
              <Text style={layout.editorLineNumber}>7</Text>
              <Text style={layout.editorLineContent} numberOfLines={1}>
                <Text style={{ color: palette.text }}> &#125;;</Text>
              </Text>
            </View>

            {/* Line 8 */}
            <View style={layout.editorLine}>
              <Text style={layout.editorLineNumber}>8</Text>
              <Text style={layout.editorLineContent} numberOfLines={1}>
                <Text style={{ color: palette.text }}> </Text>
                <Text style={{ color: syntax.keyword }}>return</Text>
                <Text style={{ color: palette.text }}>
                  {" "}
                  &#123; copied, copy &#125;;
                </Text>
              </Text>
            </View>

            {/* Line 9 */}
            <View style={layout.editorLine}>
              <Text style={layout.editorLineNumber}>9</Text>
              <Text style={layout.editorLineContent} numberOfLines={1}>
                <Text style={{ color: palette.text }}>&#125;</Text>
              </Text>
            </View>
          </View>
        </View>

        {/* 4. Action Area (Single premium primary CTA with elegant pressable micro-interactions) */}
        <View style={styles.actionContainer}>
          <Pressable
            onPress={handleLaunch}
            style={({ pressed }) => [
              layout.btnPrimary,
              styles.primaryBtn,
              pressed && {
                backgroundColor: palette.primaryHover,
                transform: [{ translateY: 1 }],
              },
            ]}
          >
            <Text style={[layout.btnTextPrimary, styles.primaryBtnText]}>
              Launch Vault
            </Text>
            <Text style={[styles.btnArrow, { color: "#FFFFFF" }]}> →</Text>
          </Pressable>
        </View>

        {/* 5. Axioms / Highlight Grid (Tactical features mapping high-legibility guidelines) */}
        <View style={styles.featuresContainer}>
          {/* Card 1 */}
          <View
            style={[
              layout.card,
              styles.featureCard,
              { borderColor: palette.border },
            ]}
          >
            <Text
              style={[
                typography.h3,
                styles.featureTitle,
                { color: palette.text },
              ]}
            >
              ⚡ <Text style={{ color: palette.accent }}>120ms</Text> Local
              Retrieval
            </Text>
            <Text
              style={[typography.caption, { color: palette.textSecondary }]}
            >
              No spinlocks, no server delay. Immediate access to your saved
              syntax.
            </Text>
          </View>

          {/* Card 2 */}
          <View
            style={[
              layout.card,
              styles.featureCard,
              { borderColor: palette.border },
            ]}
          >
            <Text
              style={[
                typography.h3,
                styles.featureTitle,
                { color: palette.text },
              ]}
            >
              🔒 Sync & Secure
            </Text>
            <Text
              style={[typography.caption, { color: palette.textSecondary }]}
            >
              Strict local storage with voluntary encrypted keys for backup.
            </Text>
          </View>

          {/* Card 3 */}
          <View
            style={[
              layout.card,
              styles.featureCard,
              { borderColor: palette.border },
            ]}
          >
            <Text
              style={[
                typography.h3,
                styles.featureTitle,
                { color: palette.text },
              ]}
            >
              ⌨️ Terminal Search
            </Text>
            <Text
              style={[typography.caption, { color: palette.textSecondary }]}
            >
              Blazing fast keyboard-ready filter to locate exact modules
              instantly.
            </Text>
          </View>
        </View>

        {/* 6. Footer (Subtle developer details and vault state status) */}
        <View style={styles.footer}>
          <Text style={[typography.caption, { color: palette.textMuted }]}>
            © 2026 Vault.dev Inc. All rights reserved.
          </Text>
          <Text
            style={[
              typography.caption,
              styles.statusBarText,
              { color: palette.primary },
            ]}
          >
            VAULT_STATUS // SHIELDED_READY
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  scrollContainer: {
    paddingHorizontal: spacing.md,
    paddingTop: Platform.OS === "ios" ? spacing.sm : spacing.lg,
    paddingBottom: spacing.xxl,
  },
  header: {
    paddingVertical: spacing.md,
    marginBottom: spacing.lg,
  },
  brandLogo: {
    width: 36,
    height: 36,
    borderRadius: radius.md,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
    marginRight: spacing.sm,
  },
  logoText: {
    fontFamily: fonts.mono,
    fontSize: fontSizes.xl,
    fontWeight: fontWeights.bold,
  },
  brandTextWrapper: {
    justifyContent: "center",
  },
  brandTitle: {
    fontFamily: fonts.sans,
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.bold,
    letterSpacing: 1,
  },
  brandSubtitle: {
    fontFamily: fonts.mono,
    fontSize: fontSizes.xxs,
    marginTop: 2,
  },
  statusContainer: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: "#1E1B2D",
    backgroundColor: "#110F1A",
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  statusText: {
    fontFamily: fonts.mono,
    fontSize: fontSizes.xxs,
    fontWeight: fontWeights.semibold,
    letterSpacing: 0.5,
  },
  heroContainer: {
    marginBottom: spacing.xl,
  },
  heroTitle: {
    fontSize: 32,
    lineHeight: 40,
    fontWeight: fontWeights.bold,
    letterSpacing: -0.5,
    marginBottom: spacing.md,
  },
  heroDescription: {
    fontSize: fontSizes.base,
    lineHeight: 22,
    maxWidth: "90%",
  },
  workbench: {
    marginBottom: spacing.xl,
  },
  windowDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  editorTitle: {
    fontFamily: fonts.mono,
    fontSize: fontSizes.xs,
  },
  actionContainer: {
    marginBottom: spacing.xl,
  },
  primaryBtn: {
    width: "100%",
    height: 52,
    borderRadius: radius.md,
  },
  primaryBtnText: {
    fontSize: fontSizes.md,
    fontWeight: fontWeights.bold,
  },
  btnArrow: {
    fontSize: fontSizes.md,
    fontWeight: fontWeights.bold,
  },
  featuresContainer: {
    gap: spacing.xs,
    marginBottom: spacing.xl,
  },
  featureCard: {
    marginBottom: 0,
    padding: spacing.md,
  },
  featureTitle: {
    fontSize: fontSizes.base,
    fontWeight: fontWeights.semibold,
    marginBottom: spacing.xxs,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#1E1B2D",
    paddingTop: spacing.lg,
  },
  statusBarText: {
    fontFamily: fonts.mono,
    fontWeight: fontWeights.semibold,
  },
});
