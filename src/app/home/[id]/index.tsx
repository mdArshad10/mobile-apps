import MonacoEditor, { MonacoEditorRef } from "@/components/monaco-editor";
import {
  createCodeSnippetSchema,
  createCodeSnippetSchemaType,
} from "@/schemas/codeSnippet";
import {
  defaultTheme,
  fonts,
  fontSizes,
  fontWeights,
  getLanguageStyle,
  radius,
  spacing,
} from "@/style";
import { yupResolver } from "@hookform/resolvers/yup";
import { useFocusEffect, useLocalSearchParams, useRouter } from "expo-router";
import React, { useCallback, useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { CreateCodeSnippetFormValues } from "../create";
import { getCodeSnippetId, updateCodeSnippet } from "@/config/db";
import { SymbolView } from "expo-symbols";
import { QUICK_LANGS } from "@/config/constant";

const EditCodeSnippet = () => {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { palette, typography, layout } = defaultTheme;
  const editorRef = useRef<MonacoEditorRef>(null);
  const [parentScrollEnabled, setParentScrollEnabled] = useState<boolean>(true);

  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const {
    control,
    handleSubmit,
    setValue,
    getValues,
    clearErrors,
    watch,
    formState: { errors },
  } = useForm<
    CreateCodeSnippetFormValues,
    unknown,
    createCodeSnippetSchemaType
  >({
    resolver: yupResolver(createCodeSnippetSchema),
    defaultValues: {
      title: "",
      description: null,
      code: "",
      language: "",
      tag: "",
    },
  });
  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      const code: any = getCodeSnippetId(Number(id));
      if (isActive) {
        setValue("title", code.title);
        setValue("description", code.description);
        setValue("code", code.code);
        setValue("language", code.language);
        setValue("tag", code.tags);
      }

      return () => {
        isActive = false;
      };
    }, [id]),
  );

  const tagValue = watch("tag") || "";
  const language = watch("language");

  const parsedTags = React.useMemo(() => {
    return tagValue
      .split(",")
      .map((t) => t.trim().toLowerCase())
      .filter((t) => t.length > 0);
  }, [tagValue]);

  // Handle Quick Language select
  const handleQuickLang = (lang: string) => {
    const normLang = lang.toLowerCase();
    setValue("language", normLang, {
      shouldDirty: true,
      shouldTouch: true,
      shouldValidate: true,
    });
    editorRef.current?.setLanguage(normLang);
    clearErrors("language");
  };

  // Mock Validate and Save (UI side only, as requested)
  const handleSave = (data: createCodeSnippetSchemaType) => {
    // Success State animation
    setIsSaving(true);
    updateCodeSnippet(data, Number(id));

    setTimeout(() => {
      setIsSaving(false);
      setSaveSuccess(true);
      setTimeout(() => {
        setSaveSuccess(false);
        router.back();
      }, 1500);
    }, 800);
  };

  const selectedLangStyle = getLanguageStyle(getValues("language"));

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: palette.background }]}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.keyboardView}
      >
        {/* 1. Header Toolbar (macOS terminal window bar style) */}
        <View
          style={[
            styles.header,
            { paddingTop: Math.max(insets.top, spacing.xs) },
          ]}
        >
          <View style={layout.rowStart}>
            <Pressable
              onPress={() => router.back()}
              style={({ pressed }) => [
                styles.backButton,
                pressed && { opacity: 0.7, transform: [{ translateX: -2 }] },
              ]}
            >
              <SymbolView
                name={{ ios: "chevron.left", android: "arrow_back" }}
                size={20}
                tintColor={palette.textSecondary}
              />
            </Pressable>

            <View style={styles.headerTitleContainer}>
              <View
                style={[layout.rowStart, layout.gapXXS, styles.windowControls]}
              >
                <View
                  style={[styles.windowDot, { backgroundColor: palette.error }]}
                />
                <View
                  style={[
                    styles.windowDot,
                    { backgroundColor: palette.warning },
                  ]}
                />
                <View
                  style={[
                    styles.windowDot,
                    { backgroundColor: palette.success },
                  ]}
                />
              </View>
              <Text
                style={[styles.headerTitle, { color: palette.textSecondary }]}
              >
                create_snippet.ts{" "}
                <Text style={{ color: palette.textMuted }}>- Draft</Text>
              </Text>
            </View>
          </View>

          {/* Pulsing indicator of connection state */}
          <View style={[layout.rowStart, layout.gapXXS, styles.indicatorBadge]}>
            <View
              style={[styles.pulsingDot, { backgroundColor: palette.success }]}
            />
            <Text
              style={[styles.indicatorText, { color: palette.textSecondary }]}
            >
              READY
            </Text>
          </View>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          scrollEnabled={parentScrollEnabled}
        >
          {/* Page Headline */}
          <View style={styles.titleSection}>
            <Text style={[typography.h2, styles.pageHeading]}>
              Create New Snippet
            </Text>
            <Text style={[typography.caption, { color: palette.textMuted }]}>
              Organize your frequently-used utility code blocks locally.
            </Text>
          </View>

          {/* Form container */}
          <View style={styles.formContainer}>
            {/* Input: Snippet Title */}
            <Controller
              name="title"
              control={control}
              render={({ field: { onBlur, onChange, value } }) => (
                <View style={layout.inputWrapper}>
                  <Text style={layout.inputLabel}>Snippet Title</Text>
                  <TextInput
                    style={[
                      layout.inputField,
                      focusedField === "title" && {
                        borderColor: palette.primary,
                      },
                      errors.title && { borderColor: palette.error },
                    ]}
                    placeholder="e.g. useDebounce.tsx"
                    placeholderTextColor={palette.textMuted}
                    value={value}
                    onChangeText={onChange}
                    onFocus={() => setFocusedField("title")}
                    onBlur={() => {
                      setFocusedField(null);
                      onBlur();
                    }}
                    autoCapitalize="none"
                    autoCorrect={false}
                  />
                  {errors.title ? (
                    <Text style={[styles.errorText, { color: palette.error }]}>
                      ⚠️ {errors.title.message}
                    </Text>
                  ) : null}
                </View>
              )}
            />

            {/* Input: Description (Helper UI context) */}
            <Controller
              name="description"
              control={control}
              render={({ field: { onBlur, onChange, value } }) => (
                <View style={layout.inputWrapper}>
                  <Text style={layout.inputLabel}>Description (Optional)</Text>
                  <TextInput
                    style={[
                      layout.inputField,
                      focusedField === "description" && {
                        borderColor: palette.primary,
                      },
                    ]}
                    placeholder="What does this snippet do?"
                    placeholderTextColor={palette.textMuted}
                    value={value ?? ""}
                    onChangeText={onChange}
                    onFocus={() => setFocusedField("description")}
                    onBlur={onBlur}
                    multiline
                    numberOfLines={2}
                  />
                </View>
              )}
            />

            {/* Input: Language / Type Selection */}
            <Controller
              name="language"
              control={control}
              render={({ field: { onBlur, onChange, value } }) => (
                <View style={layout.inputWrapper}>
                  <View
                    style={[layout.rowBetween, { marginBottom: spacing.xxs }]}
                  >
                    <Text style={layout.inputLabel}>Language / Syntax</Text>
                    {language.length > 0 && (
                      <View
                        style={[
                          layout.badge,
                          {
                            borderColor: selectedLangStyle.border,
                            backgroundColor: selectedLangStyle.bgColor,
                          },
                        ]}
                      >
                        <Text
                          style={[
                            layout.badgeText,
                            { color: selectedLangStyle.color },
                          ]}
                        >
                          {selectedLangStyle.name}
                        </Text>
                      </View>
                    )}
                  </View>

                  {/* Horizontal quick selector list */}
                  <FlatList
                    data={QUICK_LANGS}
                    keyExtractor={({ item }: any) => item}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.quickLangScroll}
                    renderItem={({ item: lang }: any) => {
                      const isSelected =
                        language.toLowerCase() === lang.toLowerCase();
                      const langStyle = getLanguageStyle(lang);
                      return (
                        <Pressable
                          key={lang}
                          onPress={() => handleQuickLang(lang)}
                          style={({ pressed }) => [
                            styles.quickLangChip,
                            {
                              backgroundColor: isSelected
                                ? langStyle.bgColor
                                : palette.surface,
                              borderColor: isSelected
                                ? langStyle.color
                                : palette.border,
                            },
                            pressed && { opacity: 0.8 },
                          ]}
                        >
                          <Text
                            style={[
                              styles.quickLangChipText,
                              {
                                color: isSelected
                                  ? langStyle.color
                                  : palette.textSecondary,
                              },
                            ]}
                          >
                            {lang}
                          </Text>
                        </Pressable>
                      );
                    }}
                  />

                  {/* Manual input override */}
                  <TextInput
                    style={[
                      layout.inputField,
                      focusedField === "language" && {
                        borderColor: palette.primary,
                      },
                      errors.language && { borderColor: palette.error },
                    ]}
                    placeholder="Or type custom language (e.g. cpp, yaml)..."
                    placeholderTextColor={palette.textMuted}
                    value={value}
                    onChangeText={(text) => {
                      const normText = text.toLocaleLowerCase();
                      setValue("language", normText);
                      editorRef.current?.setLanguage(normText);
                      onChange(normText);
                    }}
                    onFocus={() => setFocusedField("language")}
                    onBlur={onBlur}
                    autoCapitalize="none"
                    autoCorrect={false}
                  />
                  {errors.language ? (
                    <Text style={[styles.errorText, { color: palette.error }]}>
                      ⚠️ {errors.language.message}
                    </Text>
                  ) : null}
                </View>
              )}
            />

            {/* Monaco Editor Section */}
            <Controller
              name="code"
              control={control}
              render={({ field: { onChange, value } }) => (
                <View style={layout.inputWrapper}>
                  <Text style={layout.inputLabel}>Code Content</Text>

                  <View
                    style={[
                      layout.editorContainer,
                      styles.editorFrame,
                      focusedField === "editor" && {
                        borderColor: palette.primary,
                      },
                      errors.code && { borderColor: palette.error },
                    ]}
                  >
                    {/* Editor Header Bar decoration */}
                    <View style={layout.editorHeader}>
                      <View style={layout.rowStart}>
                        <SymbolView
                          name={{
                            ios: "doc.text.fill",
                            android: "description",
                          }}
                          size={14}
                          tintColor={palette.textSecondary}
                        />
                        <Text
                          style={[
                            styles.editorTitleText,
                            { color: palette.textSecondary },
                          ]}
                        >
                          editor.ts (monaco)
                        </Text>
                      </View>
                      <Text
                        style={[
                          styles.editorStats,
                          { color: palette.textMuted },
                        ]}
                      >
                        {watch("code").length} chars
                      </Text>
                    </View>

                    {/* The Editor View */}
                    <View
                      style={styles.editorViewContainer}
                      pointerEvents="auto"
                      onTouchStart={() => setParentScrollEnabled(false)}
                      onTouchEnd={() => setParentScrollEnabled(true)}
                    >
                      <MonacoEditor
                        ref={editorRef}
                        initialValue={value}
                        language={language}
                        theme="vs-dark"
                        onChange={(newValue) => {
                          setValue("code", newValue);
                          onChange(newValue);
                        }}
                        style={styles.editorWebView}
                      />
                    </View>
                  </View>

                  {errors.code ? (
                    <Text style={[styles.errorText, { color: palette.error }]}>
                      ⚠️ {errors.code.message}
                    </Text>
                  ) : null}
                </View>
              )}
            />

            {/* Input: Tag List */}
            <Controller
              name="tag"
              control={control}
              render={({ field: { onBlur, onChange, value } }) => (
                <View style={layout.inputWrapper}>
                  <Text style={layout.inputLabel}>Tags (comma separated)</Text>
                  <TextInput
                    style={[
                      layout.inputField,
                      focusedField === "tag" && {
                        borderColor: palette.primary,
                      },
                      errors.tag && { borderColor: palette.error },
                    ]}
                    placeholder="e.g. react, hooks, performance"
                    placeholderTextColor={palette.textMuted}
                    value={value}
                    onChangeText={(text) => {
                      setValue("tag", text);
                      onChange(text);
                    }}
                    onFocus={() => setFocusedField("tag")}
                    onBlur={onBlur}
                    autoCapitalize="none"
                    autoCorrect={false}
                  />

                  {/* Live rendering parsed tags */}
                  {parsedTags.length > 0 && (
                    <View
                      style={[
                        layout.rowStart,
                        layout.gapXXS,
                        styles.tagsWrapper,
                      ]}
                    >
                      {parsedTags.map((t, idx) => (
                        <View
                          key={idx}
                          style={[
                            styles.tagBadge,
                            {
                              backgroundColor: palette.surfaceElevated,
                              borderColor: palette.border,
                            },
                          ]}
                        >
                          <Text
                            style={[styles.tagText, { color: palette.accent }]}
                          >
                            #{t}
                          </Text>
                        </View>
                      ))}
                    </View>
                  )}

                  {errors.tag ? (
                    <Text style={[styles.errorText, { color: palette.error }]}>
                      ⚠️ {errors.tag.message}
                    </Text>
                  ) : null}
                </View>
              )}
            />

            {/* Action Buttons Row */}
            <View style={[layout.rowStart, layout.gapSM, styles.actionsRow]}>
              <Pressable
                onPress={handleSubmit(handleSave)}
                disabled={isSaving || saveSuccess}
                style={({ pressed }) => [
                  layout.btnPrimary,
                  styles.saveBtn,
                  pressed && {
                    backgroundColor: palette.primaryHover,
                    transform: [{ scale: 0.98 }],
                  },
                  (isSaving || saveSuccess) && { opacity: 0.7 },
                ]}
              >
                {isSaving ? (
                  <Text style={[layout.btnTextPrimary, styles.saveBtnText]}>
                    Updating...
                  </Text>
                ) : saveSuccess ? (
                  <Text style={[layout.btnTextPrimary, styles.saveBtnText]}>
                    ✓ Updated!
                  </Text>
                ) : (
                  <>
                    <Text style={[layout.btnTextPrimary, styles.saveBtnText]}>
                      Update Snippet
                    </Text>
                    <SymbolView
                      name={{
                        ios: "square.and.arrow.down.fill",
                        android: "save",
                      }}
                      size={14}
                      tintColor="#FFFFFF"
                      style={{ marginLeft: spacing.xs }}
                    />
                  </>
                )}
              </Pressable>

              <Pressable
                onPress={() => router.back()}
                style={({ pressed }) => [
                  layout.btnSecondary,
                  styles.discardBtn,
                  pressed && { backgroundColor: palette.surfaceMuted },
                ]}
              >
                <Text style={[layout.btnText, { color: palette.textMuted }]}>
                  Discard
                </Text>
              </Pressable>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default EditCodeSnippet;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContainer: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.xs,
    paddingBottom: spacing.xxl,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xs,
    borderBottomWidth: 1,
    borderBottomColor: "#1E1B2D",
  },
  backButton: {
    padding: spacing.xs,
    marginRight: spacing.xs,
    borderRadius: radius.full,
  },
  headerTitleContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  windowControls: {
    marginRight: spacing.sm,
  },
  windowDot: {
    width: 9,
    height: 9,
    borderRadius: 4.5,
  },
  headerTitle: {
    fontFamily: fonts.mono,
    fontSize: fontSizes.xs,
    letterSpacing: 0.5,
  },
  indicatorBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: "#1E1B2D",
    backgroundColor: "#110F1A",
  },
  pulsingDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  indicatorText: {
    fontFamily: fonts.mono,
    fontSize: fontSizes.xxs,
    fontWeight: fontWeights.semibold,
  },
  titleSection: {
    marginTop: spacing.md,
    marginBottom: spacing.lg,
  },
  pageHeading: {
    fontFamily: fonts.sans,
    fontSize: fontSizes.xl,
    fontWeight: fontWeights.bold,
    marginBottom: spacing.xxs,
  },
  formContainer: {
    gap: spacing.sm,
  },
  quickLangScroll: {
    gap: spacing.xs,
    paddingBottom: spacing.xs,
    marginBottom: spacing.xxs,
  },
  quickLangChip: {
    borderWidth: 1,
    borderRadius: radius.full,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xxs,
  },
  quickLangChipText: {
    fontSize: fontSizes.xxs,
    fontFamily: fonts.sans,
    fontWeight: fontWeights.medium,
  },
  editorFrame: {
    borderWidth: 1,
    overflow: "hidden",
  },
  editorTitleText: {
    fontFamily: fonts.mono,
    fontSize: fontSizes.xs,
    marginLeft: spacing.xs,
  },
  editorStats: {
    fontFamily: fonts.mono,
    fontSize: fontSizes.xxs,
  },
  editorViewContainer: {
    height: 320,
    backgroundColor: "#1E1E1E",
  },
  editorWebView: {
    flex: 1,
  },
  tagsWrapper: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: spacing.xs,
  },
  tagBadge: {
    borderWidth: 1,
    borderRadius: radius.xs,
    paddingHorizontal: spacing.xs,
    paddingVertical: 2,
  },
  tagText: {
    fontFamily: fonts.mono,
    fontSize: fontSizes.xxs,
  },
  errorText: {
    fontFamily: fonts.sans,
    fontSize: fontSizes.xs,
    marginTop: spacing.xxs,
  },
  actionsRow: {
    flexDirection: "row",
    marginTop: spacing.md,
    justifyContent: "flex-start",
  },
  saveBtn: {
    flex: 2,
    height: 48,
    borderRadius: radius.md,
  },
  saveBtnText: {
    fontSize: fontSizes.base,
    fontWeight: fontWeights.bold,
  },
  discardBtn: {
    flex: 1,
    height: 48,
    borderRadius: radius.md,
  },
});
