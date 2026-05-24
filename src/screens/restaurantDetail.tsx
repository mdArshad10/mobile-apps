/**
 * Restaurant Detail Screen
 *
 * Implements a high-fidelity restaurant page with:
 *   - Transparent status bar overlaying cover picture
 *   - Floating Header Actions (Back button, Favorite toggle)
 *   - Collapsible Header details card (Rating, delivery, parking lot info)
 *   - Menu category selector tabs
 *   - Menu item cards conforming to the Fake Restaurant API item schema:
 *     { itemID, itemName, itemDescription, itemPrice, restaurantName, restaurantID, imageUrl }
 *   - Dynamic Add-to-Cart state controller (transforms to + / - item counter)
 *   - Floating Cart summary drawer (bottom sheet reveal when item count > 0)
 */

import React, { useState, useMemo } from "react";
import {
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Dimensions,
  Platform,
  SafeAreaView,
  Pressable,
} from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";

// Design System
import {
  Colors,
  Typography,
  Spacing,
  Radius,
  Shadows,
  commonStyles,
  FontSize,
  FontWeight,
} from "../style";

const { width: SW, height: SH } = Dimensions.get("window");
const COVER_H = SH * 0.32;

// ─────────────────────────────────────────────────────────────────────────────
// 1. DUMMY MENU DATA MATCHING THE API SCHEMA
// ─────────────────────────────────────────────────────────────────────────────

type MenuItemApiData = {
  itemID: number;
  itemName: string;
  itemDescription: string;
  itemPrice: number;
  restaurantName: string;
  restaurantID: number;
  imageUrl: string;
};

type MenuItemUiData = MenuItemApiData & {
  category: string;
  isBestSeller?: boolean;
  isVeg?: boolean;
};

