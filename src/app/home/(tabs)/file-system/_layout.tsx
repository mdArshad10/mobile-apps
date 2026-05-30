import {
  defaultTheme,
  fonts,
  fontSizes,
  fontWeights,
  radius,
  spacing,
} from "@/style";
import { TabList, Tabs, TabSlot, TabTrigger } from "expo-router/ui";
import { SymbolView, type SymbolViewProps } from "expo-symbols";
import React from "react";
import type { PressableProps } from "react-native";
import { Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

// File Interface
export interface LocalFile {
  id: string;
  name: string;
  content: string;
  size: string;
  type: "code" | "json" | "image" | "text";
  lang: string;
  lastModified: string;
}

interface TabButtonProps extends PressableProps {
  label: string;
  iconName: SymbolViewProps["name"];
  isFocused?: boolean;
}

const TabButton = ({
  isFocused,
  label,
  iconName,
  onPress,
  ...props
}: TabButtonProps) => {
  const { palette } = defaultTheme;

  return (
    <Pressable
      {...props}
      onPress={onPress}
      style={({ pressed }) => [
        styles.tabButton,
        isFocused && {
          backgroundColor: palette.primaryMuted,
          borderColor: palette.primary,
          borderWidth: 1,
        },
        !isFocused && { borderColor: "transparent", borderWidth: 1 },
        pressed && { opacity: 0.8, transform: [{ scale: 0.98 }] },
      ]}
    >
      <SymbolView
        name={iconName}
        size={14}
        tintColor={isFocused ? palette.accent : palette.textMuted}
        type="monochrome"
      />
      <Text
        style={[
          styles.tabLabel,
          { color: isFocused ? palette.text : palette.textSecondary },
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
};

export default function FileSystemLayout() {
  const insets = useSafeAreaInsets();
  const { palette, typography } = defaultTheme;

  const screenContainer = StyleSheet.flatten([
    styles.container,
    { backgroundColor: palette.background },
  ]);

  return (
    <>
      <View style={screenContainer}>
        {/* Screen Header */}
        <View
          style={[
            styles.header,
            { paddingTop: Math.max(insets.top, spacing.sm) },
          ]}
        >
          <Text style={[typography.h2, { color: palette.text }]}>
            Workspace Sandbox
          </Text>
          <Text
            style={[
              typography.caption,
              { color: palette.textSecondary, marginTop: 2 },
            ]}
          >
            Manage local sandbox blocks, capture screenshots & sync
            configurations
          </Text>
        </View>

        <Tabs>
          <TabList
            style={[
              styles.tabList,
              {
                backgroundColor: palette.surface,
                borderColor: palette.border,
              },
            ]}
          >
            <TabTrigger name="explorer" href="/home/file-system" asChild>
              <TabButton
                label="Explorer"
                iconName={{ ios: "folder.fill", android: "folder" }}
              />
            </TabTrigger>
            {/* <TabTrigger
              name="templates"
              href="/home/file-system/templates"
              asChild
            >
              <TabButton
                label="Templates"
                iconName={{ ios: "doc.plaintext.fill", android: "description" }}
              />
            </TabTrigger> */}
            <TabTrigger name="capture" href="/home/file-system/capture" asChild>
              <TabButton
                label="Capture"
                iconName={{ ios: "photo.fill", android: "image" }}
              />
            </TabTrigger>
          </TabList>

          <View style={styles.tabContent}>
            <TabSlot />
          </View>
        </Tabs>
      </View>
    </>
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
  tabList: {
    flexDirection: "row",
    borderWidth: 1,
    borderRadius: radius.md,
    padding: spacing.xxs,
    marginHorizontal: spacing.md,
    marginBottom: spacing.xs,
    gap: spacing.xxs,
  },
  tabButton: {
    flex: 1,
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: spacing.xs - 2,
    paddingHorizontal: spacing.xs,
    borderRadius: radius.sm,
    gap: spacing.xs,
  },
  tabLabel: {
    fontFamily: fonts.sans,
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.medium,
  },
  tabContent: {
    flex: 1,
  },
  toastContainer: {
    position: "absolute",
    bottom: spacing.lg,
    left: spacing.md,
    right: spacing.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  toastText: {
    fontFamily: fonts.sans,
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.medium,
  },
});
