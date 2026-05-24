/**
 * Login Screen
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
  View,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Colors, FontSize, FontWeight, Radius, Spacing } from "../style";
import { Controller, useForm } from "react-hook-form";
import { LoginSchemaType, loginSchema } from "../schema/login.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { User } from "../mock-data/data";

const { width: SW, height: SH } = Dimensions.get("window");
const HERO_H = SH * 0.36;

// ─────────────────────────────────────────────────────────────────────────────
// Sub-components
// ─────────────────────────────────────────────────────────────────────────────

type InputFieldProps = {
  label: string;
  value: string;
  onChangeText: (t: string) => void;
  placeholder: string;
  keyboardType?: "default" | "email-address";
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
          error && {
            borderColor: Colors.semantic.error,
            backgroundColor: Colors.semantic.errorLight,
          },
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

export default function LoginScreen() {
  const navigation = useNavigation<any>();

  // Form state
  const [showPass, setShowPass] = useState(false);
  const [focused, setFocused] = useState<"email" | "password" | null>(null);
  const {
    control,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<LoginSchemaType>({
    resolver: yupResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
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

  const handleLogin = (data: LoginSchemaType) => {
    // TODO: wire up auth logic
    console.log("login data", data);
    const existUser = User.get(data.email);
    if (!existUser) {
      setError("email", { message: "No account found with this email" });
      return;
    }
    if (existUser.password !== data.password) {
      setError("password", { message: "Incorrect password" });
      return;
    }
    navigation.reset({ index: 0, routes: [{ name: "Home" }] });
  };

  const goRegister = () => navigation.navigate("register");

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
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

          <Text style={styles.heroTitle}>Welcome back</Text>
          <Text style={styles.heroSub}>Sign in to continue your feast</Text>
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
          {/* Email */}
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

          {/* Forgot password */}
          <Pressable style={styles.forgotBtn}>
            <Text style={styles.forgotText}>Forgot password?</Text>
          </Pressable>

          {/* Primary CTA */}
          <Pressable
            style={({ pressed }) => [
              {
                opacity: pressed ? 0.82 : 1, // Set your desired "activeOpacity" here
              },
              styles.loginBtn,
            ]}
            onPress={handleSubmit(handleLogin)}
          >
            <Text style={styles.loginBtnText}>Sign in</Text>
          </Pressable>

          {/* Divider */}
          <View style={styles.dividerRow}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>or continue with</Text>
            <View style={styles.dividerLine} />
          </View>

          {/* Social auth */}
          <View style={styles.socialRow}>
            <Pressable
              style={({ pressed }) => [
                {
                  opacity: pressed ? 0.78 : 1,
                },
                styles.socialBtn,
              ]}
            >
              <Text style={styles.socialIcon}>🇬</Text>
              <Text style={styles.socialLabel}>Google</Text>
            </Pressable>
            <Pressable
              style={({ pressed }) => [
                {
                  opacity: pressed ? 0.78 : 1,
                },
                styles.socialBtn,
              ]}
            >
              <Text style={styles.socialIcon}>🍎</Text>
              <Text style={styles.socialLabel}>Apple</Text>
            </Pressable>
          </View>

          {/* Register link */}
          <View style={styles.registerRow}>
            <Text style={styles.registerHint}>New to Feast? </Text>
            <Pressable onPress={goRegister}>
              <Text style={styles.registerLink}>Create account</Text>
            </Pressable>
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
    paddingBottom: Spacing[8],
    overflow: "hidden",
  },
  blob1: {
    position: "absolute",
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: Colors.primary[700],
    top: -100,
    right: -70,
    opacity: 0.55,
  },
  blob2: {
    position: "absolute",
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: Colors.primary[800],
    top: -40,
    left: -50,
    opacity: 0.4,
  },
  blob3: {
    position: "absolute",
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: Colors.primary[500],
    bottom: 30,
    right: 40,
    opacity: 0.22,
  },
  logoMark: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: "rgba(255,255,255,0.14)",
    borderWidth: 1.5,
    borderColor: "rgba(255,255,255,0.24)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing[3],
  },
  logoEmoji: {
    fontSize: 38,
  },
  heroTitle: {
    fontSize: FontSize["2xl"],
    fontWeight: FontWeight.bold,
    color: "#FDFAF6",
    letterSpacing: -0.5,
    marginBottom: Spacing[1],
  },
  heroSub: {
    fontSize: FontSize.base,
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
    paddingTop: Spacing[7],
    paddingBottom: Spacing[10],
    // Top shadow to lift card off hero
    shadowColor: Colors.neutral[900],
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 8,
  },

  // Forgot
  forgotBtn: {
    alignSelf: "flex-end",
    marginTop: -Spacing[2],
    marginBottom: Spacing[5],
  },
  forgotText: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semiBold,
    color: Colors.brand,
  },

  // Login button
  loginBtn: {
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
  loginBtnText: {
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

  // Register link
  registerRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  registerHint: {
    fontSize: FontSize.base,
    color: Colors.text.secondary,
  },
  registerLink: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.bold,
    color: Colors.brand,
  },
});
