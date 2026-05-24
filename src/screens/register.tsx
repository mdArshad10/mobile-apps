/**
 * Register Screen
 *
 * Layout: Brand hero top (dark amber) → rising form card (warm white)
 * Animations: staggered entrance on mount, input focus ring
 * Expo SDK 55 | React Native Animated API
 */

import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { useNavigation } from "@react-navigation/native";
import { Colors, FontSize, FontWeight, Radius, Spacing } from "../style";
import { User } from "../mock-data/data";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { registerSchema, RegisterSchemaType } from "../schema/login.schema";

const { width: SW, height: SH } = Dimensions.get("window");
const HERO_H = SH * 0.28; // slightly smaller hero to make space for register form fields

// ─────────────────────────────────────────────────────────────────────────────
// Sub-components
// ─────────────────────────────────────────────────────────────────────────────

type InputFieldProps = {
  label: string;
  value: string;
  onChangeText: (t: string) => void;
  placeholder: string;
  keyboardType?: "default" | "email-address" | "phone-pad";
  autoCapitalize?: "none" | "words";
  secureTextEntry?: boolean;
  rightElement?: React.ReactNode;
  focused: boolean;
  onFocus: () => void;
  onBlur: () => void;
  error?: string;
};

function InputField({
  label,
  value,
  onChangeText,
  placeholder,
  keyboardType = "default",
  autoCapitalize = "none",
  secureTextEntry = false,
  rightElement,
  focused,
  onFocus,
  onBlur,
  error,
}: InputFieldProps) {
  return (
    <View style={inputStyles.wrapper}>
      <Text style={inputStyles.label}>{label}</Text>
      <View
        style={[
          inputStyles.box,
          focused && {
            borderColor: Colors.brand,
            backgroundColor: Colors.primary[50],
          },
        ]}
      >
        <TextInput
          style={inputStyles.input}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={Colors.text.placeholder}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          autoCorrect={false}
          secureTextEntry={secureTextEntry}
          onFocus={onFocus}
          onBlur={onBlur}
        />
        {rightElement}
      </View>
      {error ? <Text style={inputStyles.errorText}>{error}</Text> : null}
    </View>
  );
}

