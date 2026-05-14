import { useTheme } from "@/context/ThemeContext";
import { CardType } from "@/types/card.type";
import Feather from "@expo/vector-icons/Feather";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface HeaderProps {
  isCreatePage: boolean;
  setIsCreatePage: (value: boolean) => void;
  setEditNote: (value: CardType | null) => void;
}

const Header = ({
  isCreatePage,
  setIsCreatePage,
  setEditNote,
}: HeaderProps) => {
  const { theme, isDarkMode, toggleTheme } = useTheme();
  const styles = React.useMemo(() => getStyles(theme), [theme]);

  const handleBack = () => {
    setIsCreatePage(false);
    setEditNote(null);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {isCreatePage && (
          <Pressable
            onPress={handleBack}
            style={({ pressed }) => [
              styles.iconButton,
              pressed && styles.iconButtonPressed,
            ]}
          >
            <Feather
              name="arrow-left"
              size={24}
              color={theme.colors.onSurface}
            />
          </Pressable>
        )}
        <Text style={styles.title}>Zenith Note</Text>
        <View style={styles.rightContainer}>
          <Pressable
            onPress={toggleTheme}
            style={({ pressed }) => [
              styles.iconButton,
              pressed && styles.iconButtonPressed,
            ]}
          >
            <Feather name={isDarkMode ? "sun" : "moon"} size={24} color={theme.colors.onSurface} />
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Header;

const getStyles = (theme: any) => StyleSheet.create({
  safeArea: {
    backgroundColor: theme.colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.outlineVariant,
  },
  container: {
    justifyContent: "space-between",
    alignItems: "center",
    flexDirection: "row",
    paddingHorizontal: theme.spacing.gutter,
    paddingVertical: theme.spacing.md,
  },
  title: {
    fontFamily: theme.typography.h2.fontFamily,
    fontSize: theme.typography.h2.fontSize,
    fontWeight: theme.typography.h2.fontWeight as any,
    letterSpacing: theme.typography.h2.letterSpacing,
    color: theme.colors.onSurface,
  },
  iconButton: {
    padding: theme.spacing.xs,
    borderRadius: theme.rounded.full,
  },
  iconButtonPressed: {
    backgroundColor: theme.colors.surfaceContainerHighest,
  },
  rightContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.sm,
  }
});
