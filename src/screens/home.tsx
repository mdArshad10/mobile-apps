/**
 * Home Screen & Bottom Navigation
 *
 * Implements a premium feed layout with:
 *   - Custom Header (Location picker, Cart badge, user profile)
 *   - Hero Promo Carousel (Swipeable discount banners)
 *   - Interactive Categories (Horizontal scroll filtering lists)
 *   - Featured Restaurants (Horizontal scrolling cards)
 *   - Nearby Restaurants (Vertical scroll list matching the API schema)
 *
 * Dummy data aligns with:
 *   `https://fakerestaurantapi.runasp.net/api/Restaurant`
 *   { restaurantID, restaurantName, address, type, parkingLot } + UI details.
 */

import React, { useState, useMemo, useEffect } from "react";
import {
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Dimensions,
  Platform,
  Pressable,
  ActivityIndicator,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { StatusBar } from "expo-status-bar";

// Design System
import Theme, {
  Colors,
  Typography,
  Spacing,
  Radius,
  Shadows,
  commonStyles,
} from "../style";

// Import neighboring screens
import SearchScreen from "./search";
import ProfileScreen from "./Profile";
import OrderScreen from "./order";
import Categories from "../components/categories";
import AllRestaurant from "../components/restaurantCard";
import Avatar from "../components/avatar";

const { width: SW } = Dimensions.get("window");

// ─────────────────────────────────────────────────────────────────────────────
// 1. DUMMY DATA MATCHING THE API SCHEMA
// ─────────────────────────────────────────────────────────────────────────────

type RestaurantApiData = {
  restaurantID: number;
  restaurantName: string;
  address: string;
  type: string;
  parkingLot: boolean;
};

type RestaurantUiData = RestaurantApiData & {
  rating: number;
  reviewsCount: number;
  deliveryTime: string;
  priceLevel: string;
  image: string;
  isPopular?: boolean;
};

const RESTAURANTS: RestaurantUiData[] = [
  {
    restaurantID: 1,
    restaurantName: "Paradise Biryani",
    address: "Hyderabad, Secunderabad, Telangana",
    type: "Biryani",
    parkingLot: true,
    rating: 4.8,
    reviewsCount: 1420,
    deliveryTime: "20-25 min",
    priceLevel: "₹₹",
    image:
      "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=600&auto=format&fit=crop",
    isPopular: true,
  },
  {
    restaurantID: 2,
    restaurantName: "The Burger Club",
    address: "Connaught Place, New Delhi",
    type: "Burgers",
    parkingLot: false,
    rating: 4.6,
    reviewsCount: 840,
    deliveryTime: "15-20 min",
    priceLevel: "₹₹",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=600&auto=format&fit=crop",
    isPopular: true,
  },
  {
    restaurantID: 3,
    restaurantName: "Pizza Express",
    address: "Indiranagar, Bangalore, Karnataka",
    type: "Pizza",
    parkingLot: true,
    rating: 4.5,
    reviewsCount: 920,
    deliveryTime: "25-30 min",
    priceLevel: "₹₹₹",
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=600&auto=format&fit=crop",
    isPopular: false,
  },
  {
    restaurantID: 4,
    restaurantName: "Pista House",
    address: "Charminar, Hyderabad, Telangana",
    type: "Biryani",
    parkingLot: true,
    rating: 4.9,
    reviewsCount: 2310,
    deliveryTime: "30-35 min",
    priceLevel: "₹",
    image:
      "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?q=80&w=600&auto=format&fit=crop",
    isPopular: true,
  },
  {
    restaurantID: 5,
    restaurantName: "Sagar Ratna",
    address: "Sector 17, Chandigarh",
    type: "South Indian",
    parkingLot: false,
    rating: 4.3,
    reviewsCount: 650,
    deliveryTime: "15-20 min",
    priceLevel: "₹",
    image:
      "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?q=80&w=600&auto=format&fit=crop",
    isPopular: false,
  },
  {
    restaurantID: 6,
    restaurantName: "Sweet Tooth Confectionery",
    address: "Bandra West, Mumbai, Maharashtra",
    type: "Desserts",
    parkingLot: true,
    rating: 4.7,
    reviewsCount: 420,
    deliveryTime: "10-15 min",
    priceLevel: "₹₹",
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=600&auto=format&fit=crop",
    isPopular: false,
  },
  {
    restaurantID: 7,
    restaurantName: "Golden Dragon Chinese",
    address: "Salt Lake, Kolkata, West Bengal",
    type: "Chinese",
    parkingLot: true,
    rating: 4.4,
    reviewsCount: 780,
    deliveryTime: "20-30 min",
    priceLevel: "₹₹",
    image:
      "https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=600&auto=format&fit=crop",
    isPopular: false,
  },
];

const CATEGORIES = [
  { id: "all", name: "All Foods", emoji: "🍽️" },
  { id: "Biryani", name: "Biryani", emoji: "🍛" },
  { id: "Burgers", name: "Burgers", emoji: "🍔" },
  { id: "Pizza", name: "Pizza", emoji: "🍕" },
  { id: "South Indian", name: "South Indian", emoji: "🥞" },
  { id: "Desserts", name: "Desserts", emoji: "🍰" },
  { id: "Chinese", name: "Chinese", emoji: "🍜" },
];

const PROMOS = [
  {
    id: 1,
    title: "Free Delivery",
    sub: "On orders above ₹299",
    code: "FREESHIP",
    bg: Colors.primary[900],
    accent: Colors.brand,
    emoji: "🛵",
  },
  {
    id: 2,
    title: "50% OFF TODAY",
    sub: "Up to ₹120 on your first meal",
    code: "FEAST50",
    bg: Colors.accent[900],
    accent: Colors.cta,
    emoji: "🔥",
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// 2. MAIN HOME FEED COMPONENT
// ─────────────────────────────────────────────────────────────────────────────

const HomeScreen = () => {
  const navigation = useNavigation<any>();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  const filteredRestaurants = useMemo(() => {
    return RESTAURANTS.filter((r) => {
      const matchesCategory =
        selectedCategory === "all" || r.type === selectedCategory;
      const matchesSearch =
        r.restaurantName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.address.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const handleCartPress = () => {
    navigation.navigate("Cart");
  };

  useEffect(() => {
    const id = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(id);
  }, []);

  if (isLoading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="small" color={Colors.brand} />
      </View>
    );
  }

  return (
    <View style={styles.root}>
      {/* ── Custom App Header ────────────────── */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.locationLabel}>DELIVER TO</Text>
          <Pressable
            style={({ pressed }) => [
              {
                opacity: pressed ? 0.7 : 1,
              },
              styles.locationSelector,
            ]}
          >
            <Text style={styles.locationText}>📍 Kolkata, WB</Text>
            <Text style={styles.dropdownArrow}>▼</Text>
          </Pressable>
        </View>

        <View style={styles.headerRight}>
          {/* Cart Icon with badge */}
          <Pressable
            style={({ pressed }) => [
              {
                opacity: pressed ? 0.75 : 1,
              },
              styles.headerIconButton,
            ]}
            onPress={handleCartPress}
          >
            <Text style={styles.headerIcon}>🛒</Text>
            <View style={styles.badgeContainer}>
              <Text style={styles.badgeText}>3</Text>
            </View>
          </Pressable>

          {/* User Profile Avatar */}
          <Avatar />
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        {/* Welcome greeting */}
        <View style={styles.greetingContainer}>
          <Text style={styles.greetingTitle}>Hello, Foodie! 👋</Text>
          <Text style={styles.greetingSub}>What are we eating today?</Text>
        </View>

        {/* ── Search Bar ──────────────────────── */}
        <View style={styles.searchContainer}>
          <View style={styles.searchBox}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput
              style={styles.searchInput}
              placeholder="Search dishes, restaurants..."
              placeholderTextColor={Colors.text.placeholder}
              value={searchQuery}
              onChangeText={setSearchQuery}
              autoCorrect={false}
            />
            {searchQuery !== "" && (
              <TouchableOpacity onPress={() => setSearchQuery("")}>
                <Text style={styles.clearIcon}>✖</Text>
              </TouchableOpacity>
            )}
          </View>
          <Pressable style={styles.filterButton}>
            <Text style={styles.filterButtonIcon}>🎛️</Text>
          </Pressable>
        </View>

        {/* ── Promo Banner (Swipeable Carousel) ─ */}
        <View style={styles.promoContainer}>
          <FlatList
            data={PROMOS}
            keyExtractor={(item) => String(item.id)}
            renderItem={({ item }) => <PromoCard promo={item} />}
            horizontal
            initialNumToRender={1}
            showsHorizontalScrollIndicator={false}
          />
        </View>

        {/* ── Categories ──────────────────────── */}
        <View style={styles.categoriesSection}>
          <Text style={styles.sectionHeaderTitle}> All Food Categories </Text>
          <Categories
            data={CATEGORIES}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
          />
        </View>

        {/* ── Nearby / All Restaurants Section ── */}
        <View style={styles.listSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionHeaderTitle}>
              {selectedCategory !== "all"
                ? `${selectedCategory} Restaurants`
                : "All Restaurants"}
            </Text>
            <Text style={styles.resultsCount}>
              {filteredRestaurants.length} found
            </Text>
          </View>

          <AllRestaurant data={filteredRestaurants} />
        </View>
      </ScrollView>
    </View>
  );
};

const PromoCard = ({ promo }: { promo: any }) => {
  return (
    <View style={[styles.promoCard, { backgroundColor: promo.bg }]}>
      <View style={styles.promoTextWrap}>
        <Text style={styles.promoTag}>LIMITED OFFER</Text>
        <Text style={styles.promoTitle}>{promo.title}</Text>
        <Text style={styles.promoSub}>{promo.sub}</Text>
        <View style={styles.promoCodeContainer}>
          <Text style={styles.promoCodeLabel}>USE CODE: </Text>
          <Text style={[styles.promoCodeText, { color: promo.accent }]}>
            {promo.code}
          </Text>
        </View>
      </View>
      <View style={styles.promoEmojiWrap}>
        <Text style={styles.promoEmoji}>{promo.emoji}</Text>
      </View>
    </View>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// 3. BOTTOM TAB NAVIGATION STACK
// ─────────────────────────────────────────────────────────────────────────────

const Tab = createBottomTabNavigator();

function TabBarIcon({
  emoji,
  label,
  focused,
}: {
  emoji: string;
  label: string;
  focused: boolean;
}) {
  return (
    <View style={tabBarStyles.iconWrap}>
      <Text
        style={[
          tabBarStyles.iconEmoji,
          focused && tabBarStyles.iconEmojiActive,
        ]}
      >
        {emoji}
      </Text>
      <Text
        style={[
          tabBarStyles.iconLabel,
          focused && tabBarStyles.iconLabelActive,
        ]}
        numberOfLines={1}
      >
        {label}
      </Text>
    </View>
  );
}

function MyTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          height: Platform.OS === "ios" ? 84 : 68,
          backgroundColor: Colors.surface.card,
          borderTopWidth: 1,
          borderTopColor: Colors.surface.divider,
          paddingTop: Platform.OS === "ios" ? Spacing[1.5] : Spacing[1],
          paddingBottom: Platform.OS === "ios" ? Spacing[5] : Spacing[2],
          elevation: 10,
          shadowColor: Colors.neutral[900],
          shadowOffset: { width: 0, height: -4 },
          shadowOpacity: 0.06,
          shadowRadius: 10,
        },
        tabBarIconStyle: {
          width: "100%",
          height: "100%",
          justifyContent: "center",
          alignItems: "center",
        },
      }}
    >
      <Tab.Screen
        name="Feed"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabBarIcon emoji="🏠" label="Home" focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="SearchTab"
        component={SearchScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabBarIcon emoji="🔍" label="Search" focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="OrderTab"
        component={OrderScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabBarIcon emoji="📦" label="Orders" focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="ProfileTab"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabBarIcon emoji="👤" label="Profile" focused={focused} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

export default MyTabs;

// ─────────────────────────────────────────────────────────────────────────────
// STYLESHEETS
// ─────────────────────────────────────────────────────────────────────────────

const tabBarStyles = StyleSheet.create({
  iconWrap: {
    alignItems: "center",
    justifyContent: "center",
    gap: 3,
    width: SW / 4,
  },
  iconEmoji: {
    fontSize: 18,
    opacity: 0.5,
  },
  iconEmojiActive: {
    opacity: 1,
    transform: [{ scale: 1.08 }],
  },
  iconLabel: {
    fontSize: 10.5,
    fontWeight: Theme.FontWeight.medium,
    color: Colors.text.tertiary,
    letterSpacing: 0.1,
  },
  iconLabelActive: {
    fontWeight: Theme.FontWeight.bold,
    color: Colors.brand,
  },
});

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.surface.background,
  },
  scrollContent: {
    paddingBottom: Spacing.bottomSafeArea + Spacing[10],
  },
  centerContainer: {
    height: 50,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: Spacing.pagePaddingH,
  },
  errorText: {
    color: Colors.semantic.error,
    fontSize: Theme.FontSize.sm,
    fontWeight: Theme.FontWeight.medium,
  },
  header: {
    height: Platform.OS === "ios" ? 104 : 80,
    paddingTop: Platform.OS === "ios" ? 44 : 24,
    paddingHorizontal: Spacing.pagePaddingH,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: Colors.surface.card,
    borderBottomWidth: 1,
    borderBottomColor: Colors.surface.divider,
  },
  headerLeft: {
    flexDirection: "column",
  },
  locationLabel: {
    fontSize: Theme.FontSize.xs,
    fontWeight: Theme.FontWeight.bold,
    color: Colors.text.tertiary,
    letterSpacing: 0.8,
  },
  locationSelector: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 2,
    gap: 4,
  },
  locationText: {
    fontSize: Theme.FontSize.base,
    fontWeight: Theme.FontWeight.bold,
    color: Colors.text.primary,
  },
  dropdownArrow: {
    fontSize: 10,
    color: Colors.brand,
    marginLeft: 2,
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing[3.5],
  },
  headerIconButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: Colors.surface.cardMuted,
    alignItems: "center",
    justifyContent: "center",
  },
  headerIcon: {
    fontSize: 18,
  },
  badgeContainer: {
    position: "absolute",
    top: -2,
    right: -2,
    backgroundColor: Colors.surface.badge,
    borderRadius: 8,
    minWidth: 16,
    height: 16,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 3,
  },
  badgeText: {
    fontSize: 9,
    fontWeight: "bold",
    color: Colors.text.onPrimary,
  },
  greetingContainer: {
    paddingHorizontal: Spacing.pagePaddingH,
    marginTop: Spacing[5],
    marginBottom: Spacing[4],
  },
  greetingTitle: {
    fontSize: Theme.FontSize.xl,
    fontWeight: Theme.FontWeight.bold,
    color: Colors.text.primary,
  },
  greetingSub: {
    fontSize: Theme.FontSize.base,
    color: Colors.text.secondary,
    marginTop: 2,
  },
  searchContainer: {
    paddingHorizontal: Spacing.pagePaddingH,
    flexDirection: "row",
    gap: Spacing[3],
    marginBottom: Spacing[6],
  },
  searchBox: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.surface.inputFill,
    borderRadius: Radius.input,
    paddingHorizontal: Spacing[3.5],
    height: 48,
    borderWidth: 1.5,
    borderColor: Colors.surface.inputBorder,
  },
  searchIcon: {
    fontSize: 16,
    marginRight: Spacing[2],
  },
  searchInput: {
    flex: 1,
    fontSize: Theme.FontSize.base,
    color: Colors.text.primary,
    padding: 0,
  },
  clearIcon: {
    fontSize: 14,
    color: Colors.text.tertiary,
    paddingHorizontal: 4,
  },
  filterButton: {
    width: 48,
    height: 48,
    borderRadius: Radius.input,
    backgroundColor: Colors.brand,
    alignItems: "center",
    justifyContent: "center",
    ...Shadows.brand,
  },
  filterButtonIcon: {
    fontSize: 18,
  },
  promoContainer: {
    marginBottom: Spacing[6],
  },
  promoCard: {
    width: SW - Spacing.pagePaddingH * 2,
    marginLeft: Spacing.pagePaddingH,
    marginRight: Spacing[1],
    borderRadius: Radius.card,
    paddingHorizontal: Spacing.cardPaddingLg,
    paddingVertical: Spacing.cardPaddingLg,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    overflow: "hidden",
  },
  promoTextWrap: {
    flex: 1,
    zIndex: 1,
  },
  promoTag: {
    fontSize: 9,
    fontWeight: "bold",
    color: "#FFFFFF",
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    alignSelf: "flex-start",
    letterSpacing: 0.5,
    marginBottom: Spacing[2],
  },
  promoTitle: {
    fontSize: Theme.FontSize.xl,
    fontWeight: Theme.FontWeight.bold,
    color: "#FFFFFF",
  },
  promoSub: {
    fontSize: Theme.FontSize.sm,
    color: "rgba(255,255,255,0.85)",
    marginTop: 4,
  },
  promoCodeContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: Spacing[3],
  },
  promoCodeLabel: {
    fontSize: Theme.FontSize.xs,
    color: "rgba(255,255,255,0.6)",
    fontWeight: "500",
  },
  promoCodeText: {
    fontSize: Theme.FontSize.xs,
    fontWeight: "bold",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 6,
    paddingVertical: 1.5,
    borderRadius: 4,
  },
  promoEmojiWrap: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: "rgba(255,255,255,0.12)",
    alignItems: "center",
    justifyContent: "center",
  },
  promoEmoji: {
    fontSize: 40,
  },
  categoriesSection: {
    marginBottom: Spacing[6],
  },
  categoriesScroll: {
    paddingLeft: Spacing.pagePaddingH,
    paddingRight: Spacing.pagePaddingH,
    gap: Spacing[2],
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
  featuredSection: {
    marginBottom: Spacing[6],
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: Spacing.pagePaddingH,
    marginBottom: Spacing[3],
  },
  sectionHeaderTitle: {
    fontSize: Theme.FontSize.lg,
    fontWeight: Theme.FontWeight.bold,
    color: Colors.text.primary,
    marginLeft: Spacing[3.5],
    marginBottom: Spacing[2],
  },
  seeAllLink: {
    fontSize: Theme.FontSize.sm,
    fontWeight: Theme.FontWeight.bold,
    color: Colors.brand,
  },
  featuredScroll: {
    paddingLeft: Spacing.pagePaddingH,
    paddingRight: Spacing.pagePaddingH,
    gap: Spacing[4],
  },
  featuredCard: {
    width: 240,
    backgroundColor: Colors.surface.card,
    borderRadius: Radius.card,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: Colors.surface.divider,
    ...Shadows.md,
  },
  featuredCardImg: {
    width: "100%",
    height: 130,
    backgroundColor: Colors.surface.skeleton,
  },
  ratingBadge: {
    position: "absolute",
    top: Spacing[2.5],
    right: Spacing[2.5],
    backgroundColor: "#FFFFFF",
    borderRadius: Radius.chip,
    paddingHorizontal: Spacing[2],
    paddingVertical: 3,
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
    elevation: 3,
    shadowColor: Colors.neutral[900],
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  starIcon: {
    fontSize: 10,
  },
  ratingVal: {
    fontSize: Theme.FontSize.xs,
    fontWeight: Theme.FontWeight.bold,
    color: Colors.text.primary,
  },
  featuredContent: {
    padding: Spacing.cardPadding,
  },
  featuredCardName: {
    fontSize: Theme.FontSize.base,
    fontWeight: Theme.FontWeight.bold,
    color: Colors.text.primary,
  },
  featuredCardSub: {
    fontSize: Theme.FontSize.xs,
    color: Colors.text.secondary,
    marginTop: 2,
  },
  featuredCardBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: Spacing[2.5],
  },
  featuredCardPrice: {
    fontSize: Theme.FontSize.sm,
    fontWeight: Theme.FontWeight.bold,
    color: Colors.brand,
  },
  parkingBadge: {
    backgroundColor: Colors.primary[50],
    borderRadius: 4,
    paddingHorizontal: 5,
    paddingVertical: 1.5,
  },
  parkingBadgeText: {
    fontSize: 9,
    fontWeight: "bold",
    color: Colors.brand,
  },
  listSection: {
    paddingBottom: Spacing[4],
  },
  resultsCount: {
    fontSize: Theme.FontSize.xs,
    color: Colors.text.tertiary,
  },

  rowCardBadges: {
    flexDirection: "row",
    marginTop: Spacing[2],
    gap: Spacing[2],
  },
  parkingBadgeRow: {
    backgroundColor: Colors.primary[50],
    borderColor: Colors.primary[100],
    borderWidth: 1,
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  parkingBadgeRowText: {
    fontSize: 9,
    fontWeight: "bold",
    color: Colors.brand,
  },
  noParkingBadgeRow: {
    backgroundColor: Colors.neutral[50],
    borderColor: Colors.neutral[100],
    borderWidth: 1,
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  noParkingBadgeRowText: {
    fontSize: 9,
    fontWeight: "500",
    color: Colors.text.secondary,
  },
});
