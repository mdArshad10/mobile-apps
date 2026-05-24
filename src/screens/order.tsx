/**
 * Order History & Tracking Screen
 *
 * Implements a high-fidelity order tracking experience with:
 *   - Active order status tracking card (Live stepper progress: Placed ── Cooked ── Out for Delivery)
 *   - Past orders history list displaying dates, pricing, list of dishes, and delivery status
 *   - Reorder quick CTA button
 *   - Fully styled using the brand design system
 */

import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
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
// TYPES & MOCK DATA
// ─────────────────────────────────────────────────────────────────────────────

type OrderStatus = 'PLACED' | 'PREPARING' | 'DISPATCHED' | 'DELIVERED' | 'CANCELLED';

type OrderRecord = {
  id: string;
  restaurantName: string;
  restaurantImage: string;
  itemsSummary: string;
  price: number;
  date: string;
  status: OrderStatus;
  isLive?: boolean;
};

const ORDERS_MOCK: OrderRecord[] = [
  {
    id: 'FST-9824',
    restaurantName: 'Paradise Biryani',
    restaurantImage: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=300&auto=format&fit=crop',
    itemsSummary: '1x Special Mutton Biryani, 2x Mirchi Ka Salan',
    price: 500,
    date: 'Today, 11:42 PM',
    status: 'PREPARING',
    isLive: true,
  },
  {
    id: 'FST-8711',
    restaurantName: 'The Burger Club',
    restaurantImage: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=300&auto=format&fit=crop',
    itemsSummary: '1x Classic Cheeseburger, 1x Peri Peri Loaded Fries',
    price: 320,
    date: 'Yesterday, 8:15 PM',
    status: 'DELIVERED',
  },
  {
    id: 'FST-7430',
    restaurantName: 'Pizza Express',
    restaurantImage: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=300&auto=format&fit=crop',
    itemsSummary: '1x Margherita Pizza, 1x Garlic Breadsticks',
    price: 419,
    date: '15 May, 1:30 PM',
    status: 'DELIVERED',
  },
  {
    id: 'FST-6311',
    restaurantName: 'Sagar Ratna',
    restaurantImage: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?q=80&w=300&auto=format&fit=crop',
    itemsSummary: '2x Rava Masala Dosa, 1x Filter Coffee',
    price: 280,
    date: '10 May, 9:00 AM',
    status: 'DELIVERED',
  },
  {
    id: 'FST-5219',
    restaurantName: 'Golden Dragon Chinese',
    restaurantImage: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=300&auto=format&fit=crop',
    itemsSummary: '1x Chilli Garlic Noodles, 1x Veg Spring Roll',
    price: 340,
    date: '02 May, 7:15 PM',
    status: 'CANCELLED',
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// MAIN SCREEN
// ─────────────────────────────────────────────────────────────────────────────

export default function OrderScreen() {
  const navigation = useNavigation<any>();
  const [orders, setOrders] = useState<OrderRecord[]>(ORDERS_MOCK);

  const getStatusColor = (status: OrderStatus) => {
    switch (status) {
      case 'PREPARING':
      case 'DISPATCHED':
        return Colors.brand;
      case 'DELIVERED':
        return '#10B981'; // emerald green
      case 'CANCELLED':
        return Colors.cta; // red
      default:
        return Colors.text.secondary;
    }
  };

  const handleReorder = (order: OrderRecord) => {
    // Navigate straight to cart as a shortcut demo
    navigation.navigate('Cart');
  };

  return (
    <SafeAreaView style={styles.root}>
      <StatusBar style="dark" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Orders</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* ── Active Live Order Tracking Card ── */}
        {orders.filter((o) => o.isLive).map((order) => (
          <View key={order.id} style={styles.liveCard}>
            <View style={styles.liveHeader}>
              <View style={styles.liveDotWrap}>
                <View style={styles.livePulseDot} />
                <Text style={styles.liveHeaderText}>LIVE ORDER TRACKING</Text>
              </View>
              <Text style={styles.liveIdText}>{order.id}</Text>
            </View>

            <View style={styles.liveContentRow}>
              <Image source={{ uri: order.restaurantImage }} style={styles.liveRestaurantImg} />
              <View style={styles.liveContentCol}>
                <Text style={styles.liveRestaurantName}>{order.restaurantName}</Text>
                <Text style={styles.liveItemsText} numberOfLines={1}>
                  {order.itemsSummary}
                </Text>
                <Text style={styles.livePriceText}>Total Amount: ₹{order.price}</Text>
              </View>
            </View>

            <View style={styles.stepperContainer}>
              <View style={styles.stepCol}>
                <View style={[styles.stepCircle, styles.stepCircleActive]}>
                  <Text style={styles.stepCheck}>✓</Text>
                </View>
                <Text style={styles.stepLabel}>Order Placed</Text>
              </View>

              <View style={[styles.stepperLine, styles.stepperLineActive]} />

              <View style={styles.stepCol}>
                <View style={[styles.stepCircle, styles.stepCircleActive, styles.pulseCircle]}>
                  <Text style={styles.stepEmoji}>👨‍🍳</Text>
                </View>
                <Text style={[styles.stepLabel, styles.stepLabelActive]}>Preparing</Text>
              </View>

              <View style={styles.stepperLine} />

              <View style={styles.stepCol}>
                <View style={styles.stepCircle}>
                  <Text style={styles.stepEmoji}>🛵</Text>
                </View>
                <Text style={styles.stepLabel}>On the Way</Text>
              </View>
            </View>

            <TouchableOpacity style={styles.trackDetailsBtn} activeOpacity={0.8}>
              <Text style={styles.trackDetailsBtnText}>Contact Delivery Agent</Text>
            </TouchableOpacity>
          </View>
        ))}

        {/* ── Past Orders Section ─────────────── */}
        <View style={styles.pastSection}>
          <Text style={styles.sectionTitle}>Past Orders</Text>

          {orders
            .filter((o) => !o.isLive)
            .map((order) => (
              <View key={order.id} style={styles.pastCard}>
                <View style={styles.pastTopRow}>
                  <Image source={{ uri: order.restaurantImage }} style={styles.pastImg} />
                  <View style={styles.pastDetailsCol}>
                    <Text style={styles.pastName}>{order.restaurantName}</Text>
                    <Text style={styles.pastDate}>{order.date}</Text>
                    <Text style={styles.pastPrice}>₹{order.price}</Text>
                  </View>

                  <View style={styles.statusBadgeCol}>
                    <View
                      style={[
                        styles.statusBadge,
                        {
                          backgroundColor:
                            order.status === 'DELIVERED'
                              ? '#E6FBF3'
                              : order.status === 'CANCELLED'
                              ? '#FEE2E2'
                              : Colors.primary[50],
                        },
                      ]}
                    >
                      <Text style={[styles.statusText, { color: getStatusColor(order.status) }]}>
                        {order.status}
                      </Text>
                    </View>
                  </View>
                </View>

                <View style={styles.rowDivider} />

                <Text style={styles.itemsSummaryText}>{order.itemsSummary}</Text>

                <View style={styles.pastCardActions}>
                  <TouchableOpacity
                    style={styles.reorderBtn}
                    onPress={() => handleReorder(order)}
                    activeOpacity={0.8}
                  >
                    <Text style={styles.reorderText}>Reorder</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.supportLink} activeOpacity={0.7}>
                    <Text style={styles.supportLinkText}>Get Help</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
        </View>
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
    paddingTop: Spacing[4],
  },
  header: {
    height: Platform.OS === 'ios' ? 64 : 56,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.pagePaddingH,
    backgroundColor: Colors.surface.card,
    borderBottomWidth: 1.5,
    borderBottomColor: Colors.surface.divider,
  },
  headerTitle: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
    color: Colors.text.primary,
  },
  liveCard: {
    backgroundColor: Colors.surface.card,
    borderRadius: Radius.card,
    marginHorizontal: Spacing.pagePaddingH,
    marginBottom: Spacing[6],
    borderWidth: 1.5,
    borderColor: Colors.brand,
    padding: Spacing.cardPaddingLg,
    elevation: 8,
    shadowColor: Colors.brand,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 15,
  },
  liveHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing[4],
  },
  liveDotWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  livePulseDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.cta,
  },
  liveHeaderText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: Colors.cta,
    letterSpacing: 0.5,
  },
  liveIdText: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.bold,
    color: Colors.text.tertiary,
  },
  liveContentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing[3.5],
    marginBottom: Spacing[5],
  },
  liveRestaurantImg: {
    width: 60,
    height: 60,
    borderRadius: Radius.imageSm,
    backgroundColor: Colors.surface.skeleton,
  },
  liveContentCol: {
    flex: 1,
  },
  liveRestaurantName: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.bold,
    color: Colors.text.primary,
  },
  liveItemsText: {
    fontSize: FontSize.xs,
    color: Colors.text.secondary,
    marginTop: 2,
  },
  livePriceText: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.bold,
    color: Colors.brand,
    marginTop: 4,
  },
  stepperContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing[2],
    marginBottom: Spacing[6],
  },
  stepCol: {
    alignItems: 'center',
    width: 76,
  },
  stepCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.surface.cardMuted,
    borderWidth: 1.5,
    borderColor: Colors.surface.inputBorder,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  stepCircleActive: {
    backgroundColor: Colors.brand,
    borderColor: Colors.brand,
  },
  pulseCircle: {
    // simulated pulse ring
    shadowColor: Colors.brand,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 6,
    elevation: 3,
  },
  stepCheck: {
    fontSize: 12,
    fontWeight: 'bold',
    color: Colors.text.onPrimary,
  },
  stepEmoji: {
    fontSize: 14,
  },
  stepLabel: {
    fontSize: 9,
    fontWeight: FontWeight.medium,
    color: Colors.text.tertiary,
    textAlign: 'center',
  },
  stepLabelActive: {
    color: Colors.brand,
    fontWeight: FontWeight.bold,
  },
  stepperLine: {
    flex: 1,
    height: 2.5,
    backgroundColor: Colors.surface.inputBorder,
    marginBottom: 12,
  },
  stepperLineActive: {
    backgroundColor: Colors.brand,
  },
  trackDetailsBtn: {
    backgroundColor: Colors.brand,
    borderRadius: Radius.button,
    paddingVertical: Spacing[3],
    alignItems: 'center',
    justifyContent: 'center',
  },
  trackDetailsBtnText: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.bold,
    color: Colors.text.onPrimary,
  },
  pastSection: {
    paddingHorizontal: Spacing.pagePaddingH,
  },
  sectionTitle: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.bold,
    color: Colors.text.primary,
    marginBottom: Spacing[4],
  },
  pastCard: {
    backgroundColor: Colors.surface.card,
    borderRadius: Radius.card,
    borderWidth: 1,
    borderColor: Colors.surface.divider,
    padding: Spacing.cardPaddingLg,
    marginBottom: Spacing[4],
    ...Shadows.sm,
  },
  pastTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing[3],
  },
  pastImg: {
    width: 50,
    height: 50,
    borderRadius: Radius.imageSm,
    backgroundColor: Colors.surface.skeleton,
  },
  pastDetailsCol: {
    flex: 1,
  },
  pastName: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.bold,
    color: Colors.text.primary,
  },
  pastDate: {
    fontSize: 10,
    color: Colors.text.tertiary,
    marginTop: 2,
  },
  pastPrice: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.bold,
    color: Colors.brand,
    marginTop: 2,
  },
  statusBadgeCol: {
    alignItems: 'flex-end',
  },
  statusBadge: {
    borderRadius: Radius.chip,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  statusText: {
    fontSize: 9,
    fontWeight: 'bold',
    letterSpacing: 0.2,
  },
  rowDivider: {
    height: 1,
    backgroundColor: Colors.surface.divider,
    marginVertical: Spacing[3.5],
  },
  itemsSummaryText: {
    fontSize: FontSize.xs,
    color: Colors.text.secondary,
    lineHeight: FontSize.xs * 1.45,
  },
  pastCardActions: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing[4],
    gap: Spacing[4],
  },
  reorderBtn: {
    backgroundColor: Colors.surface.card,
    borderColor: Colors.brand,
    borderWidth: 1.5,
    borderRadius: Radius.button,
    paddingVertical: 6,
    paddingHorizontal: Spacing[4],
  },
  reorderText: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.bold,
    color: Colors.brand,
  },
  supportLink: {
    paddingVertical: 6,
  },
  supportLinkText: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.bold,
    color: Colors.text.secondary,
  },
});
