import { FlatList, Pressable, StyleSheet, Text } from "react-native";
import React from "react";
import Theme, { Colors, Radius, Spacing } from "../style";

const Categories = ({ data, selectedCategory, setSelectedCategory }: any) => {
  const handlePress = (id: string) => {
    setSelectedCategory(id);
  };

  return (
    <FlatList
      data={data}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <FoodCategory
          cat={item}
          onPress={handlePress}
          isActive={selectedCategory === item.id}
        />
      )}
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.scrollContainer}
      horizontal
    />
  );
};

const FoodCategory = ({ cat, onPress, isActive }: any) => {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.categoryChip,
        isActive && {
          backgroundColor: Colors.brand,
          borderColor: Colors.brand,
        },
        {
          opacity: pressed ? 0.82 : 1,
        },
      ]}
      onPress={() => onPress(cat.id)}
    >
      <Text style={styles.categoryEmoji}>{cat.emoji}</Text>
      <Text
        style={[styles.categoryName, isActive && styles.categoryNameActive]}
      >
        {cat.name}
      </Text>
    </Pressable>
  );
};

export default Categories;

const styles = StyleSheet.create({
  scrollContainer: {
    paddingHorizontal: Spacing.pagePaddingH,
    gap: Spacing[2.5],
  },
  categoryChip: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.surface.card,
    borderRadius: Radius.chip,
    borderWidth: 1.5,
    borderColor: Colors.surface.inputBorder,
    paddingHorizontal: Spacing[3.5],
    paddingVertical: Spacing[2],
    gap: Spacing[1.5],
  },
  categoryEmoji: {
    fontSize: 16,
  },
  categoryName: {
    fontSize: Theme.FontSize.sm,
    fontWeight: Theme.FontWeight.semiBold,
    color: Colors.text.secondary,
  },
  categoryNameActive: {
    color: Colors.text.onPrimary,
  },
});
