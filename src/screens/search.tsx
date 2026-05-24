/**
 * Search Screen
 *
 * Implements a high-fidelity search interface:
 *   - Search box with active border focus rings
 *   - Interactive popular/recent search tag chips
 *   - Menu search results matching the Fake Restaurant API items schema:
 *     { itemID, itemName, itemDescription, itemPrice, restaurantName, restaurantID, imageUrl }
 *   - Interactive Add-to-cart status triggers
 */

import React, { useState, useMemo } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Image,
  Dimensions,
  Platform,
  SafeAreaView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';

// Design System
import {
  Colors,
  FontSize,
  FontWeight,
  Radius,
  Spacing,
  Shadows,
} from '../style';

const { width: SW } = Dimensions.get('window');

// ─────────────────────────────────────────────────────────────────────────────
// TYPES & MOCK DATA (Synced with restaurantDetail menu list)
// ─────────────────────────────────────────────────────────────────────────────

type SearchItem = {
  itemID: number;
  itemName: string;
  itemDescription: string;
  itemPrice: number;
  restaurantName: string;
  restaurantID: number;
  imageUrl: string;
  isVeg: boolean;
};

const SEARCHABLE_ITEMS: SearchItem[] = [
  {
    itemID: 101,
    itemName: 'Special Mutton Biryani',
    itemDescription: 'Signature basmati rice dish cooked with tender mutton pieces, aromatic spices, and saffron.',
    itemPrice: 380,
    restaurantName: 'Paradise Biryani',
    restaurantID: 1,
    imageUrl: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=300&auto=format&fit=crop',
    isVeg: false,
  },
  {
    itemID: 102,
    itemName: 'Chicken Dum Biryani',
    itemDescription: 'Traditional Hyderabad chicken dum biryani, marinated chicken layers cooked slowly under steam.',
    itemPrice: 320,
    restaurantName: 'Paradise Biryani',
    restaurantID: 1,
    imageUrl: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?q=80&w=300&auto=format&fit=crop',
    isVeg: false,
  },
  {
    itemID: 201,
    itemName: 'Classic Cheeseburger',
    itemDescription: 'Grilled flame-kissed patty, melted cheddar cheese, lettuce, fresh pickles, and house special sauce.',
    itemPrice: 180,
    restaurantName: 'The Burger Club',
    restaurantID: 2,
    imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=300&auto=format&fit=crop',
    isVeg: false,
  },
  {
    itemID: 203,
    itemName: 'Peri Peri Loaded Fries',
    itemDescription: 'Golden fries seasoned with peri-peri rub, topped with warm melted liquid cheese.',
    itemPrice: 140,
    restaurantName: 'The Burger Club',
    restaurantID: 2,
    imageUrl: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=300&auto=format&fit=crop',
    isVeg: true,
  },
  {
    itemID: 301,
    itemName: 'Margherita Pizza',
    itemDescription: 'Simple perfection with San Marzano tomato sauce, fresh mozzarella, extra virgin olive oil, and fresh basil.',
    itemPrice: 299,
    restaurantName: 'Pizza Express',
    restaurantID: 3,
    imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=300&auto=format&fit=crop',
    isVeg: true,
  },
  {
    itemID: 302,
    itemName: 'Fiery Pepperoni Supreme',
    itemDescription: 'Spicy pepperoni slices, smoked mozzarella, fresh red chilies, oregano, and honey drizzle.',
    itemPrice: 420,
    restaurantName: 'Pizza Express',
    restaurantID: 3,
    imageUrl: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?q=80&w=300&auto=format&fit=crop',
    isVeg: false,
  },
  {
    itemID: 103,
    itemName: 'Double Ka Meetha',
    itemDescription: 'Delectable bread pudding dessert soaked in saffron milk and garnished with cashews.',
    itemPrice: 120,
    restaurantName: 'Paradise Biryani',
    restaurantID: 1,
    imageUrl: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?q=80&w=300&auto=format&fit=crop',
    isVeg: true,
  },
];

const POPULAR_SEARCH_TAGS = ['Biryani', 'Pizza', 'Burger', 'Fries', 'Mutton', 'Cheese'];

// ─────────────────────────────────────────────────────────────────────────────
// MAIN SCREEN
// ─────────────────────────────────────────────────────────────────────────────

