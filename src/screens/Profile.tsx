import React from "react";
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
  Pressable,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";

// Design System
import {
  Colors,
  FontSize,
  FontWeight,
  Radius,
  Spacing,
  Shadows,
} from "../style";

const { width: SW } = Dimensions.get("window");

// ─────────────────────────────────────────────────────────────────────────────
// SUB-COMPONENTS
// ─────────────────────────────────────────────────────────────────────────────

type MenuRowProps = {
  emoji: string;
  title: string;
  subtitle?: string;
  onPress?: () => void;
  isDestructive?: boolean;
};

type ProfileStatProps = {
  code: string;
  value: string;
  label: string;
  helper: string;
  accentStyle: object;
};

function SettingMenuRow({
  emoji,
  title,
  subtitle,
  onPress,
  isDestructive = false,
}: MenuRowProps) {
  return (
    <TouchableOpacity
      style={styles.menuRow}
      onPress={onPress}
      activeOpacity={0.72}
    >
      <View style={styles.menuRowLeft}>
        <View
          style={[
            styles.menuRowIconBg,
            isDestructive && styles.destructiveIconBg,
          ]}
        >
          <Text style={styles.menuRowEmoji}>{emoji}</Text>
        </View>
        <View>
          <Text
            style={[
              styles.menuRowTitle,
              isDestructive && styles.destructiveTitle,
            ]}
          >
            {title}
          </Text>
          {subtitle && <Text style={styles.menuRowSub}>{subtitle}</Text>}
        </View>
      </View>
      <Text
        style={[styles.chevron, isDestructive && styles.destructiveChevron]}
      >
        ▶
      </Text>
    </TouchableOpacity>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// MAIN PROFILE SCREEN
// ─────────────────────────────────────────────────────────────────────────────

export default function ProfileScreen() {
  const navigation = useNavigation<any>();

  const handleLogout = () => {
    // Reset back to onboarding/login
    navigation.reset({
      index: 0,
      routes: [{ name: "login" }],
    });
  };

  return (
    <View style={styles.root}>
      <StatusBar style="light" />

      {/* ── Scrollable Body ───────────────────── */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        bounces={false}
      >
        {/* ── Brand Background Top Hero ────────── */}
        <View style={styles.heroBackground}>
          <View style={styles.blob1} />
          <View style={styles.blob2} />
        </View>

        <SafeAreaView>
          {/* Header Title */}
          <Text style={styles.screenHeader}>My Profile</Text>

          {/* ── Profile Info Card ──────────────── */}
          <View style={styles.profileCardWrapper}>
            <View style={styles.profileCard}>
              <View style={styles.avatarWrapper}>
                <Image
                  source={{
                    uri: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=250&auto=format&fit=crop",
                  }}
                  style={styles.avatarImage}
                />
                <View style={styles.verifiedBadge}>
                  <Text style={styles.verifiedCheck}>✓</Text>
                </View>
              </View>

              <Text style={styles.userName}>Jane Doe</Text>
              <Text style={styles.userEmail}>jane.doe@example.com</Text>

              {/* Loyalty Tag */}
              <View style={styles.loyaltyTag}>
                <Text style={styles.loyaltyTagEmoji}>👑</Text>
                <Text style={styles.loyaltyTagText}>FEAST GOLD MEMBER</Text>
              </View>
            </View>
          </View>
        </SafeAreaView>

        {/* ── Quick Stats Metric Row ─────────── */}
        <View style={styles.statsContainer}>
          <Pressable style={styles.statBox}>
            <Text style={styles.statVal}>42</Text>
            <Text style={styles.statLabel}>Orders Placed</Text>
          </Pressable>

          <View style={styles.verticalDivider} />

          <TouchableOpacity style={styles.statBox} activeOpacity={0.78}>
            <Text style={styles.statVal}>12</Text>
            <Text style={styles.statLabel}>Favorites</Text>
          </TouchableOpacity>

          <View style={styles.verticalDivider} />

          <TouchableOpacity style={styles.statBox} activeOpacity={0.78}>
            <Text style={styles.statVal}>₹580</Text>
            <Text style={styles.statLabel}>Feast Wallet</Text>
          </TouchableOpacity>
        </View>

        {/* ── Settings Group List ─────────────── */}
        <View style={styles.menuGroup}>
          <Text style={styles.menuGroupLabel}>Food & Orders</Text>
          <View style={styles.menuGroupCard}>
            <SettingMenuRow
              emoji="🍔"
              title="My Food Orders"
              subtitle="Track live order status and past history"
              onPress={() => navigation.navigate("OrderTab")}
            />
            <View style={styles.rowDivider} />
            <SettingMenuRow
              emoji="📍"
              title="Manage Addresses"
              subtitle="Home, Work, and other custom locations"
            />
            <View style={styles.rowDivider} />
            <SettingMenuRow
              emoji="🎟️"
              title="Vouchers & Coupons"
              subtitle="Explore unused discounts and rewards"
            />
          </View>
        </View>

        <View style={styles.menuGroup}>
          <Text style={styles.menuGroupLabel}>App Settings</Text>
          <View style={styles.menuGroupCard}>
            <SettingMenuRow
              emoji="💳"
              title="Payment Methods"
              subtitle="Manage saved cards, UPI codes, and wallets"
            />
            <View style={styles.rowDivider} />
            <SettingMenuRow
              emoji="⚙️"
              title="Account Settings"
              subtitle="Notifications, dark mode, permissions"
            />
            <View style={styles.rowDivider} />
            <SettingMenuRow
              emoji="💬"
              title="Help & Support"
              subtitle="24/7 instant chat with support agents"
            />
          </View>
        </View>

        {/* ── Log Out Actions ─────────────────── */}
        <View style={[styles.menuGroup, { marginBottom: Spacing[10] }]}>
          <View style={styles.menuGroupCard}>
            <SettingMenuRow
              emoji="🚪"
              title="Sign Out Account"
              onPress={handleLogout}
              isDestructive
            />
          </View>
        </View>
      </ScrollView>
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
    paddingBottom: Spacing.bottomSafeArea + Spacing[10],
  },
  heroBackground: {
    height: Platform.OS === "ios" ? 240 : 200,
    backgroundColor: Colors.primary[900],
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    overflow: "hidden",
  },
  blob1: {
    position: "absolute",
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: Colors.primary[700],
    top: -60,
    right: -40,
    opacity: 0.5,
  },
  blob2: {
    position: "absolute",
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: Colors.primary[800],
    top: -20,
    left: -45,
    opacity: 0.45,
  },
  screenHeader: {
    fontSize: FontSize["2xl"],
    fontWeight: FontWeight.bold,
    color: "#FDFAF6",
    textAlign: "center",
    marginTop: Platform.OS === "ios" ? 12 : 28,
    marginBottom: Spacing[4],
  },
  profileCardWrapper: {
    paddingHorizontal: Spacing.pagePaddingH,
  },
  profileCard: {
    backgroundColor: Colors.surface.card,
    borderRadius: Radius.card,
    paddingVertical: Spacing[6],
    alignItems: "center",
    borderWidth: 1,
    borderColor: Colors.surface.divider,
    elevation: 6,
    shadowColor: Colors.neutral[900],
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
  },
  avatarWrapper: {
    position: "relative",
    marginBottom: Spacing[3.5],
  },
  avatarImage: {
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 2.5,
    borderColor: Colors.brand,
  },
  verifiedBadge: {
    position: "absolute",
    bottom: 2,
    right: 2,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "#10B981",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: Colors.surface.card,
  },
  verifiedCheck: {
    fontSize: 10,
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  userName: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
    color: Colors.text.primary,
  },
  userEmail: {
    fontSize: FontSize.xs,
    color: Colors.text.tertiary,
    marginTop: 2,
  },
  loyaltyTag: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.primary[50],
    borderColor: Colors.primary[100],
    borderWidth: 1,
    borderRadius: Radius.chip,
    paddingHorizontal: Spacing[3.5],
    paddingVertical: Spacing[1.5],
    marginTop: Spacing[3.5],
    gap: 4,
  },
  loyaltyTagEmoji: {
    fontSize: 12,
  },
  loyaltyTagText: {
    fontSize: 9,
    fontWeight: "bold",
    color: Colors.brand,
    letterSpacing: 0.8,
  },
  statsContainer: {
    flexDirection: "row",
    backgroundColor: Colors.surface.card,
    borderRadius: Radius.card,
    marginHorizontal: Spacing.pagePaddingH,
    marginTop: Spacing[5],
    paddingVertical: Spacing[4],
    borderWidth: 1,
    borderColor: Colors.surface.divider,
    ...Shadows.sm,
  },
  statBox: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  statVal: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.bold,
    color: Colors.text.primary,
  },
  statLabel: {
    fontSize: 10,
    color: Colors.text.secondary,
    fontWeight: "500",
    marginTop: 2,
  },
  verticalDivider: {
    width: 1,
    height: "100%",
    backgroundColor: Colors.surface.divider,
  },
  menuGroup: {
    marginTop: Spacing[5],
    paddingHorizontal: Spacing.pagePaddingH,
  },
  menuGroupLabel: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.bold,
    color: Colors.text.tertiary,
    textTransform: "uppercase",
    letterSpacing: 0.8,
    marginBottom: Spacing[2.5],
    paddingLeft: 4,
  },
  menuGroupCard: {
    backgroundColor: Colors.surface.card,
    borderRadius: Radius.card,
    borderWidth: 1,
    borderColor: Colors.surface.divider,
    overflow: "hidden",
    ...Shadows.sm,
  },
  menuRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: Spacing[4],
    paddingHorizontal: Spacing.cardPaddingLg,
  },
  menuRowLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing[3.5],
    flex: 1,
  },
  menuRowIconBg: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.surface.cardMuted,
    alignItems: "center",
    justifyContent: "center",
  },
  destructiveIconBg: {
    backgroundColor: "#FEE2E2",
  },
  menuRowEmoji: {
    fontSize: 16,
  },
  menuRowTitle: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.semiBold,
    color: Colors.text.primary,
  },
  destructiveTitle: {
    color: "#EF4444",
  },
  menuRowSub: {
    fontSize: FontSize.xs,
    color: Colors.text.secondary,
    marginTop: 2,
  },
  chevron: {
    fontSize: 10,
    color: Colors.text.tertiary,
  },
  destructiveChevron: {
    color: "#FCA5A5",
  },
  rowDivider: {
    height: 1,
    backgroundColor: Colors.surface.divider,
    marginHorizontal: Spacing.cardPaddingLg,
  },
});
