import React from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import Theme, { Colors, Radius, Shadows, Spacing } from "../style";

const AllRestaurant = ({ data }: any) => {
  const navigation = useNavigation<any>();

  const handleRestaurantPress = (restaurant: any) => {
    navigation.navigate("Restaurant", {
      id: restaurant.restaurantID,
      name: restaurant.restaurantName,
      type: restaurant.type,
      image: restaurant.image,
    });
  };

  return (
    <View>
      {data.length > 0 ? (
        data.map((item: any) => (
          <RestaurantCard
            key={String(item.restaurantID)}
            restaurant={item}
            onRestaurantPress={handleRestaurantPress}
          />
        ))
      ) : (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyEmoji}>No meals</Text>
          <Text style={styles.emptyTitle}>No Restaurants Found</Text>
          <Text style={styles.emptySub}>
            Try searching for another category or name.
          </Text>
        </View>
      )}
    </View>
  );
};

const RestaurantCard = ({ restaurant, onRestaurantPress }: any) => {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.restaurantRowCard,
        {
          opacity: pressed ? 0.9 : 1,
        },
      ]}
      onPress={() => onRestaurantPress(restaurant)}
    >
      <Image source={{ uri: restaurant.image }} style={styles.restaurantRowImg} />

      <View style={styles.restaurantRowContent}>
        <View style={styles.restaurantRowHeader}>
          <Text style={styles.restaurantRowName} numberOfLines={1}>
            {restaurant.restaurantName}
          </Text>
          <View style={styles.inlineRating}>
            <Text style={styles.miniStar}>*</Text>
            <Text style={styles.inlineRatingVal}>{restaurant.rating}</Text>
          </View>
        </View>

        <Text style={styles.restaurantRowAddress} numberOfLines={1}>
          {restaurant.address}
        </Text>

        <Text style={styles.restaurantRowDetails}>
          {restaurant.type} - {restaurant.deliveryTime} - {restaurant.priceLevel}
        </Text>
      </View>
    </Pressable>
  );
};

export default AllRestaurant;

const styles = StyleSheet.create({
  restaurantRowCard: {
    flexDirection: "row",
    backgroundColor: Colors.surface.card,
    borderRadius: Radius.cardSm,
    padding: Spacing.cardPadding,
    marginHorizontal: Spacing.pagePaddingH,
    marginBottom: Spacing[3.5],
    borderWidth: 1,
    borderColor: Colors.surface.divider,
    alignItems: "center",
    gap: Spacing[3.5],
    ...Shadows.sm,
  },
  restaurantRowImg: {
    width: 90,
    height: 90,
    borderRadius: Radius.imageSm,
    backgroundColor: Colors.surface.skeleton,
  },
  restaurantRowContent: {
    flex: 1,
  },
  restaurantRowName: {
    fontSize: Theme.FontSize.base,
    fontWeight: Theme.FontWeight.bold,
    color: Colors.text.primary,
    flex: 1,
    marginRight: 6,
  },
  restaurantRowHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  inlineRating: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
  miniStar: {
    fontSize: 12,
    color: Colors.brand,
  },
  inlineRatingVal: {
    fontSize: Theme.FontSize.xs,
    fontWeight: "bold",
    color: Colors.text.primary,
  },
  restaurantRowAddress: {
    fontSize: Theme.FontSize.xs,
    color: Colors.text.tertiary,
    marginTop: 2,
  },
  restaurantRowDetails: {
    fontSize: Theme.FontSize.xs,
    fontWeight: Theme.FontWeight.medium,
    color: Colors.text.secondary,
    marginTop: 4,
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: Spacing[12],
    gap: Spacing[1.5],
  },
  emptyEmoji: {
    fontSize: Theme.FontSize.sm,
    opacity: 0.5,
  },
  emptyTitle: {
    fontSize: Theme.FontSize.md,
    fontWeight: Theme.FontWeight.bold,
    color: Colors.text.primary,
  },
  emptySub: {
    fontSize: Theme.FontSize.sm,
    color: Colors.text.secondary,
    textAlign: "center",
    paddingHorizontal: Spacing[8],
  },
});