function EyeIcon({ visible }: { visible: boolean }) {
  return (
    <Text style={{ fontSize: 18, marginLeft: 4 }}>{visible ? "🙈" : "👁️"}</Text>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Main Screen
// ─────────────────────────────────────────────────────────────────────────────

export default function RegisterScreen() {
  const navigation = useNavigation<any>();

  // Form state
  const [showPass, setShowPass] = useState(false);
  const [focused, setFocused] = useState<"name" | "email" | "password" | null>(
    null,
  );

  const {
    control,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<RegisterSchemaType>({
    resolver: yupResolver(registerSchema),
    defaultValues: {
      email: "",
      password: "",
      fullName: "",
    },
  });

  // Entrance animations
  const heroAnim = useRef(new Animated.Value(0)).current;
  const formAnim = useRef(new Animated.Value(40)).current;
  const formOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.timing(heroAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.parallel([
        Animated.spring(formAnim, {
          toValue: 0,
          tension: 60,
          friction: 9,
          useNativeDriver: true,
        }),
        Animated.timing(formOpacity, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  }, []);

  const handleRegister = (data: RegisterSchemaType) => {
    // TODO: wire up signup logic (e.g. via React Query)
    const existingUser = User.has(data.email);
    if (existingUser) {
      setError("email", {
        type: "manual",
        message: "An account with this email already exists",
      });
      return;
    }
    User.set(data.email, data);
    navigation.reset({ index: 0, routes: [{ name: "Home" }] });
  };

  const goLogin = () => navigation.navigate("login");

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <StatusBar style="light" />
      <ScrollView
        style={{ flex: 1, backgroundColor: Colors.primary[900] }}
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
        bounces={false}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Hero ─────────────────────────────────── */}
        <Animated.View style={[styles.hero, { opacity: heroAnim }]}>
          {/* Decorative blobs */}
          <View style={styles.blob1} />
          <View style={styles.blob2} />
          <View style={styles.blob3} />

          {/* Logo mark */}
          <View style={styles.logoMark}>
            <Text style={styles.logoEmoji}>🍽️</Text>
          </View>

          <Text style={styles.heroTitle}>Create Account</Text>
          <Text style={styles.heroSub}>
            Join Feast today to explore deliciousness
          </Text>
        </Animated.View>

        {/* ── Form card ──────────────────────────── */}
        <Animated.View
          style={[
            styles.formCard,
            {
              opacity: formOpacity,
              transform: [{ translateY: formAnim }],
            },
          ]}
        >
          <Controller
            control={control}
            name="fullName"
            render={({ field: { onChange, onBlur, value } }) => (
              <InputField
                label="Full Name"
                value={value}
                onChangeText={onChange}
                placeholder="eg. Arshad"
                autoCapitalize="words"
                focused={focused === "name"}
                onFocus={() => setFocused("name")}
                onBlur={() => {
                  setFocused(null);
                  onBlur();
                }}
                error={errors.fullName?.message}
              />
            )}
          />

          <Controller
            control={control}
            name="email"
            render={({ field: { onChange, onBlur, value } }) => (
              <InputField
                label="Email address"
                value={value}
                onChangeText={onChange}
                placeholder="you@example.com"
                keyboardType="email-address"
                autoCapitalize="none"
                focused={focused === "email"}
                onFocus={() => setFocused("email")}
                onBlur={() => {
                  setFocused(null);
                  onBlur();
                }}
                error={errors.email?.message}
              />
            )}
          />

          {/* Password */}
          {/* Password */}
          <Controller
            control={control}
            name="password"
            render={({ field: { onChange, onBlur, value } }) => (
              <InputField
                label="Password"
                value={value}
                onChangeText={onChange}
                placeholder="Enter your password"
                secureTextEntry={!showPass}
                focused={focused === "password"}
                onFocus={() => setFocused("password")}
                onBlur={() => {
                  setFocused(null);
                  onBlur();
                }}
                error={errors.password?.message}
                rightElement={
                  <Pressable
                    onPress={() => setShowPass((p) => !p)}
                    hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                  >
                    <EyeIcon visible={showPass} />
                  </Pressable>
                }
              />
            )}
          />

          {/* Terms info */}
          <Text style={styles.termsText}>
            By creating an account, you agree to our{" "}
            <Text style={styles.termsLink}>Terms of Service</Text> and{" "}
            <Text style={styles.termsLink}>Privacy Policy</Text>.
          </Text>

          {/* Primary CTA */}
          <Pressable
            style={styles.registerBtn}
            onPress={handleSubmit(handleRegister)}
          >
            <Text style={styles.registerBtnText}>Sign up</Text>
          </Pressable>

          {/* Divider */}
          <View style={styles.dividerRow}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>or sign up with</Text>
            <View style={styles.dividerLine} />
          </View>

          {/* Social auth */}
          <View style={styles.socialRow}>
            <TouchableOpacity style={styles.socialBtn} activeOpacity={0.78}>
              <Text style={styles.socialIcon}>🇬</Text>
              <Text style={styles.socialLabel}>Google</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialBtn} activeOpacity={0.78}>
              <Text style={styles.socialIcon}>🍎</Text>
              <Text style={styles.socialLabel}>Apple</Text>
            </TouchableOpacity>
          </View>

          {/* Login link */}
          <View style={styles.loginRow}>
            <Text style={styles.loginHint}>Already have an account? </Text>
            <TouchableOpacity onPress={goLogin}>
              <Text style={styles.loginLink}>Sign in</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Styles
// ─────────────────────────────────────────────────────────────────────────────

const inputStyles = StyleSheet.create({
  wrapper: {
    marginBottom: Spacing[4],
  },
  label: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semiBold,
    color: Colors.text.secondary,
    marginBottom: Spacing[1.5],
    letterSpacing: 0.2,
  },
  box: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.surface.inputFill,
    borderRadius: Radius.input,
    borderWidth: 1.5,
    borderColor: Colors.surface.inputBorder,
    paddingHorizontal: Spacing.inputPaddingH,
    paddingVertical: Spacing.inputPaddingV,
  },
  input: {
    flex: 1,
    fontSize: FontSize.base,
    color: Colors.text.primary,
    padding: 0,
  },
  errorText: {
    marginTop: Spacing[1],
    fontSize: FontSize.xs,
    color: Colors.semantic.error,
  },
});

const styles = StyleSheet.create({
  // ── Hero ──────────────────────────────────
  hero: {
    height: HERO_H,
    backgroundColor: Colors.primary[900],
    alignItems: "center",
    justifyContent: "flex-end",
    paddingBottom: Spacing[6],
    overflow: "hidden",
  },
  blob1: {
    position: "absolute",
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: Colors.primary[700],
    top: -80,
    right: -60,
    opacity: 0.55,
  },
  blob2: {
    position: "absolute",
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: Colors.primary[800],
    top: -30,
    left: -40,
    opacity: 0.4,
  },
  blob3: {
    position: "absolute",
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.primary[500],
    bottom: 20,
    right: 30,
    opacity: 0.22,
  },
  logoMark: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "rgba(255,255,255,0.14)",
    borderWidth: 1.5,
    borderColor: "rgba(255,255,255,0.24)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing[2],
  },
  logoEmoji: {
    fontSize: 32,
  },
  heroTitle: {
    fontSize: FontSize["2xl"],
    fontWeight: FontWeight.bold,
    color: "#FDFAF6",
    letterSpacing: -0.5,
    marginBottom: Spacing[0.5],
  },
  heroSub: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.regular,
    color: "rgba(253,250,246,0.65)",
    letterSpacing: 0.1,
  },

  // ── Form card ─────────────────────────────
  formCard: {
    flex: 1,
    backgroundColor: Colors.surface.background,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: Spacing.pagePaddingH,
    paddingTop: Spacing[6],
    paddingBottom: Spacing[10],
    // Top shadow to lift card off hero
    shadowColor: Colors.neutral[900],
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 8,
  },

  // Terms link text
  termsText: {
    fontSize: FontSize.xs,
    color: Colors.text.secondary,
    lineHeight: FontSize.xs * 1.5,
    marginBottom: Spacing[5],
    textAlign: "center",
  },
  termsLink: {
    fontWeight: FontWeight.bold,
    color: Colors.brand,
  },

  // Register button
  registerBtn: {
    backgroundColor: Colors.brand,
    borderRadius: Radius.button,
    paddingVertical: Spacing[4],
    alignItems: "center",
    justifyContent: "center",
    elevation: 6,
    shadowColor: Colors.brand,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    marginBottom: Spacing[6],
  },
  registerBtnText: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.bold,
    color: Colors.text.onPrimary,
    letterSpacing: 0.2,
  },

  // Divider
  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: Spacing[5],
    gap: Spacing[3],
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: Colors.surface.divider,
  },
  dividerText: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.semiBold,
    color: Colors.text.tertiary,
    letterSpacing: 0.6,
    textTransform: "uppercase",
  },

  // Social buttons
  socialRow: {
    flexDirection: "row",
    gap: Spacing[3],
    marginBottom: Spacing[7],
  },
  socialBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing[2],
    borderWidth: 1.5,
    borderColor: Colors.surface.inputBorder,
    borderRadius: Radius.button,
    paddingVertical: Spacing[3.5],
    backgroundColor: Colors.surface.card,
  },
  socialIcon: {
    fontSize: 18,
  },
  socialLabel: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.semiBold,
    color: Colors.text.primary,
  },

  // Login link
  loginRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  loginHint: {
    fontSize: FontSize.base,
    color: Colors.text.secondary,
  },
  loginLink: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.bold,
    color: Colors.brand,
  },
});
