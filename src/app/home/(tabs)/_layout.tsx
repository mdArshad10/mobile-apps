import { TabList, Tabs, TabSlot, TabTrigger } from "expo-router/ui";
import { SymbolView, type SymbolViewProps } from "expo-symbols";
import React from "react";
import type { PressableProps } from "react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  defaultTheme,
  fonts,
  fontSizes,
  fontWeights,
  radius,
  spacing,
} from "../../../style";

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
        pressed && { opacity: 0.7, transform: [{ scale: 0.96 }] },
      ]}
    >
      <View style={styles.iconContainer}>
        <SymbolView
          name={iconName}
          size={22}
          tintColor={isFocused ? palette.accent : palette.textMuted}
          type="monochrome"
        />
      </View>
      <Text
        style={[
          styles.tabLabel,
          { color: isFocused ? palette.text : palette.textMuted },
        ]}
      >
        {label}
      </Text>
      {isFocused && (
        <View
          style={[styles.activeIndicator, { backgroundColor: palette.accent }]}
        />
      )}
    </Pressable>
  );
};

export default function Layout() {
  const insets = useSafeAreaInsets();
  const { palette } = defaultTheme;
  const tabContainer = StyleSheet.flatten([
    styles.container,
    { backgroundColor: palette.background },
  ]);

  return (
    <Tabs style={tabContainer}>
      <TabSlot />
      <TabList
        style={[
          styles.tabList,
          {
            backgroundColor: palette.surface,
            borderTopColor: palette.border,
            paddingBottom: Math.max(insets.bottom, spacing.sm),
          },
        ]}
      >
        <TabTrigger name="index" href="/home" asChild>
          <TabButton
            label="Home"
            iconName={{ ios: "house.fill", android: "home" }}
          />
        </TabTrigger>
        <TabTrigger name="favourite" href="/home/favourite" asChild>
          <TabButton
            label="Favourite"
            iconName={{ ios: "star.fill", android: "star" }}
          />
        </TabTrigger>
        <TabTrigger name="file-system" href="/home/file-system" asChild>
          <TabButton
            label="Files"
            iconName={{ ios: "folder.fill", android: "folder" }}
          />
        </TabTrigger>
        <TabTrigger name="setting" href="/home/setting" asChild>
          <TabButton
            label="Settings"
            iconName={{ ios: "gearshape.fill", android: "settings" }}
          />
        </TabTrigger>
      </TabList>
    </Tabs>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  tabList: {
    flexDirection: "row",
    borderTopWidth: 1,
    paddingTop: spacing.xs,
    alignItems: "center",
    justifyContent: "space-around",
  },
  tabButton: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    paddingVertical: spacing.xxs,
    position: "relative",
  },
  iconContainer: {
    width: 24,
    height: 24,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
  },
  tabLabel: {
    fontFamily: fonts.sans,
    fontSize: fontSizes.xxs,
    fontWeight: fontWeights.medium,
  },
  activeIndicator: {
    position: "absolute",
    top: -spacing.xs,
    width: 24,
    height: 2,
    borderBottomLeftRadius: radius.full,
    borderBottomRightRadius: radius.full,
  },
});