export default function SearchScreen() {
  const navigation = useNavigation<any>();
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  // Cart quantity simulations
  const [cartCount, setCartCount] = useState<Record<number, number>>({});

  const handleAdd = (itemID: number) => {
    setCartCount((prev) => ({
      ...prev,
      [itemID]: (prev[itemID] || 0) + 1,
    }));
  };

  const handleRemove = (itemID: number) => {
    setCartCount((prev) => {
      const val = prev[itemID] || 0;
      if (val <= 1) {
        const next = { ...prev };
        delete next[itemID];
        return next;
      }
      return {
        ...prev,
        [itemID]: val - 1,
      };
    });
  };

  // Live filter results based on query
  const filteredResults = useMemo(() => {
    if (query.trim() === '') return [];
    return SEARCHABLE_ITEMS.filter(
      (item) =>
        item.itemName.toLowerCase().includes(query.toLowerCase()) ||
        item.itemDescription.toLowerCase().includes(query.toLowerCase()) ||
        item.restaurantName.toLowerCase().includes(query.toLowerCase())
    );
  }, [query]);

  return (
    <SafeAreaView style={styles.root}>
      <StatusBar style="dark" />

      {/* Header Search Box */}
      <View style={styles.header}>
        <View style={[styles.searchBox, isFocused && styles.searchBoxActive]}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search dishes, cuisines, spots..."
            placeholderTextColor={Colors.text.placeholder}
            value={query}
            onChangeText={setQuery}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            autoCorrect={false}
          />
          {query !== '' && (
            <TouchableOpacity onPress={() => setQuery('')}>
              <Text style={styles.clearIcon}>✖</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        {query.trim() === '' ? (
          /* Popular searches */
          <View style={styles.tagsSection}>
            <Text style={styles.sectionTitle}>Popular Searches</Text>
            <View style={styles.tagsContainer}>
              {POPULAR_SEARCH_TAGS.map((tag) => (
                <TouchableOpacity
                  key={tag}
                  style={styles.tagChip}
                  onPress={() => setQuery(tag)}
                  activeOpacity={0.75}
                >
                  <Text style={styles.tagText}>{tag}</Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Help Prompt Illustration */}
            <View style={styles.helpContainer}>
              <Text style={styles.helpEmoji}>🍕🍛🍔</Text>
              <Text style={styles.helpTitle}>Find your favorite dish</Text>
              <Text style={styles.helpSub}>
                Type or select a popular search keyword to discover nearby restaurants and items.
              </Text>
            </View>
          </View>
        ) : (
          /* Search Results */
          <View style={styles.resultsSection}>
            <View style={styles.resultsHeaderRow}>
              <Text style={styles.resultsHeaderTitle}>Search Results for "{query}"</Text>
              <Text style={styles.resultsCount}>{filteredResults.length} found</Text>
            </View>

            {filteredResults.length > 0 ? (
              filteredResults.map((item) => {
                const qty = cartCount[item.itemID] || 0;
                return (
                  <View key={item.itemID} style={styles.itemRowCard}>
                    <Image source={{ uri: item.imageUrl }} style={styles.itemImg} />
                    
                    <View style={styles.itemContentCol}>
                      <View style={styles.tagRow}>
                        <View
                          style={[
                            styles.vegIndicator,
                            { borderColor: item.isVeg ? '#10B981' : '#EF4444' },
                          ]}
                        >
                          <View
                            style={[
                              styles.vegDot,
                              { backgroundColor: item.isVeg ? '#10B981' : '#EF4444' },
                            ]}
                          />
                        </View>
                        <Text style={styles.restaurantTag} numberOfLines={1}>
                          {item.restaurantName}
                        </Text>
                      </View>

                      <Text style={styles.itemName} numberOfLines={1}>
                        {item.itemName}
                      </Text>
                      <Text style={styles.itemPrice}>₹{item.itemPrice}</Text>
                      
                      <Text style={styles.itemDesc} numberOfLines={2}>
                        {item.itemDescription}
                      </Text>
                    </View>

                    {/* Interactive Counter Adjuster */}
                    <View style={styles.itemActionCol}>
                      {qty > 0 ? (
                        <View style={styles.qtyBox}>
                          <TouchableOpacity
                            style={styles.qtyBtn}
                            onPress={() => handleRemove(item.itemID)}
                          >
                            <Text style={styles.qtyBtnText}>-</Text>
                          </TouchableOpacity>
                          <Text style={styles.qtyVal}>{qty}</Text>
                          <TouchableOpacity
                            style={styles.qtyBtn}
                            onPress={() => handleAdd(item.itemID)}
                          >
                            <Text style={styles.qtyBtnText}>+</Text>
                          </TouchableOpacity>
                        </View>
                      ) : (
                        <TouchableOpacity
                          style={styles.addBtn}
                          onPress={() => handleAdd(item.itemID)}
                          activeOpacity={0.8}
                        >
                          <Text style={styles.addBtnText}>ADD</Text>
                        </TouchableOpacity>
                      )}
                    </View>
                  </View>
                );
              })
            ) : (
              /* No results state */
              <View style={styles.emptyContainer}>
                <Text style={styles.emptyEmoji}>🔍</Text>
                <Text style={styles.emptyTitle}>No Results Found</Text>
                <Text style={styles.emptySub}>
                  We couldn't find any dishes matching "{query}". Try checking the spelling.
                </Text>
              </View>
            )}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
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
    paddingBottom: Spacing.bottomSafeArea + Spacing[10],
  },
  header: {
    height: Platform.OS === 'ios' ? 76 : 64,
    justifyContent: 'center',
    paddingHorizontal: Spacing.pagePaddingH,
    backgroundColor: Colors.surface.card,
    borderBottomWidth: 1.5,
    borderBottomColor: Colors.surface.divider,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface.inputFill,
    borderColor: Colors.surface.inputBorder,
    borderWidth: 1.5,
    borderRadius: Radius.input,
    height: 46,
    paddingHorizontal: Spacing[3.5],
  },
  searchBoxActive: {
    borderColor: Colors.brand,
    backgroundColor: Colors.primary[50],
  },
  searchIcon: {
    fontSize: 16,
    marginRight: Spacing[2],
  },
  searchInput: {
    flex: 1,
    fontSize: FontSize.base,
    color: Colors.text.primary,
    padding: 0,
  },
  clearIcon: {
    fontSize: 14,
    color: Colors.text.tertiary,
    paddingHorizontal: 4,
  },
  tagsSection: {
    paddingHorizontal: Spacing.pagePaddingH,
    paddingTop: Spacing[5],
  },
  sectionTitle: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.bold,
    color: Colors.text.primary,
    marginBottom: Spacing[3.5],
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing[2.5],
  },
  tagChip: {
    backgroundColor: Colors.surface.card,
    borderColor: Colors.surface.inputBorder,
    borderWidth: 1.5,
    borderRadius: Radius.chip,
    paddingHorizontal: Spacing[3.5],
    paddingVertical: Spacing[2],
  },
  tagText: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semiBold,
    color: Colors.text.secondary,
  },
  helpContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing[16],
    gap: Spacing[2],
  },
  helpEmoji: {
    fontSize: 42,
    opacity: 0.7,
    marginBottom: Spacing[1.5],
  },
  helpTitle: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.bold,
    color: Colors.text.primary,
  },
  helpSub: {
    fontSize: FontSize.sm,
    color: Colors.text.secondary,
    textAlign: 'center',
    paddingHorizontal: Spacing[8],
    lineHeight: FontSize.sm * 1.5,
  },
  resultsSection: {
    paddingHorizontal: Spacing.pagePaddingH,
    paddingTop: Spacing[5],
  },
  resultsHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing[4.5],
  },
  resultsHeaderTitle: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.bold,
    color: Colors.text.primary,
  },
  resultsCount: {
    fontSize: FontSize.xs,
    color: Colors.text.tertiary,
  },
  itemRowCard: {
    flexDirection: 'row',
    backgroundColor: Colors.surface.card,
    borderColor: Colors.surface.divider,
    borderWidth: 1,
    borderRadius: Radius.card,
    padding: Spacing.cardPaddingLg,
    marginBottom: Spacing[4],
    alignItems: 'center',
    gap: Spacing[3.5],
    ...Shadows.sm,
  },
  itemImg: {
    width: 76,
    height: 76,
    borderRadius: Radius.imageSm,
    backgroundColor: Colors.surface.skeleton,
  },
  itemContentCol: {
    flex: 1,
  },
  tagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginBottom: 2,
  },
  vegIndicator: {
    width: 10,
    height: 10,
    borderWidth: 1,
    borderRadius: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  vegDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
  },
  restaurantTag: {
    fontSize: 9,
    fontWeight: 'bold',
    color: Colors.text.tertiary,
    textTransform: 'uppercase',
  },
  itemName: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.bold,
    color: Colors.text.primary,
  },
  itemPrice: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.bold,
    color: Colors.brand,
    marginTop: 1,
  },
  itemDesc: {
    fontSize: 10,
    color: Colors.text.secondary,
    lineHeight: 14,
    marginTop: 3,
  },
  itemActionCol: {
    alignItems: 'flex-end',
  },
  addBtn: {
    backgroundColor: Colors.surface.card,
    borderColor: Colors.brand,
    borderWidth: 1.5,
    borderRadius: Radius.cardSm,
    paddingVertical: 5,
    paddingHorizontal: Spacing[3.5],
    minWidth: 56,
    alignItems: 'center',
  },
  addBtnText: {
    fontSize: FontSize.xs,
    fontWeight: 'bold',
    color: Colors.brand,
  },
  qtyBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.brand,
    borderRadius: Radius.cardSm,
    paddingHorizontal: 4,
    paddingVertical: 4,
  },
  qtyBtn: {
    paddingHorizontal: 5,
  },
  qtyBtnText: {
    fontSize: FontSize.xs,
    fontWeight: 'bold',
    color: Colors.text.onPrimary,
  },
  qtyVal: {
    fontSize: FontSize.xs,
    fontWeight: 'bold',
    color: Colors.text.onPrimary,
    minWidth: 12,
    textAlign: 'center',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing[16],
    gap: Spacing[1.5],
  },
  emptyEmoji: {
    fontSize: 48,
    opacity: 0.5,
  },
  emptyTitle: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.bold,
    color: Colors.text.primary,
  },
  emptySub: {
    fontSize: FontSize.sm,
    color: Colors.text.secondary,
    textAlign: 'center',
    paddingHorizontal: Spacing[8],
  },
});