const MENU_ITEMS: MenuItemUiData[] = [
  // Restaurant 1: Paradise Biryani
  {
    itemID: 101,
    itemName: "Special Mutton Biryani",
    itemDescription:
      "Signature basmati rice dish cooked with tender mutton pieces, aromatic spices, and saffron.",
    itemPrice: 380,
    restaurantName: "Paradise Biryani",
    restaurantID: 1,
    imageUrl:
      "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=600&auto=format&fit=crop",
    category: "Main Course",
    isBestSeller: true,
    isVeg: false,
  },
  {
    itemID: 102,
    itemName: "Chicken Dum Biryani",
    itemDescription:
      "Traditional Hyderabad chicken dum biryani, marinated chicken layers cooked slowly under steam.",
    itemPrice: 320,
    restaurantName: "Paradise Biryani",
    restaurantID: 1,
    imageUrl:
      "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?q=80&w=600&auto=format&fit=crop",
    category: "Main Course",
    isBestSeller: true,
    isVeg: false,
  },
  {
    itemID: 103,
    itemName: "Double Ka Meetha",
    itemDescription:
      "Delectable bread pudding dessert soaked in saffron milk and garnished with cashews and almonds.",
    itemPrice: 120,
    restaurantName: "Paradise Biryani",
    restaurantID: 1,
    imageUrl:
      "https://images.unsplash.com/photo-1587314168485-3236d6710814?q=80&w=600&auto=format&fit=crop",
    category: "Desserts",
    isVeg: true,
  },
  {
    itemID: 104,
    itemName: "Mirchi Ka Salan",
    itemDescription:
      "Spicy chili curry made with roasted peanuts and sesame seeds, the ultimate biryani side kick.",
    itemPrice: 60,
    restaurantName: "Paradise Biryani",
    restaurantID: 1,
    imageUrl:
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=600&auto=format&fit=crop",
    category: "Sides",
    isVeg: true,
  },

  // Restaurant 2: The Burger Club
  {
    itemID: 201,
    itemName: "Classic Cheeseburger",
    itemDescription:
      "Grilled flame-kissed patty, melted cheddar cheese, lettuce, fresh pickles, and house special sauce.",
    itemPrice: 180,
    restaurantName: "The Burger Club",
    restaurantID: 2,
    imageUrl:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=600&auto=format&fit=crop",
    category: "Main Course",
    isBestSeller: true,
    isVeg: false,
  },
  {
    itemID: 202,
    itemName: "Double Trouble Crisp",
    itemDescription:
      "Two crispy chicken patties loaded with double cheese, jalapenos, and spicy sriracha mayo.",
    itemPrice: 260,
    restaurantName: "The Burger Club",
    restaurantID: 2,
    imageUrl:
      "https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?q=80&w=600&auto=format&fit=crop",
    category: "Main Course",
    isVeg: false,
  },
  {
    itemID: 203,
    itemName: "Peri Peri Loaded Fries",
    itemDescription:
      "Golden fries seasoned with peri-peri rub, topped with warm melted liquid cheese.",
    itemPrice: 140,
    restaurantName: "The Burger Club",
    restaurantID: 2,
    imageUrl:
      "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=600&auto=format&fit=crop",
    category: "Sides",
    isVeg: true,
  },

  // Restaurant 3: Pizza Express
  {
    itemID: 301,
    itemName: "Margherita Pizza",
    itemDescription:
      "Simple perfection with San Marzano tomato sauce, fresh mozzarella, extra virgin olive oil, and fresh basil.",
    itemPrice: 299,
    restaurantName: "Pizza Express",
    restaurantID: 3,
    imageUrl:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=600&auto=format&fit=crop",
    category: "Main Course",
    isVeg: true,
  },
  {
    itemID: 302,
    itemName: "Fiery Pepperoni Supreme",
    itemDescription:
      "Spicy pepperoni slices, smoked mozzarella, fresh red chilies, oregano, and honey drizzle.",
    itemPrice: 420,
    restaurantName: "Pizza Express",
    restaurantID: 3,
    imageUrl:
      "https://images.unsplash.com/photo-1628840042765-356cda07504e?q=80&w=600&auto=format&fit=crop",
    category: "Main Course",
    isBestSeller: true,
    isVeg: false,
  },
  {
    itemID: 303,
    itemName: "Garlic Breadsticks",
    itemDescription:
      "Baked breadsticks infused with garlic butter, served with a creamy cheesy dip.",
    itemPrice: 120,
    restaurantName: "Pizza Express",
    restaurantID: 3,
    imageUrl:
      "https://images.unsplash.com/photo-1544982503-9f984c14501a?q=80&w=600&auto=format&fit=crop",
    category: "Sides",
    isVeg: true,
  },

  // Fallback defaults
  {
    itemID: 999,
    itemName: "Steaming Hot Dumplings",
    itemDescription:
      "Hand-rolled dumplings filled with freshly minced vegetables and served with peanut chili oil.",
    itemPrice: 180,
    restaurantName: "Generic Restaurant",
    restaurantID: 0,
    imageUrl:
      "https://images.unsplash.com/photo-1563245372-f21724e3856d?q=80&w=600&auto=format&fit=crop",
    category: "Main Course",
    isVeg: true,
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// MAIN DETAIL SCREEN
// ─────────────────────────────────────────────────────────────────────────────

export default function RestaurantDetail() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();

  const {
    id = 1,
    name = "Paradise Biryani",
    type = "Biryani",
    address = "Hyderabad, Telangana",
    parkingLot = true,
    image = "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=600&auto=format&fit=crop",
    rating = 4.8,
  } = route.params || {};

  // Local state
  const [selectedCategory, setSelectedCategory] = useState("All Items");
  const [isFavorite, setIsFavorite] = useState(false);

  // Cart state: Record<itemID, quantity>
  const [cartQuantities, setCartQuantities] = useState<Record<number, number>>({
    101: 1, // Pre-add one item for interactive demo
  });

  // Filter items based on restaurant ID and menu tab category
  const filteredMenu = useMemo(() => {
    const restaurantItems = MENU_ITEMS.filter(
      (item) => item.restaurantID === id,
    );
    const finalItems =
      restaurantItems.length > 0
        ? restaurantItems
        : MENU_ITEMS.filter((item) => item.restaurantID === 1); // fallback to paradise biryani menu for demonstration

    if (selectedCategory === "All Items") {
      return finalItems;
    }
    return finalItems.filter((item) => item.category === selectedCategory);
  }, [id, selectedCategory]);

  // Calculations for floating cart drawer
  const totalCartCount = useMemo(() => {
    return Object.values(cartQuantities).reduce((acc, qty) => acc + qty, 0);
  }, [cartQuantities]);

  const totalCartPrice = useMemo(() => {
    return Object.entries(cartQuantities).reduce((acc, [itemIDStr, qty]) => {
      const itemID = parseInt(itemIDStr, 10);
      const menuItem = MENU_ITEMS.find((m) => m.itemID === itemID);
      if (menuItem) {
        return acc + menuItem.itemPrice * qty;
      }
      return acc;
    }, 0);
  }, [cartQuantities]);

  // Adjust cart items
  const addToCart = (itemID: number) => {
    setCartQuantities((prev) => ({
      ...prev,
      [itemID]: (prev[itemID] || 0) + 1,
    }));
  };

  const removeFromCart = (itemID: number) => {
    setCartQuantities((prev) => {
      const currentQty = prev[itemID] || 0;
      if (currentQty <= 1) {
        const next = { ...prev };
        delete next[itemID];
        return next;
      }
      return {
        ...prev,
        [itemID]: currentQty - 1,
      };
    });
  };

  return (
    <View style={styles.root}>
      {/* <StatusBar style="light" /> */}

      {/* ── Scrollable Body ───────────────────── */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        bounces={false}
      >
        {/* ── Cover Image Area ───────────────── */}
        <View style={styles.coverContainer}>
          <Image source={{ uri: image }} style={styles.coverImage} />
          {/* Subtle gradient overlay */}
          <View style={styles.coverGradient} />
        </View>

        {/* ── Floating Header Actions ────────── */}
        <SafeAreaView style={styles.headerFloatingContainer}>
          <View style={styles.actionRow}>
            <TouchableOpacity
              style={styles.actionCircle}
              onPress={() => navigation.goBack()}
              activeOpacity={0.8}
            >
              <Text style={styles.actionIconEmoji}>←</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionCircle}
              onPress={() => setIsFavorite(!isFavorite)}
              activeOpacity={0.8}
            >
              <Text style={styles.actionIconEmoji}>
                {isFavorite ? "❤️" : "🤍"}
              </Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>

        {/* ── Restaurant Detail Card ─────────── */}
        <View style={styles.infoCardWrapper}>
          <View style={styles.infoCard}>
            <View style={styles.infoRowTop}>
              <Text style={styles.restaurantName}>{name}</Text>
              <View style={styles.ratingBox}>
                <Text style={styles.starIcon}>⭐</Text>
                <Text style={styles.ratingText}>{rating}</Text>
              </View>
            </View>

            <Text style={styles.cuisineText}>
              {type} Cuisine • Jubilee Hills
            </Text>

            <View style={styles.divider} />

            <View style={styles.featuresRow}>
              <View style={styles.verticalBar} />
              <View style={styles.featureItem}>
                <Text style={styles.featureEmoji}>🎟️</Text>
                <Text style={styles.featureText}>Free Delivery</Text>
              </View>
              <View style={styles.verticalBar} />
              <View style={styles.featureItem}>
                <Text style={styles.featureEmoji}>🅿️</Text>
                <Text style={styles.featureText}>
                  {parkingLot ? "Valet Parking" : "Street Only"}
                </Text>
              </View>
            </View>

            <View style={styles.addressBox}>
              <Text style={styles.addressPin}>📍</Text>
              <Text style={styles.addressText} numberOfLines={1}>
                {address}
              </Text>
            </View>
          </View>
        </View>

        {/* ── Menu Items list ────────────────── */}
        <View style={styles.menuContainer}>
          <Text style={styles.menuSectionTitle}>{selectedCategory}</Text>

          {filteredMenu.map((item) => {
            const quantity = cartQuantities[item.itemID] || 0;
            return (
              <View key={item.itemID} style={styles.menuItemCard}>
                <View style={styles.itemTextWrap}>
                  <View style={styles.tagRow}>
                    <View
                      style={[
                        styles.vegIndicator,
                        { borderColor: item.isVeg ? "#10B981" : "#EF4444" },
                      ]}
                    >
                      <View
                        style={[
                          styles.vegDot,
                          {
                            backgroundColor: item.isVeg ? "#10B981" : "#EF4444",
                          },
                        ]}
                      />
                    </View>
                  </View>

                  <Text style={styles.itemNameText}>{item.itemName}</Text>
                  <Text style={styles.itemPriceText}>₹{item.itemPrice}</Text>
                  <Text style={styles.itemDescText} numberOfLines={3}>
                    {item.itemDescription}
                  </Text>
                </View>

                {/* Cover Image & Interactive ADD button */}
                <View style={styles.itemImageWrap}>
                  <Image
                    source={{ uri: item.imageUrl }}
                    style={styles.itemImage}
                  />

                  <View style={styles.addBtnContainer}>
                    {quantity > 0 ? (
                      <View style={styles.qtyCounterBox}>
                        <Pressable
                          style={styles.counterActionBtn}
                          onPress={() => removeFromCart(item.itemID)}
                        >
                          <Text style={styles.counterActionText}>-</Text>
                        </Pressable>

                        <Text style={styles.counterValText}>{quantity}</Text>

                        <Pressable
                          style={styles.counterActionBtn}
                          onPress={() => addToCart(item.itemID)}
                        >
                          <Text style={styles.counterActionText}>+</Text>
                        </Pressable>
                      </View>
                    ) : (
                      <Pressable
                        style={styles.addButton}
                        onPress={() => addToCart(item.itemID)}
                      >
                        <Text style={styles.addButtonText}>ADD</Text>
                      </Pressable>
                    )}
                  </View>
                </View>
              </View>
            );
          })}
        </View>
      </ScrollView>

      {/* ── Floating Cart Bar Drawer ─────────── */}
      {totalCartCount > 0 && (
        <View style={styles.cartDrawerContainer}>
          <Pressable
            style={styles.cartDrawerRow}
            onPress={() => navigation.navigate("Cart")}
          >
            <View style={styles.cartDrawerLeft}>
              <View style={styles.cartCountCircle}>
                <Text style={styles.cartCountText}>{totalCartCount}</Text>
              </View>
              <View>
                <Text style={styles.cartTotalText}>₹{totalCartPrice}</Text>
                <Text style={styles.cartTotalLabel}>Plus taxes & delivery</Text>
              </View>
            </View>

            <View style={styles.cartDrawerRight}>
              <Text style={styles.viewCartAction}>View Cart</Text>
              <Text style={styles.viewCartArrow}>🛒</Text>
            </View>
          </Pressable>
        </View>
      )}
    </View>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STYLESHEETS
// ─────────────────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.surface.background,
  },
  scrollContent: {
    paddingBottom: Spacing.bottomSafeArea + Spacing[20],
  },
  coverContainer: {
    width: SW,
    height: COVER_H,
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
  },
  coverImage: {
    width: "100%",
    height: "100%",
    backgroundColor: Colors.surface.skeleton,
  },
  coverGradient: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.3)",
  },
  headerFloatingContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
  },
  actionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: Spacing.pagePaddingH,
    paddingTop: Platform.OS === "android" ? 44 : 10,
  },
  actionCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(0,0,0,0.5)",
    alignItems: "center",
    justifyContent: "center",
  },
  actionIconEmoji: {
    fontSize: 18,
    color: "#FDFAF6",
  },
  infoCardWrapper: {
    marginTop: COVER_H - 40,
    paddingHorizontal: Spacing.pagePaddingH,
    zIndex: 2,
  },
  infoCard: {
    backgroundColor: Colors.surface.card,
    borderRadius: Radius.card,
    padding: Spacing.cardPaddingLg,
    elevation: 8,
    shadowColor: Colors.neutral[900],
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 15,
    borderWidth: 1,
    borderColor: Colors.surface.divider,
  },
  infoRowTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 12,
  },
  restaurantName: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
    color: Colors.text.primary,
    flex: 1,
  },
  ratingBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.primary[50],
    borderColor: Colors.primary[100],
    borderWidth: 1,
    borderRadius: Radius.chip,
    paddingHorizontal: Spacing[2],
    paddingVertical: 3,
    gap: 3,
  },
  starIcon: {
    fontSize: 10,
  },
  ratingText: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.bold,
    color: Colors.text.primary,
  },
  cuisineText: {
    fontSize: FontSize.sm,
    color: Colors.text.secondary,
    marginTop: 4,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.surface.divider,
    marginVertical: Spacing[4],
  },
  featuresRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  featureItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 6,
  },
  featureEmoji: {
    fontSize: 14,
  },
  featureText: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.semiBold,
    color: Colors.text.primary,
  },
  verticalBar: {
    width: 1,
    height: 20,
    backgroundColor: Colors.surface.divider,
  },
  addressBox: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: Spacing[4],
    backgroundColor: Colors.surface.cardMuted,
    borderRadius: Radius.cardSm,
    paddingHorizontal: Spacing[3],
    paddingVertical: Spacing[2.5],
    gap: 6,
  },
  addressPin: {
    fontSize: 12,
  },
  addressText: {
    flex: 1,
    fontSize: FontSize.xs,
    color: Colors.text.secondary,
  },
  tabsContainer: {
    marginTop: Spacing[5],
    marginBottom: Spacing[3],
  },
  tabsScroll: {
    paddingLeft: Spacing.pagePaddingH,
    paddingRight: Spacing.pagePaddingH,
    gap: Spacing[2],
  },
  tabChip: {
    backgroundColor: Colors.surface.card,
    borderRadius: Radius.chip,
    borderWidth: 1.5,
    borderColor: Colors.surface.inputBorder,
    paddingHorizontal: Spacing[4],
    paddingVertical: Spacing[2],
  },
  tabChipActive: {
    backgroundColor: Colors.brand,
    borderColor: Colors.brand,
  },
  tabChipText: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semiBold,
    color: Colors.text.secondary,
  },
  tabChipTextActive: {
    color: Colors.text.onPrimary,
  },
  menuContainer: {
    paddingHorizontal: Spacing.pagePaddingH,
  },
  menuSectionTitle: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
    color: Colors.text.primary,
    marginBottom: Spacing[4],
  },
  menuItemCard: {
    flexDirection: "row",
    backgroundColor: Colors.surface.card,
    borderRadius: Radius.card,
    padding: Spacing.cardPaddingLg,
    marginBottom: Spacing[4],
    borderWidth: 1,
    borderColor: Colors.surface.divider,
    justifyContent: "space-between",
    gap: 12,
    ...Shadows.sm,
  },
  itemTextWrap: {
    flex: 1,
  },
  tagRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing[2],
    marginBottom: Spacing[1.5],
  },
  vegIndicator: {
    width: 14,
    height: 14,
    borderWidth: 1.5,
    borderRadius: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  vegDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  bestSellerBadge: {
    backgroundColor: Colors.accent[50],
    borderRadius: 4,
    paddingHorizontal: 5,
    paddingVertical: 1.5,
  },
  bestSellerText: {
    fontSize: 8,
    fontWeight: "bold",
    color: Colors.cta,
  },
  itemNameText: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.bold,
    color: Colors.text.primary,
    marginBottom: 4,
  },
  itemPriceText: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.bold,
    color: Colors.brand,
    marginBottom: 6,
  },
  itemDescText: {
    fontSize: FontSize.xs,
    color: Colors.text.secondary,
    lineHeight: FontSize.xs * 1.5,
  },
  itemImageWrap: {
    width: 104,
    alignItems: "center",
    justifyContent: "flex-start",
  },
  itemImage: {
    width: 104,
    height: 104,
    borderRadius: Radius.imageSm,
    backgroundColor: Colors.surface.skeleton,
  },
  addBtnContainer: {
    position: "absolute",
    bottom: -10,
    width: "85%",
  },
  addButton: {
    backgroundColor: Colors.surface.card,
    borderColor: Colors.brand,
    borderWidth: 1.5,
    borderRadius: Radius.cardSm,
    paddingVertical: 6,
    alignItems: "center",
    justifyContent: "center",
    elevation: 3,
    shadowColor: Colors.brand,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  addButtonText: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.bold,
    color: Colors.brand,
    letterSpacing: 0.5,
  },
  qtyCounterBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.brand,
    borderRadius: Radius.cardSm,
    elevation: 4,
    shadowColor: Colors.brand,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    justifyContent: "space-between",
    paddingVertical: 5,
    paddingHorizontal: 8,
  },
  counterActionBtn: {
    width: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  counterActionText: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.bold,
    color: Colors.text.onPrimary,
  },
  counterValText: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.bold,
    color: Colors.text.onPrimary,
  },
  cartDrawerContainer: {
    position: "absolute",
    bottom: Spacing.bottomSafeArea + Spacing[4],
    left: Spacing.pagePaddingH,
    right: Spacing.pagePaddingH,
    zIndex: 10,
  },
  cartDrawerRow: {
    flexDirection: "row",
    backgroundColor: Colors.brand,
    borderRadius: Radius.card,
    padding: Spacing[3.5],
    alignItems: "center",
    justifyContent: "space-between",
    elevation: 8,
    shadowColor: Colors.brand,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 15,
  },
  cartDrawerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing[2.5],
  },
  cartCountCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "rgba(255,255,255,0.22)",
    alignItems: "center",
    justifyContent: "center",
  },
  cartCountText: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.bold,
    color: Colors.text.onPrimary,
  },
  cartTotalText: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.bold,
    color: Colors.text.onPrimary,
  },
  cartTotalLabel: {
    fontSize: 9,
    color: "rgba(253,250,246,0.75)",
  },
  cartDrawerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  viewCartAction: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.bold,
    color: Colors.text.onPrimary,
  },
  viewCartArrow: {
    fontSize: 16,
  },
});
