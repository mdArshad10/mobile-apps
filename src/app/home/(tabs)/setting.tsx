import { SymbolView } from "expo-symbols";
import React, { useState } from "react";
import {
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  defaultTheme,
  fonts,
  fontSizes,
  fontWeights,
  radius,
  spacing,
} from "../../../style";

export default function SettingScreen() {
  const insets = useSafeAreaInsets();
  const { palette, typography, layout } = defaultTheme;

  // Profile States
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [profileName, setProfileName] = useState("Alex Rivera");
  const [profileEmail, setProfileEmail] = useState("alex@dev.io");

  // Editor Sizing & Slices
  const [editorTheme, setEditorTheme] = useState("Midnight Obsidian");
  const [fontSize, setFontSize] = useState(14);
  const [tabSize, setTabSize] = useState<2 | 4>(2);
  const [lineWrapping, setLineWrapping] = useState(true);

  // Sync / Cloud States
  const [autoSync, setAutoSync] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastBackup, setLastBackup] = useState("Today at 10:15 PM");
  const [isGithubLinked, setIsGithubLinked] = useState(true);

  // Storage / Cache States
  const [cacheSize, setCacheSize] = useState("2.4 MB");

  // Toast Status
  const [toast, setToast] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast(null);
    }, 2500);
  };

  // Sync Action Handler
  const handleSyncNow = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      const now = new Date();
      const timeStr = now.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });
      setLastBackup(`Today at ${timeStr}`);
      triggerToast("Sandbox configurations synced successfully");
    }, 1200);
  };

  // Cache Clear Handler
  const handleClearCache = () => {
    if (cacheSize === "0 B") {
      triggerToast("Cache is already empty");
      return;
    }
    setCacheSize("0 B");
    triggerToast("Cache cleared successfully");
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: palette.background }]}
    >
      <StatusBar
        barStyle="light-content"
        backgroundColor={palette.background}
      />

      {/* Screen Title */}
      <View
        style={[
          styles.header,
          { paddingTop: Math.max(insets.top, spacing.sm) },
        ]}
      >
        <Text style={[typography.h2, { color: palette.text }]}>Settings</Text>
        <Text
          style={[
            typography.caption,
            { color: palette.textSecondary, marginTop: 2 },
          ]}
        >
          Customize editor layout, developer profile, and local database backups
        </Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* PROFILE SECTION CARD */}
        <View
          style={[
            layout.card,
            styles.profileCard,
            { borderColor: palette.border },
          ]}
        >
          {!isEditingProfile ? (
            <View style={[layout.rowBetween, styles.profileSummaryRow]}>
              <View style={[layout.rowStart, styles.profileIdentityRow]}>
                {/* Avatar Initial Circle */}
                <View
                  style={[
                    styles.avatarCircle,
                    {
                      backgroundColor: palette.primaryMuted,
                      borderColor: palette.primary,
                    },
                  ]}
                >
                  <Text style={[styles.avatarText, { color: palette.accent }]}>
                    {profileName
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .toUpperCase()}
                  </Text>
                </View>

                <View style={styles.profileTextBlock}>
                  <View style={styles.profileNameRow}>
                    <Text
                      numberOfLines={1}
                      style={[typography.h3, styles.profileNameText]}
                    >
                      {profileName}
                    </Text>
                    <View
                      style={[
                        layout.badge,
                        styles.profileBadge,
                        {
                          borderColor: palette.accent,
                          backgroundColor: "rgba(167, 139, 250, 0.1)",
                        },
                      ]}
                    >
                      <Text
                        style={[
                          layout.badgeText,
                          { color: palette.accent, fontSize: 10 },
                        ]}
                      >
                        Pro Developer
                      </Text>
                    </View>
                  </View>
                  <Text
                    numberOfLines={1}
                    style={[
                      typography.caption,
                      { color: palette.textSecondary, marginTop: 2 },
                    ]}
                  >
                    {profileEmail}
                  </Text>
                </View>
              </View>

              <Pressable
                onPress={() => setIsEditingProfile(true)}
                style={({ pressed }) => [
                  styles.iconBtn,
                  pressed && { backgroundColor: palette.surfaceElevated },
                ]}
              >
                <SymbolView
                  name={{ ios: "pencil", android: "edit" }}
                  size={16}
                  tintColor={palette.accent}
                />
              </Pressable>
            </View>
          ) : (
            <View style={styles.editProfileContainer}>
              <Text
                style={[
                  typography.label,
                  { color: palette.accent, marginBottom: spacing.xs },
                ]}
              >
                Edit Profile Identity
              </Text>

              <View style={layout.inputWrapper}>
                <Text style={layout.inputLabel}>Full Name</Text>
                <TextInput
                  value={profileName}
                  onChangeText={setProfileName}
                  placeholder="Enter your name"
                  placeholderTextColor={palette.textMuted}
                  style={layout.inputField}
                />
              </View>

              <View style={layout.inputWrapper}>
                <Text style={layout.inputLabel}>Email Address</Text>
                <TextInput
                  value={profileEmail}
                  onChangeText={setProfileEmail}
                  placeholder="Enter email address"
                  placeholderTextColor={palette.textMuted}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  style={layout.inputField}
                />
              </View>

              <View
                style={[
                  layout.rowStart,
                  { gap: spacing.sm, marginTop: spacing.xxs },
                ]}
              >
                <Pressable
                  onPress={() => {
                    setIsEditingProfile(false);
                    triggerToast("Profile details updated");
                  }}
                  style={({ pressed }) => [
                    layout.btnPrimary,
                    { paddingVertical: spacing.xs, flex: 1 },
                    pressed && { opacity: 0.9 },
                  ]}
                >
                  <Text style={layout.btnTextPrimary}>Save</Text>
                </Pressable>
                <Pressable
                  onPress={() => setIsEditingProfile(false)}
                  style={({ pressed }) => [
                    layout.btnSecondary,
                    {
                      paddingVertical: spacing.xs,
                      flex: 1,
                      borderColor: palette.border,
                    },
                    pressed && { opacity: 0.9 },
                  ]}
                >
                  <Text
                    style={[layout.btnText, { color: palette.textSecondary }]}
                  >
                    Cancel
                  </Text>
                </Pressable>
              </View>
            </View>
          )}
        </View>

        {/* EDITOR PREFERENCES GROUP */}
        <Text style={[styles.sectionTitle, { color: palette.textMuted }]}>
          Editor Configuration
        </Text>
        <View
          style={[
            layout.card,
            styles.groupCard,
            { borderColor: palette.border },
          ]}
        >
          {/* Accent Theme Selector */}
          <View style={styles.settingRow}>
            <View style={styles.settingCopy}>
              <Text
                numberOfLines={1}
                style={[typography.body, { fontWeight: fontWeights.medium }]}
              >
                Syntax Theme
              </Text>
              <Text
                style={[
                  typography.caption,
                  { color: palette.textSecondary, marginTop: 2 },
                ]}
              >
                Visual syntax theme for local files editor
              </Text>
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.themeBadgeScroll}
            >
              {["Midnight Obsidian", "Tokyo Night", "Monokai", "Nord"].map(
                (theme) => {
                  const isSel = editorTheme === theme;
                  return (
                    <Pressable
                      key={theme}
                      onPress={() => {
                        setEditorTheme(theme);
                        triggerToast(`Theme set to ${theme}`);
                      }}
                      style={[
                        styles.themeBadge,
                        {
                          backgroundColor: isSel
                            ? palette.primaryMuted
                            : palette.surfaceElevated,
                          borderColor: isSel ? palette.primary : palette.border,
                        },
                      ]}
                    >
                      <Text
                        style={[
                          typography.caption,
                          {
                            color: isSel
                              ? palette.accent
                              : palette.textSecondary,
                            fontWeight: isSel
                              ? fontWeights.semibold
                              : fontWeights.regular,
                          },
                        ]}
                      >
                        {theme}
                      </Text>
                    </Pressable>
                  );
                },
              )}
            </ScrollView>
          </View>

          {/* Divider */}
          <View
            style={[styles.cardDivider, { backgroundColor: palette.border }]}
          />

          {/* Font Size Counter */}
          <View style={[layout.rowBetween, styles.settingRow]}>
            <View style={styles.settingCopy}>
              <Text
                numberOfLines={1}
                style={[typography.body, { fontWeight: fontWeights.medium }]}
              >
                Font Sizing
              </Text>
              <Text
                style={[
                  typography.caption,
                  { color: palette.textSecondary, marginTop: 2 },
                ]}
              >
                Manage reading text size inside code viewport
              </Text>
            </View>

            <View style={styles.counterControl}>
              <Pressable
                onPress={() => {
                  if (fontSize > 10) setFontSize((prev) => prev - 1);
                }}
                disabled={fontSize <= 10}
                style={({ pressed }) => [
                  styles.counterBtn,
                  {
                    backgroundColor: palette.surfaceElevated,
                    borderColor: palette.border,
                  },
                  pressed && { opacity: 0.8 },
                ]}
              >
                <Text style={[styles.counterBtnText, { color: palette.text }]}>
                  -
                </Text>
              </Pressable>

              <Text
                style={[
                  typography.body,
                  {
                    fontWeight: fontWeights.bold,
                    width: 24,
                    textAlign: "center",
                  },
                ]}
              >
                {fontSize}
              </Text>

              <Pressable
                onPress={() => {
                  if (fontSize < 24) setFontSize((prev) => prev + 1);
                }}
                disabled={fontSize >= 24}
                style={({ pressed }) => [
                  styles.counterBtn,
                  {
                    backgroundColor: palette.surfaceElevated,
                    borderColor: palette.border,
                  },
                  pressed && { opacity: 0.8 },
                ]}
              >
                <Text style={[styles.counterBtnText, { color: palette.text }]}>
                  +
                </Text>
              </Pressable>
            </View>
          </View>

          {/* Divider */}
          <View
            style={[styles.cardDivider, { backgroundColor: palette.border }]}
          />

          {/* Tab Slices Picker */}
          <View style={[layout.rowBetween, styles.settingRow]}>
            <View style={styles.settingCopy}>
              <Text
                numberOfLines={1}
                style={[typography.body, { fontWeight: fontWeights.medium }]}
              >
                Tab Width
              </Text>
              <Text
                style={[
                  typography.caption,
                  { color: palette.textSecondary, marginTop: 2 },
                ]}
              >
                Spacing count for tab indents
              </Text>
            </View>

            <View
              style={[
                layout.rowStart,
                styles.segmentedControl,
                { backgroundColor: palette.surfaceElevated },
              ]}
            >
              <Pressable
                onPress={() => {
                  setTabSize(2);
                  triggerToast("Indent set to 2 spaces");
                }}
                style={[
                  styles.segmentedItem,
                  tabSize === 2 && {
                    backgroundColor: palette.primary,
                    borderRadius: radius.sm,
                  },
                ]}
              >
                <Text
                  style={[
                    typography.caption,
                    {
                      color: tabSize === 2 ? "#FFFFFF" : palette.textSecondary,
                      fontWeight:
                        tabSize === 2
                          ? fontWeights.semibold
                          : fontWeights.regular,
                    },
                  ]}
                >
                  2 Spaces
                </Text>
              </Pressable>
              <Pressable
                onPress={() => {
                  setTabSize(4);
                  triggerToast("Indent set to 4 spaces");
                }}
                style={[
                  styles.segmentedItem,
                  tabSize === 4 && {
                    backgroundColor: palette.primary,
                    borderRadius: radius.sm,
                  },
                ]}
              >
                <Text
                  style={[
                    typography.caption,
                    {
                      color: tabSize === 4 ? "#FFFFFF" : palette.textSecondary,
                      fontWeight:
                        tabSize === 4
                          ? fontWeights.semibold
                          : fontWeights.regular,
                    },
                  ]}
                >
                  4 Spaces
                </Text>
              </Pressable>
            </View>
          </View>

          {/* Divider */}
          <View
            style={[styles.cardDivider, { backgroundColor: palette.border }]}
          />

          {/* Line Wrap Switch */}
          <View style={[layout.rowBetween, styles.settingRow]}>
            <View style={styles.settingCopy}>
              <Text
                numberOfLines={1}
                style={[typography.body, { fontWeight: fontWeights.medium }]}
              >
                Line Wrapping
              </Text>
              <Text
                style={[
                  typography.caption,
                  { color: palette.textSecondary, marginTop: 2 },
                ]}
              >
                Wrap long strings of code to fit container width
              </Text>
            </View>

            <Pressable
              onPress={() => {
                setLineWrapping(!lineWrapping);
                triggerToast(
                  lineWrapping ? "Line wrap disabled" : "Line wrap enabled",
                );
              }}
              style={[
                styles.customSwitchBG,
                {
                  backgroundColor: lineWrapping
                    ? palette.primary
                    : palette.surfaceMuted,
                },
              ]}
            >
              <View
                style={[
                  styles.customSwitchCircle,
                  {
                    backgroundColor: "#FFFFFF",
                    transform: [{ translateX: lineWrapping ? 18 : 2 }],
                  },
                ]}
              />
            </Pressable>
          </View>
        </View>

        {/* BACKUP & SYNC GROUP */}
        <Text style={[styles.sectionTitle, { color: palette.textMuted }]}>
          GitHub Integration & Backup
        </Text>
        <View
          style={[
            layout.card,
            styles.groupCard,
            { borderColor: palette.border },
          ]}
        >
          {/* GitHub Connection */}
          <View style={[layout.rowBetween, styles.settingRow]}>
            <View style={[layout.rowStart, styles.integrationInfoRow]}>
              <View
                style={[
                  styles.integrationIconCircle,
                  { backgroundColor: palette.surfaceElevated },
                ]}
              >
                <SymbolView
                  name={{ ios: "link", android: "link" }}
                  size={16}
                  tintColor={
                    isGithubLinked ? palette.accent : palette.textMuted
                  }
                />
              </View>
              <View style={styles.integrationTextBlock}>
                <Text
                  numberOfLines={1}
                  style={[typography.body, { fontWeight: fontWeights.medium }]}
                >
                  GitHub Repository Sync
                </Text>
                <Text
                  numberOfLines={1}
                  style={[
                    typography.caption,
                    { color: palette.textSecondary, marginTop: 2 },
                  ]}
                >
                  {isGithubLinked
                    ? "Connected as @alexrivera"
                    : "Not connected to repository"}
                </Text>
              </View>
            </View>

            <Pressable
              onPress={() => {
                setIsGithubLinked(!isGithubLinked);
                triggerToast(
                  isGithubLinked
                    ? "GitHub connection unlinked"
                    : "GitHub repository connected",
                );
              }}
              style={({ pressed }) => [
                layout.badge,
                {
                  borderColor: isGithubLinked ? palette.error : palette.primary,
                  backgroundColor: isGithubLinked
                    ? "rgba(239, 68, 68, 0.05)"
                    : palette.primaryMuted,
                  paddingVertical: 6,
                  paddingHorizontal: spacing.sm,
                },
                pressed && { opacity: 0.8 },
              ]}
            >
              <Text
                style={[
                  layout.badgeText,
                  {
                    color: isGithubLinked ? palette.error : palette.accent,
                    fontSize: 11,
                  },
                ]}
              >
                {isGithubLinked ? "Disconnect" : "Connect"}
              </Text>
            </Pressable>
          </View>

          {/* Divider */}
          <View
            style={[styles.cardDivider, { backgroundColor: palette.border }]}
          />

          {/* Auto Backup Switch */}
          <View style={[layout.rowBetween, styles.settingRow]}>
            <View style={styles.settingCopy}>
              <Text
                numberOfLines={1}
                style={[typography.body, { fontWeight: fontWeights.medium }]}
              >
                Auto Sync
              </Text>
              <Text
                style={[
                  typography.caption,
                  { color: palette.textSecondary, marginTop: 2 },
                ]}
              >
                Periodically save modifications to GitHub
              </Text>
            </View>

            <Pressable
              onPress={() => {
                setAutoSync(!autoSync);
                triggerToast(
                  autoSync ? "Auto Sync disabled" : "Auto Sync enabled",
                );
              }}
              style={[
                styles.customSwitchBG,
                {
                  backgroundColor: autoSync
                    ? palette.primary
                    : palette.surfaceMuted,
                },
              ]}
            >
              <View
                style={[
                  styles.customSwitchCircle,
                  {
                    backgroundColor: "#FFFFFF",
                    transform: [{ translateX: autoSync ? 18 : 2 }],
                  },
                ]}
              />
            </Pressable>
          </View>

          {/* Divider */}
          <View
            style={[styles.cardDivider, { backgroundColor: palette.border }]}
          />

          {/* Sync Button */}
          <View style={[layout.rowBetween, styles.settingRow]}>
            <View style={styles.settingCopy}>
              <Text
                numberOfLines={1}
                style={[typography.body, { fontWeight: fontWeights.medium }]}
              >
                Synchronize Configuration
              </Text>
              <Text
                numberOfLines={1}
                style={[
                  typography.caption,
                  { color: palette.textSecondary, marginTop: 2 },
                ]}
              >
                Last sync backup: {lastBackup}
              </Text>
            </View>

            <Pressable
              onPress={handleSyncNow}
              disabled={isSyncing}
              style={({ pressed }) => [
                layout.btnPrimary,
                styles.syncBtn,
                pressed && { opacity: 0.9, transform: [{ scale: 0.97 }] },
                isSyncing && { backgroundColor: palette.surfaceMuted },
              ]}
            >
              {isSyncing ? (
                <View style={styles.syncButtonContent}>
                  <SymbolView
                    name={{
                      ios: "arrow.triangle.2.circlepath",
                      android: "sync",
                    }}
                    size={12}
                    tintColor={palette.textMuted}
                  />
                  <Text
                    style={[
                      layout.btnTextPrimary,
                      { color: palette.textMuted, fontSize: fontSizes.xs },
                    ]}
                  >
                    Syncing...
                  </Text>
                </View>
              ) : (
                <View style={styles.syncButtonContent}>
                  <SymbolView
                    name={{
                      ios: "arrow.triangle.2.circlepath",
                      android: "sync",
                    }}
                    size={14}
                    tintColor="#FFFFFF"
                  />
                  <Text
                    style={[layout.btnTextPrimary, { fontSize: fontSizes.xs }]}
                  >
                    Sync Now
                  </Text>
                </View>
              )}
            </Pressable>
          </View>
        </View>

        {/* STORAGE & CACHE GROUP */}
        <Text style={[styles.sectionTitle, { color: palette.textMuted }]}>
          Storage & Database Settings
        </Text>
        <View
          style={[
            layout.card,
            styles.groupCard,
            { borderColor: palette.border },
          ]}
        >
          {/* Storage Cache */}
          <View style={[layout.rowBetween, styles.settingRow]}>
            <View style={styles.settingCopy}>
              <Text
                numberOfLines={1}
                style={[typography.body, { fontWeight: fontWeights.medium }]}
              >
                Offline Code Cache
              </Text>
              <Text
                numberOfLines={1}
                style={[
                  typography.caption,
                  { color: palette.textSecondary, marginTop: 2 },
                ]}
              >
                Cached snippets size: {cacheSize}
              </Text>
            </View>

            <Pressable
              onPress={handleClearCache}
              style={({ pressed }) => [
                layout.btnSecondary,
                {
                  borderColor: palette.error,
                  paddingVertical: 6,
                  paddingHorizontal: spacing.sm,
                },
                pressed && { opacity: 0.8 },
              ]}
            >
              <Text
                style={[
                  layout.btnText,
                  { color: palette.error, fontSize: fontSizes.xs },
                ]}
              >
                Clear Cache
              </Text>
            </Pressable>
          </View>
        </View>

        {/* VERSION CARD & INFO FOOTER */}
        <View style={styles.footerInfoBox}>
          <Text
            style={[
              typography.caption,
              { color: palette.textMuted, textAlign: "center" },
            ]}
          >
            DevSnippet Workspace Manager • Version 1.2.4
          </Text>
          <Text
            style={[
              typography.caption,
              {
                color: palette.textDisabled,
                textAlign: "center",
                marginTop: 2,
              },
            ]}
          >
            Licensed under Apache 2.0 • Created with Love
          </Text>
        </View>
      </ScrollView>

      {/* GLOBAL TOAST POPUP NOTIFICATION */}
      {toast !== null && (
        <View
          style={[
            styles.toastContainer,
            {
              backgroundColor: palette.surfaceElevated,
              borderColor: palette.border,
            },
          ]}
        >
          <SymbolView
            name={{ ios: "checkmark.circle.fill", android: "check_circle" }}
            size={16}
            tintColor={palette.success}
          />
          <Text
            style={[
              typography.caption,
              { color: palette.text, fontWeight: fontWeights.medium, flex: 1 },
            ]}
          >
            {toast}
          </Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.sm,
  },
  scrollContainer: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xxl,
  },
  profileCard: {
    padding: spacing.md,
    marginBottom: spacing.md,
    alignItems: "flex-start",
  },
  profileSummaryRow: {
    width: "100%",
    gap: spacing.sm,
  },
  profileIdentityRow: {
    flex: 1,
    flexShrink: 1,
    minWidth: 0,
  },
  avatarCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 1.5,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    fontSize: fontSizes.lg,
    fontWeight: fontWeights.bold,
    fontFamily: fonts.sans,
  },
  profileTextBlock: {
    flex: 1,
    flexShrink: 1,
    minWidth: 0,
    marginLeft: spacing.md,
  },
  profileNameRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    minWidth: 0,
  },
  profileNameText: {
    flex: 1,
    minWidth: 0,
  },
  profileBadge: {
    flexShrink: 0,
  },
  iconBtn: {
    width: 32,
    height: 32,
    borderRadius: radius.sm,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  editProfileContainer: {
    width: "100%",
  },
  sectionTitle: {
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.semibold,
    textTransform: "uppercase",
    letterSpacing: 0.8,
    marginBottom: spacing.xs,
    marginLeft: 4,
  },
  groupCard: {
    padding: 0,
    marginBottom: spacing.md,
    overflow: "hidden",
  },
  settingRow: {
    padding: spacing.md,
    gap: spacing.md,
  },
  settingCopy: {
    flex: 1,
    flexShrink: 1,
    minWidth: 0,
  },
  cardDivider: {
    height: 1,
    width: "100%",
  },
  themeBadgeScroll: {
    gap: spacing.xs,
    paddingVertical: 2,
    marginLeft: spacing.xs,
  },
  themeBadge: {
    borderWidth: 1,
    borderRadius: radius.full,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
  },
  counterBtn: {
    width: 28,
    height: 28,
    borderRadius: radius.sm,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  counterBtnText: {
    fontSize: fontSizes.base,
    fontWeight: fontWeights.semibold,
    lineHeight: 18,
  },
  counterControl: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    flexShrink: 0,
  },
  segmentedControl: {
    padding: 2,
    borderRadius: radius.md,
    flexShrink: 0,
  },
  segmentedItem: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 6,
    alignItems: "center",
    justifyContent: "center",
  },
  customSwitchBG: {
    width: 40,
    height: 22,
    borderRadius: 11,
    justifyContent: "center",
    paddingHorizontal: 2,
    flexShrink: 0,
  },
  customSwitchCircle: {
    width: 18,
    height: 18,
    borderRadius: 9,
  },
  integrationIconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  integrationInfoRow: {
    flex: 1,
    flexShrink: 1,
    minWidth: 0,
  },
  integrationTextBlock: {
    flex: 1,
    flexShrink: 1,
    minWidth: 0,
    marginLeft: spacing.sm,
  },
  syncBtn: {
    paddingVertical: spacing.xxs,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.sm,
    minWidth: 96,
    flexShrink: 0,
  },
  syncButtonContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
    minWidth: 0,
  },
  footerInfoBox: {
    paddingVertical: spacing.lg,
  },
  toastContainer: {
    position: "absolute",
    bottom: spacing.lg,
    left: spacing.md,
    right: spacing.md,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    borderWidth: 1,
    borderRadius: radius.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
      default: {},
    }),
  },
});
