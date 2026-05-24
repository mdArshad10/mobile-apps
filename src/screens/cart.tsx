/**
 * Cart Screen & Checkout Flow
 *
 * Implements a high-fidelity checkout experience with:
 *   - Customizable items list (interactive + / - counters, remove items)
 *   - Live bill details calculation (subtotal, GST tax, delivery charge)
 *   - Interactive promo code input (try 'FEAST50' or 'FREESHIP' to see live discount updates!)
 *   - Payment method toggle selector (UPI, Cards, Cash on Delivery)
 *   - Animated order placement sequence (shows success checkmark overlay and routes to Orders list)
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
  Alert,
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

const { width: SW, height: SH } = Dimensions.get('window');

// ─────────────────────────────────────────────────────────────────────────────
// TYPES & MOCK DATA
// ─────────────────────────────────────────────────────────────────────────────

type CartItem = {
  itemID: number;
  itemName: string;
  itemPrice: number;
  imageUrl: string;
  quantity: number;
  isVeg: boolean;
};

const INITIAL_CART_ITEMS: CartItem[] = [
  {
    itemID: 101,
    itemName: 'Special Mutton Biryani',
    itemPrice: 380,
    imageUrl: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=300&auto=format&fit=crop',
    quantity: 1,
    isVeg: false,
  },
  {
    itemID: 104,
    itemName: 'Mirchi Ka Salan',
    itemPrice: 60,
    imageUrl: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=300&auto=format&fit=crop',
    quantity: 2,
    isVeg: true,
  },
];

export default function CartScreen() {
  const navigation = useNavigation<any>();

  // State
  const [cartItems, setCartItems] = useState<CartItem[]>(INITIAL_CART_ITEMS);
  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<'FEAST50' | 'FREESHIP' | null>(null);
  const [promoError, setPromoError] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'UPI' | 'CARD' | 'COD'>('UPI');
  const [orderPlaced, setOrderPlaced] = useState(false);

  // Cart Adjustments
  const updateQty = (itemID: number, change: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.itemID === itemID) {
            const nextQty = item.quantity + change;
            return { ...item, quantity: nextQty };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (itemID: number) => {
    setCartItems((prev) => prev.filter((item) => item.itemID !== itemID));
  };

  // Calculations
  const subtotal = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + item.itemPrice * item.quantity, 0);
  }, [cartItems]);

  const deliveryCharge = useMemo(() => {
    if (subtotal === 0) return 0;
    if (appliedPromo === 'FREESHIP' || subtotal >= 500) return 0;
    return 40;
  }, [subtotal, appliedPromo]);

  const discount = useMemo(() => {
    if (appliedPromo === 'FEAST50') {
      return Math.min(Math.round(subtotal * 0.5), 120); // 50% discount up to ₹120
    }
    return 0;
  }, [subtotal, appliedPromo]);

  const gstTax = useMemo(() => {
    if (subtotal === 0) return 0;
    return Math.round(subtotal * 0.05); // 5% GST tax
  }, [subtotal]);

  const grandTotal = useMemo(() => {
    if (subtotal === 0) return 0;
    return subtotal + gstTax + deliveryCharge - discount;
  }, [subtotal, gstTax, deliveryCharge, discount]);

  // Promo Code Validation
  const handleApplyPromo = () => {
    setPromoError('');
    const code = promoCode.trim().toUpperCase();

    if (code === 'FEAST50') {
      setAppliedPromo('FEAST50');
      setPromoCode('');
    } else if (code === 'FREESHIP') {
      setAppliedPromo('FREESHIP');
      setPromoCode('');
    } else if (code === '') {
      setPromoError('Please enter a coupon code.');
    } else {
      setPromoError('Invalid coupon code. Try FEAST50 or FREESHIP');
    }
  };

  const handleRemovePromo = () => {
    setAppliedPromo(null);
  };

  // Checkout Placement
  const handlePlaceOrder = () => {
    if (cartItems.length === 0) return;
    setOrderPlaced(true);
  };

  const handleTrackOrder = () => {
    // Reset back to Feed navigation tab, or open Orders lists
    navigation.reset({
      index: 0,
      routes: [{ name: 'Home' }],
    });
  };

  // ── RENDER SUCCESS OVERLAY ─────────────────
  if (orderPlaced) {
    return (
      <View style={successStyles.root}>
        <StatusBar style="light" />
        <View style={successStyles.card}>
          <View style={successStyles.checkCircle}>
            <Text style={successStyles.checkEmoji}>🎉</Text>
          </View>
          <Text style={successStyles.title}>Order Placed!</Text>
          <Text style={successStyles.sub}>
            Your meal is cooked, packed, and will arrive in approx. 25 minutes.
          </Text>

          <View style={successStyles.receiptCard}>
            <Text style={successStyles.receiptText}>
              Total Paid: <Text style={successStyles.receiptAmount}>₹{grandTotal}</Text>
            </Text>
            <Text style={successStyles.receiptText}>
              Payment: <Text style={successStyles.receiptPayment}>{paymentMethod === 'COD' ? 'Cash on Delivery' : paymentMethod === 'CARD' ? 'Card Payment' : 'Google Pay (UPI)'}</Text>
            </Text>
          </View>

          <TouchableOpacity
            style={successStyles.btn}
            onPress={handleTrackOrder}
            activeOpacity={0.8}
          >
            <Text style={successStyles.btnText}>Back to Home</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // ── RENDER CART VIEW ──────────────────────
  return (
    <SafeAreaView style={styles.root}>
      <StatusBar style="dark" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
          activeOpacity={0.7}
        >
          <Text style={styles.backEmoji}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerTitleWrap}>
          <Text style={styles.headerTitle}>Checkout</Text>
          {cartItems.length > 0 && (
            <Text style={styles.headerSub}>Paradise Biryani • Jubilee Hills</Text>
          )}
        </View>
        <View style={{ width: 40 }} /> {/* Spacer */}
      </View>

      {cartItems.length > 0 ? (
        <>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
          >
            {/* Delivery address details */}
            <View style={styles.cardSection}>
              <View style={styles.sectionHeaderRow}>
                <Text style={styles.sectionTitle}>Delivery Location</Text>
                <TouchableOpacity>
                  <Text style={styles.changeLink}>Change</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.addressRow}>
                <Text style={styles.addressEmoji}>📍</Text>
                <View style={styles.addressTextCol}>
                  <Text style={styles.addressLabel}>Home (Jubilee Hills)</Text>
                  <Text style={styles.addressVal} numberOfLines={1}>
                    Road No 36, Beside Metro Station, Hyderabad, 500033
                  </Text>
                </View>
              </View>
            </View>

            {/* Cart Items list */}
            <View style={styles.cardSection}>
              <Text style={styles.sectionTitle}>Items Selected</Text>
              {cartItems.map((item) => (
                <View key={item.itemID} style={styles.itemRow}>
                  <Image source={{ uri: item.imageUrl }} style={styles.itemImage} />
                  
                  <View style={styles.itemInfo}>
                    <View style={styles.itemTitleRow}>
                      <View style={[styles.vegIndicator, { borderColor: item.isVeg ? '#10B981' : '#EF4444' }]}>
                        <View style={[styles.vegDot, { backgroundColor: item.isVeg ? '#10B981' : '#EF4444' }]} />
                      </View>
                      <Text style={styles.itemName} numberOfLines={1}>
                        {item.itemName}
                      </Text>
                    </View>
                    <Text style={styles.itemPrice}>₹{item.itemPrice}</Text>
                  </View>

                  {/* Quantity adjusters */}
                  <View style={styles.itemQtyActions}>
                    <View style={styles.counterBox}>
                      <TouchableOpacity
                        style={styles.counterBtn}
                        onPress={() => updateQty(item.itemID, -1)}
                      >
                        <Text style={styles.counterBtnText}>-</Text>
                      </TouchableOpacity>
                      <Text style={styles.counterVal}>{item.quantity}</Text>
                      <TouchableOpacity
                        style={styles.counterBtn}
                        onPress={() => updateQty(item.itemID, 1)}
                      >
                        <Text style={styles.counterBtnText}>+</Text>
                      </TouchableOpacity>
                    </View>

                    <TouchableOpacity
                      style={styles.removeBtn}
                      onPress={() => removeItem(item.itemID)}
                    >
                      <Text style={styles.removeText}>Remove</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ))}
            </View>

            {/* Promo Codes */}
            <View style={styles.cardSection}>
              <Text style={styles.sectionTitle}>Offers & Coupons</Text>
              
              {appliedPromo ? (
                <View style={styles.appliedPromoBox}>
                  <View style={styles.promoLeft}>
                    <Text style={styles.promoTagEmoji}>🎟️</Text>
                    <View>
                      <Text style={styles.promoCodeName}>Code '{appliedPromo}' Applied</Text>
                      <Text style={styles.promoCodeDiscount}>
                        {appliedPromo === 'FEAST50' ? 'Saved 50% (up to ₹120)!' : 'Free Shipping applied!'}
                      </Text>
                    </View>
                  </View>
                  <TouchableOpacity onPress={handleRemovePromo} activeOpacity={0.7}>
                    <Text style={styles.removePromoLink}>Remove</Text>
                  </TouchableOpacity>
                </View>
              ) : (
                <View style={styles.promoInputRow}>
                  <View style={styles.promoInputWrapper}>
                    <TextInput
                      style={styles.promoInput}
                      placeholder="Enter promo code (e.g. FEAST50)"
                      placeholderTextColor={Colors.text.placeholder}
                      value={promoCode}
                      onChangeText={(t) => {
                        setPromoCode(t);
                        setPromoError('');
                      }}
                      autoCapitalize="characters"
                      autoCorrect={false}
                    />
                  </View>
                  <TouchableOpacity
                    style={styles.applyBtn}
                    onPress={handleApplyPromo}
                    activeOpacity={0.8}
                  >
                    <Text style={styles.applyBtnText}>Apply</Text>
                  </TouchableOpacity>
                </View>
              )}
              {promoError !== '' && <Text style={styles.errorText}>{promoError}</Text>}
            </View>

            {/* Payment Method Option */}
            <View style={styles.cardSection}>
              <Text style={styles.sectionTitle}>Select Payment Mode</Text>
              <View style={styles.paymentSelectorRow}>
                <TouchableOpacity
                  style={[styles.paymentChip, paymentMethod === 'UPI' && styles.paymentChipActive]}
                  onPress={() => setPaymentMethod('UPI')}
                  activeOpacity={0.8}
                >
                  <Text style={styles.paymentEmoji}>⚡</Text>
                  <Text style={[styles.paymentLabel, paymentMethod === 'UPI' && styles.paymentLabelActive]}>
                    GPay (UPI)
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.paymentChip, paymentMethod === 'CARD' && styles.paymentChipActive]}
                  onPress={() => setPaymentMethod('CARD')}
                  activeOpacity={0.8}
                >
                  <Text style={styles.paymentEmoji}>💳</Text>
                  <Text style={[styles.paymentLabel, paymentMethod === 'CARD' && styles.paymentLabelActive]}>
                    Credit Card
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.paymentChip, paymentMethod === 'COD' && styles.paymentChipActive]}
                  onPress={() => setPaymentMethod('COD')}
                  activeOpacity={0.8}
                >
                  <Text style={styles.paymentEmoji}>💵</Text>
                  <Text style={[styles.paymentLabel, paymentMethod === 'COD' && styles.paymentLabelActive]}>
                    COD Cash
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Bill Details card */}
            <View style={styles.cardSection}>
              <Text style={styles.sectionTitle}>Bill Breakdown</Text>
              
              <View style={styles.billDetailsRow}>
                <Text style={styles.billDetailLabel}>Item Subtotal</Text>
                <Text style={styles.billDetailVal}>₹{subtotal}</Text>
              </View>

              <View style={styles.billDetailsRow}>
                <Text style={styles.billDetailLabel}>Taxes & GST (5%)</Text>
                <Text style={styles.billDetailVal}>₹{gstTax}</Text>
              </View>

              <View style={styles.billDetailsRow}>
                <Text style={styles.billDetailLabel}>Delivery Charges</Text>
                <Text style={styles.billDetailVal}>
                  {deliveryCharge === 0 ? (
                    <Text style={{ color: '#10B981', fontWeight: 'bold' }}>FREE</Text>
                  ) : (
                    `₹${deliveryCharge}`
                  )}
                </Text>
              </View>

              {discount > 0 && (
                <View style={styles.billDetailsRow}>
                  <Text style={[styles.billDetailLabel, { color: '#10B981' }]}>Promo Discount</Text>
                  <Text style={[styles.billDetailVal, { color: '#10B981' }]}>- ₹{discount}</Text>
                </View>
              )}

              <View style={styles.divider} />

              <View style={[styles.billDetailsRow, { marginBottom: 0 }]}>
                <Text style={styles.grandTotalLabel}>To Pay</Text>
                <Text style={styles.grandTotalVal}>₹{grandTotal}</Text>
              </View>
            </View>

            {/* Cancellation terms notes */}
            <View style={styles.notesContainer}>
              <Text style={styles.notesText}>
                ⚠️ <Text style={{ fontWeight: '600' }}>Cancellation Policy:</Text> Orders cannot be cancelled once preparation begins. Please double check items before placing order.
              </Text>
            </View>
          </ScrollView>

          {/* Checkout sticky CTA Footer */}
          <View style={styles.checkoutFooter}>
            <View style={styles.footerLeft}>
              <Text style={styles.footerPrice}>₹{grandTotal}</Text>
              <Text style={styles.footerLabel}>Grand Total</Text>
            </View>

            <TouchableOpacity
              style={styles.placeOrderBtn}
              onPress={handlePlaceOrder}
              activeOpacity={0.85}
            >
              <Text style={styles.placeOrderText}>Place Order  →</Text>
            </TouchableOpacity>
          </View>
        </>
      ) : (
        /* Empty Cart View */
        <View style={styles.emptyRoot}>
          <Text style={styles.emptyEmoji}>🛒</Text>
          <Text style={styles.emptyTitle}>Your Cart is Empty</Text>
          <Text style={styles.emptySub}>
            Good food is waiting for you. Head over to our restaurants to explore yummy dishes.
          </Text>
          <TouchableOpacity
            style={styles.exploreBtn}
            onPress={() => navigation.navigate('Home')}
            activeOpacity={0.8}
          >
            <Text style={styles.exploreText}>Explore Restaurants</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STYLESHEETS
// ─────────────────────────────────────────────────────────────────────────────

const successStyles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.primary[900],
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.pagePaddingH,
  },
  card: {
    width: '100%',
    backgroundColor: Colors.surface.background,
    borderRadius: Radius.card,
    paddingVertical: Spacing[10],
    paddingHorizontal: Spacing.cardPaddingLg,
    alignItems: 'center',
    elevation: 8,
    shadowColor: Colors.neutral[900],
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 15,
  },
  checkCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: Colors.primary[50],
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing[6],
  },
  checkEmoji: {
    fontSize: 48,
  },
  title: {
    fontSize: FontSize['2xl'],
    fontWeight: FontWeight.bold,
    color: Colors.text.primary,
    marginBottom: Spacing[2],
  },
  sub: {
    fontSize: FontSize.base,
    color: Colors.text.secondary,
    textAlign: 'center',
    lineHeight: FontSize.base * 1.5,
    paddingHorizontal: Spacing[3],
    marginBottom: Spacing[6],
  },
  receiptCard: {
    width: '100%',
    backgroundColor: Colors.surface.cardMuted,
    borderRadius: Radius.cardSm,
    padding: Spacing[4],
    marginBottom: Spacing[8],
    borderWidth: 1,
    borderColor: Colors.surface.divider,
    gap: Spacing[2],
  },
  receiptText: {
    fontSize: FontSize.sm,
    color: Colors.text.secondary,
    textAlign: 'center',
  },
  receiptAmount: {
    fontWeight: 'bold',
    color: Colors.brand,
  },
  receiptPayment: {
    fontWeight: 'bold',
    color: Colors.text.primary,
  },
  btn: {
    backgroundColor: Colors.brand,
    borderRadius: Radius.button,
    paddingVertical: Spacing[4],
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6,
    shadowColor: Colors.brand,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
  },
  btnText: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.bold,
    color: Colors.text.onPrimary,
  },
});

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.surface.background,
  },
  scrollContent: {
    paddingBottom: Spacing.bottomSafeArea + Spacing[28],
    paddingTop: Spacing[3],
  },
  header: {
    height: Platform.OS === 'ios' ? 64 : 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.pagePaddingH,
    backgroundColor: Colors.surface.card,
    borderBottomWidth: 1.5,
    borderBottomColor: Colors.surface.divider,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.surface.cardMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backEmoji: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text.primary,
  },
  headerTitleWrap: {
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
    color: Colors.text.primary,
  },
  headerSub: {
    fontSize: 10,
    fontWeight: 'bold',
    color: Colors.text.tertiary,
    marginTop: 1,
  },
  cardSection: {
    backgroundColor: Colors.surface.card,
    borderRadius: Radius.card,
    padding: Spacing.cardPaddingLg,
    marginHorizontal: Spacing.pagePaddingH,
    marginBottom: Spacing[4],
    borderWidth: 1,
    borderColor: Colors.surface.divider,
    ...Shadows.sm,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing[3.5],
  },
  sectionTitle: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.bold,
    color: Colors.text.primary,
    marginBottom: Spacing[3.5],
  },
  changeLink: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.bold,
    color: Colors.brand,
  },
  addressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing[3],
  },
  addressEmoji: {
    fontSize: 20,
  },
  addressTextCol: {
    flex: 1,
  },
  addressLabel: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.bold,
    color: Colors.text.primary,
  },
  addressVal: {
    fontSize: FontSize.xs,
    color: Colors.text.secondary,
    marginTop: 2,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing[3],
    borderBottomWidth: 1,
    borderBottomColor: Colors.surface.divider,
    gap: Spacing[3],
  },
  itemImage: {
    width: 48,
    height: 48,
    borderRadius: Radius.imageSm,
    backgroundColor: Colors.surface.skeleton,
  },
  itemInfo: {
    flex: 1,
  },
  itemTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  vegIndicator: {
    width: 12,
    height: 12,
    borderWidth: 1,
    borderRadius: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  vegDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
  },
  itemName: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.bold,
    color: Colors.text.primary,
    flex: 1,
  },
  itemPrice: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.bold,
    color: Colors.brand,
    marginTop: 2,
  },
  itemQtyActions: {
    alignItems: 'flex-end',
    gap: 4,
  },
  counterBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.brand,
    borderRadius: Radius.cardSm,
    paddingHorizontal: 4,
    paddingVertical: 3,
  },
  counterBtn: {
    paddingHorizontal: 6,
  },
  counterBtnText: {
    fontSize: FontSize.sm,
    fontWeight: 'bold',
    color: Colors.text.onPrimary,
  },
  counterVal: {
    fontSize: FontSize.sm,
    fontWeight: 'bold',
    color: Colors.text.onPrimary,
    minWidth: 16,
    textAlign: 'center',
  },
  removeBtn: {
    paddingVertical: 2,
  },
  removeText: {
    fontSize: 9,
    fontWeight: 'bold',
    color: Colors.text.tertiary,
  },
  promoInputRow: {
    flexDirection: 'row',
    gap: Spacing[3],
  },
  promoInputWrapper: {
    flex: 1,
    backgroundColor: Colors.surface.inputFill,
    borderColor: Colors.surface.inputBorder,
    borderWidth: 1.5,
    borderRadius: Radius.input,
    paddingHorizontal: Spacing[3.5],
    justifyContent: 'center',
    height: 44,
  },
  promoInput: {
    fontSize: FontSize.sm,
    color: Colors.text.primary,
    padding: 0,
  },
  applyBtn: {
    backgroundColor: Colors.surface.card,
    borderColor: Colors.brand,
    borderWidth: 1.5,
    borderRadius: Radius.input,
    paddingHorizontal: Spacing[4],
    justifyContent: 'center',
    alignItems: 'center',
  },
  applyBtnText: {
    fontSize: FontSize.sm,
    fontWeight: 'bold',
    color: Colors.brand,
  },
  appliedPromoBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#ECFDF5',
    borderColor: '#A7F3D0',
    borderWidth: 1,
    borderRadius: Radius.cardSm,
    padding: Spacing[3],
  },
  promoLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing[2.5],
  },
  promoTagEmoji: {
    fontSize: 18,
  },
  promoCodeName: {
    fontSize: FontSize.sm,
    fontWeight: 'bold',
    color: '#047857',
  },
  promoCodeDiscount: {
    fontSize: 10,
    color: '#065F46',
    marginTop: 1,
  },
  removePromoLink: {
    fontSize: FontSize.xs,
    fontWeight: 'bold',
    color: Colors.cta,
  },
  errorText: {
    fontSize: FontSize.xs,
    color: Colors.cta,
    marginTop: Spacing[2],
  },
  paymentSelectorRow: {
    flexDirection: 'row',
    gap: Spacing[2],
  },
  paymentChip: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.surface.card,
    borderColor: Colors.surface.inputBorder,
    borderWidth: 1.5,
    borderRadius: Radius.button,
    paddingVertical: Spacing[3],
    gap: 4,
  },
  paymentChipActive: {
    backgroundColor: Colors.brand,
    borderColor: Colors.brand,
  },
  paymentEmoji: {
    fontSize: 14,
  },
  paymentLabel: {
    fontSize: 11,
    fontWeight: FontWeight.semiBold,
    color: Colors.text.secondary,
  },
  paymentLabelActive: {
    color: Colors.text.onPrimary,
    fontWeight: FontWeight.bold,
  },
  billDetailsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing[3],
  },
  billDetailLabel: {
    fontSize: FontSize.sm,
    color: Colors.text.secondary,
  },
  billDetailVal: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semiBold,
    color: Colors.text.primary,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.surface.divider,
    marginVertical: Spacing[3.5],
  },
  grandTotalLabel: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.bold,
    color: Colors.text.primary,
  },
  grandTotalVal: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.bold,
    color: Colors.brand,
  },
  notesContainer: {
    marginHorizontal: Spacing.pagePaddingH,
    marginTop: Spacing[2],
  },
  notesText: {
    fontSize: 10,
    color: Colors.text.tertiary,
    lineHeight: 14,
  },
  checkoutFooter: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.surface.card,
    borderTopWidth: 1.5,
    borderTopColor: Colors.surface.divider,
    paddingHorizontal: Spacing.pagePaddingH,
    paddingTop: Spacing[3.5],
    paddingBottom: Platform.OS === 'ios' ? Spacing[6] : Spacing[3.5],
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 10,
    shadowColor: Colors.neutral[900],
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
  },
  footerLeft: {
    flexDirection: 'column',
  },
  footerPrice: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
    color: Colors.brand,
  },
  footerLabel: {
    fontSize: 10,
    color: Colors.text.tertiary,
    marginTop: 1,
  },
  placeOrderBtn: {
    backgroundColor: Colors.brand,
    borderRadius: Radius.button,
    paddingVertical: Spacing[3.5],
    paddingHorizontal: Spacing[8],
    elevation: 4,
    shadowColor: Colors.brand,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  placeOrderText: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.bold,
    color: Colors.text.onPrimary,
  },
  emptyRoot: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing[10],
  },
  emptyEmoji: {
    fontSize: 64,
    opacity: 0.45,
    marginBottom: Spacing[4],
  },
  emptyTitle: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
    color: Colors.text.primary,
    marginBottom: Spacing[2],
  },
  emptySub: {
    fontSize: FontSize.sm,
    color: Colors.text.secondary,
    textAlign: 'center',
    lineHeight: FontSize.sm * 1.5,
    marginBottom: Spacing[7],
  },
  exploreBtn: {
    backgroundColor: Colors.brand,
    borderRadius: Radius.button,
    paddingVertical: Spacing[3.5],
    paddingHorizontal: Spacing[8],
    elevation: 3,
  },
  exploreText: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.bold,
    color: Colors.text.onPrimary,
  },
});
