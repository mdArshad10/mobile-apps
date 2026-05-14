import { useTheme } from "@/context/ThemeContext";
import Feather from "@expo/vector-icons/Feather";
import React, { useState } from "react";
import { StyleSheet, TextInput, View } from "react-native";

const SearchBox = ({
  searchQuery,
  setSearchQuery,
}: {
  searchQuery: string;
  setSearchQuery: (value: string) => void;
}) => {
  const { theme } = useTheme();
  const [isFocused, setIsFocused] = useState(false);
  const styles = React.useMemo(() => getStyles(theme), [theme]);

  return (
    <View style={styles.outerContainer}>
      <View style={[styles.container, isFocused && styles.containerFocused]}>
        <Feather
          name="search"
          size={20}
          color={
            isFocused ? theme.colors.primary : theme.colors.onSurfaceVariant
          }
        />
        <TextInput
          style={styles.input}
          placeholder="Search your notes"
          placeholderTextColor={theme.colors.onSurfaceVariant}
          onChangeText={(value) => setSearchQuery(value)}
          value={searchQuery}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        />
      </View>
    </View>
  );
};

export default SearchBox;

const getStyles = (theme: any) => StyleSheet.create({
  outerContainer: {
    paddingHorizontal: theme.spacing.gutter,
    paddingVertical: theme.spacing.md,
  },
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.outlineVariant,
    borderRadius: theme.rounded.DEFAULT,
    paddingHorizontal: theme.spacing.md,
    gap: theme.spacing.sm,
  },
  containerFocused: {
    borderColor: theme.colors.primary,
  },
  input: {
    flex: 1,
    paddingVertical: theme.spacing.sm, // Reduced slightly to balance with icon
    fontFamily: theme.typography.bodyMd.fontFamily,
    fontSize: theme.typography.bodyMd.fontSize,
    color: theme.colors.onSurface,
  },
});
