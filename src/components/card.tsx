import { useTheme } from "@/context/ThemeContext";
import { CardType } from "@/types/card.type";
import React, { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

interface CardProps {
  item: CardType;
  handleEditNote: (note: CardType) => void;
}

const Card = ({ item, handleEditNote }: CardProps) => {
  const { theme } = useTheme();
  const [isPressed, setIsPressed] = useState(false);
  const styles = React.useMemo(() => getStyles(theme), [theme]);

  return (
    <Pressable
      onPressIn={() => setIsPressed(true)}
      onPressOut={() => setIsPressed(false)}
      onPress={() => handleEditNote(item)}
      style={[styles.card, isPressed && styles.cardPressed]}
    >
      <View style={styles.header}>
        <Text style={styles.title} numberOfLines={1}>
          {item.title}
        </Text>
        <Text style={styles.date}>
          {new Date(item.createdAt).toLocaleDateString(undefined, {
            month: "short",
            day: "numeric",
          })}
        </Text>
      </View>
      <Text style={styles.description} numberOfLines={3}>
        {item.description}
      </Text>
    </Pressable>
  );
};

export default Card;

const getStyles = (theme: any) => StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surfaceContainerLowest,
    padding: theme.spacing.lg,
    borderRadius: theme.rounded.lg,
    borderWidth: 1,
    borderColor: theme.colors.outlineVariant,
    gap: theme.spacing.sm,
  },
  cardPressed: {
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.surfaceContainerLow,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
    gap: theme.spacing.sm,
  },
  title: {
    flex: 1,
    fontFamily: theme.typography.h3.fontFamily,
    fontSize: theme.typography.h3.fontSize,
    fontWeight: theme.typography.h3.fontWeight as any,
    color: theme.colors.onSurface,
  },
  date: {
    fontFamily: theme.typography.labelMd.fontFamily,
    fontSize: theme.typography.labelMd.fontSize,
    fontWeight: theme.typography.labelMd.fontWeight as any,
    letterSpacing: theme.typography.labelMd.letterSpacing,
    color: theme.colors.onSurfaceVariant,
    textTransform: "uppercase",
  },
  description: {
    fontFamily: theme.typography.bodyMd.fontFamily,
    fontSize: theme.typography.bodyMd.fontSize,
    fontWeight: theme.typography.bodyMd.fontWeight as any,
    color: theme.colors.onSurfaceVariant,
    lineHeight: theme.typography.bodyMd.lineHeight,
    marginTop: theme.spacing.xs,
  },
});
