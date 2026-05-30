import {
  createDB,
  deleteData,
  deleteTable,
  getAllCodeSnippet,
  getTableColumnName,
  isTableExist,
} from "@/config/db";
import { useRouter, useFocusEffect } from "expo-router";
import { SymbolView } from "expo-symbols";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import {
  defaultTheme,
  fonts,
  fontSizes,
  fontWeights,
  getLanguageStyle,
  radius,
  spacing,
} from "../../../style";
import MonacoEditor from "@/components/monaco-editor";
import { CATEGORIES } from "@/config/constant";

// Snippet Interface
interface Snippet {
  id: string;
  title: string;
  description: string;
  code: string;
  language: string;
  tags: string[];
  updatedAt: string;
}

export default function Home() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { palette, syntax, typography, layout } = defaultTheme;

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLanguage, setSelectedLanguage] = useState("All");
  const [allCodeSnippet, setAllCodeSnippet] = useState([]);
  const [isLoading, setIsLoading] = useState<boolean | null>(null);

  // Get unique languages for categories
  // const categories = useMemo(() => {
  //   const langs = allCodeSnippet.map((s: any) => s.language);
  //   console.log("====================================");
  //   console.log("get the langs of categories");
  //   console.log(langs);

  //   console.log("====================================");
  //   return ["All", ...Array.from(new Set(langs))];
  // }, []);

  // Filter snippets based on search queries and active language tabs
  const filteredSnippets = useMemo(() => {
    return allCodeSnippet.filter((snippet: any) => {
      const matchesSearch =
        snippet.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        snippet.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        snippet.tags.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesLang =
        selectedLanguage === "All" || snippet.language === selectedLanguage;

      return matchesSearch && matchesLang;
    });
  }, [searchQuery, selectedLanguage, allCodeSnippet.length]);

  useFocusEffect(
    useCallback(() => {
      let isActive = true;
      const init = async () => {
        try {
          setIsLoading(true);
          createDB();

          const codes: any = await getAllCodeSnippet();
          if (isActive) {
            setAllCodeSnippet(codes);
          }
        } catch (error: any) {
          console.log("====================================");
          console.log("get error in database fetching");
          console.error(error);
          console.log("====================================");
        } finally {
          setIsLoading(false);
        }
      };
      init();
      return () => {
        isActive = false;
      };
    }, []),
  );

  if (isLoading === true) {
    return (
      <SafeAreaView style={[styles.container]}>
        <ActivityIndicator size="large" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: palette.background }]}
    >
      <StatusBar
        barStyle="light-content"
        backgroundColor={palette.background}
      />

      {/* Search Header */}
      <View
        style={[
          styles.header,
          { paddingTop: Math.max(insets.top, spacing.sm) },
        ]}
      >
        <View style={layout.rowBetween}>
          <Text style={[typography.h2, { color: palette.text }]}>
            Vault Snippets
          </Text>
          <View
            style={[
              layout.badge,
              {
                borderColor: palette.primary,
                backgroundColor: palette.primaryMuted,
              },
            ]}
          >
            <Text style={[layout.badgeText, { color: palette.accent }]}>
              {filteredSnippets.length} Saved
            </Text>
          </View>
        </View>

        {/* Terminal Style Search Input */}
        <View
          style={[
            styles.searchContainer,
            { backgroundColor: palette.surface, borderColor: palette.border },
          ]}
        >
          <SymbolView
            name={{ ios: "magnifyingglass", android: "search" }}
            size={18}
            tintColor={palette.textMuted}
          />
          <TextInput
            placeholder="Search title, tag or description..."
            placeholderTextColor={palette.textMuted}
            style={[
              styles.searchInput,
              { color: palette.text, fontFamily: fonts.sans },
            ]}
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoCapitalize="none"
            autoCorrect={false}
          />
          {searchQuery.length > 0 && (
            <Pressable onPress={() => setSearchQuery("")}>
              <SymbolView
                name={{ ios: "xmark.circle.fill", android: "cancel" }}
                size={16}
                tintColor={palette.textMuted}
              />
            </Pressable>
          )}
        </View>
      </View>

      {/* Category Tabs Scroll */}
      <View>
        <FlatList
          data={CATEGORIES}
          renderItem={({ item: category }: { item: string }) => {
            const isActive = selectedLanguage === category;
            return (
              <Pressable
                key={category}
                onPress={() => setSelectedLanguage(category)}
                style={[
                  styles.categoryTab,
                  {
                    backgroundColor: isActive
                      ? palette.primaryMuted
                      : palette.surface,
                    borderColor: isActive ? palette.primary : palette.border,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.categoryTabText,
                    {
                      color: isActive ? palette.accent : palette.textSecondary,
                      fontWeight: isActive
                        ? fontWeights.semibold
                        : fontWeights.regular,
                    },
                  ]}
                >
                  {category}
                </Text>
              </Pressable>
            );
          }}
          horizontal
          keyExtractor={({ item }: any) => item}
          contentContainerStyle={styles.categoryScroll}
          showsHorizontalScrollIndicator={false}
        />
      </View>

      {/* Main Snippets List */}

      <ScrollView
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      >
        {filteredSnippets.length === 0 ? (
          <View style={styles.emptyContainer}>
            <SymbolView
              name={{
                ios: "doc.text.magnifyingglass",
                android: "find_in_page",
              }}
              size={48}
              tintColor={palette.textMuted}
            />
            <Text
              style={[
                typography.bodySecondary,
                styles.emptyText,
                { color: palette.textSecondary },
              ]}
            >
              No snippets matched your query.
            </Text>
            <Pressable
              onPress={() => {
                setSearchQuery("");
                setSelectedLanguage("All");
              }}
              style={[
                layout.btnSecondary,
                { borderColor: palette.primary, marginTop: spacing.md },
              ]}
            >
              <Text style={[layout.btnText, { color: palette.accent }]}>
                Clear Filters
              </Text>
            </Pressable>
          </View>
        ) : (
          <FlatList
            data={filteredSnippets}
            keyExtractor={({ item, index }: any) => index}
            renderItem={({ item: snippet }) => {
              const langStyle = getLanguageStyle(snippet.language);
              return (
                <View
                  style={[
                    layout.cardElevated,
                    styles.snippetCard,
                    { borderColor: palette.border },
                  ]}
                >
                  {/* Card Top Information */}
                  <View style={[layout.rowBetween, styles.cardTopRow]}>
                    <Text
                      style={[
                        typography.h3,
                        {
                          color: palette.text,
                          fontWeight: fontWeights.semibold,
                        },
                      ]}
                    >
                      {snippet.title}
                    </Text>

                    {/* Language Badge */}
                    <View
                      style={[
                        layout.badge,
                        {
                          borderColor: langStyle.border,
                          backgroundColor: langStyle.bgColor,
                        },
                      ]}
                    >
                      <Text
                        style={[layout.badgeText, { color: langStyle.color }]}
                      >
                        {langStyle.name}
                      </Text>
                    </View>
                  </View>

                  {/* Description */}
                  <Text
                    style={[
                      typography.caption,
                      styles.snippetDesc,
                      { color: palette.textSecondary },
                    ]}
                  >
                    {snippet.description}
                  </Text>

                  {/* Editor Container with highlighted code lines */}
                  <View style={[layout.editorContainer, styles.codeBlock]}>
                    {/* Window bar decoration */}
                    <View style={layout.editorHeader}>
                      <View style={[layout.rowStart, layout.gapXXS]}>
                        <View
                          style={[
                            styles.windowDot,
                            { backgroundColor: palette.error },
                          ]}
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
                        style={[
                          styles.editorSubtext,
                          { color: palette.textMuted },
                        ]}
                      >
                        {snippet.updatedAt}
                      </Text>
                    </View>

                    {/* Code Body */}
                    <View style={layout.editorBody}>
                      <MonacoEditor
                        initialValue={snippet.code}
                        language={snippet.language}
                        theme="vs-code"
                        style={layout.editorLineContent}
                      />
                    </View>
                  </View>

                  {/* Tags and Actions Row */}
                  <View style={[layout.rowBetween, styles.cardFooterRow]}>
                    {/* Tags list */}
                    <View
                      style={[
                        layout.rowStart,
                        layout.gapXXS,
                        styles.tagsContainer,
                      ]}
                    >
                      {snippet.tags.split(",").map((t: any) => (
                        <View
                          key={t}
                          style={[
                            styles.tagBadge,
                            {
                              backgroundColor: palette.surfaceElevated,
                              borderColor: palette.border,
                            },
                          ]}
                        >
                          <Text
                            style={[
                              styles.tagText,
                              { color: palette.textMuted },
                            ]}
                          >
                            #{t}
                          </Text>
                        </View>
                      ))}
                    </View>

                    {/* View Details Navigation Button */}
                    <Pressable
                      onPress={() =>
                        router.push({
                          pathname: "/home/[id]",
                          params: { id: snippet.id },
                        })
                      }
                      style={({ pressed }) => [
                        layout.btnPrimary,
                        styles.actionBtn,
                        pressed && {
                          opacity: 0.9,
                          transform: [{ scale: 0.98 }],
                        },
                      ]}
                    >
                      <Text
                        style={[layout.btnTextPrimary, styles.actionBtnText]}
                      >
                        View Details
                      </Text>
                      <SymbolView
                        name={{
                          ios: "chevron.right",
                          android: "chevron_right",
                        }}
                        size={12}
                        tintColor="#FFFFFF"
                      />
                    </Pressable>
                  </View>
                </View>
              );
            }}
          />
        )}
      </ScrollView>

      <Pressable
        style={({ pressed }) => [
          styles.addButton,
          { backgroundColor: palette.primary },
          pressed && {
            backgroundColor: palette.primaryHover,
            transform: [{ scale: 0.95 }],
          },
        ]}
        onPress={() => router.navigate("./create")}
      >
        <SymbolView
          name={{ ios: "plus", android: "add", web: "add" }}
          tintColor="#FFFFFF"
          size={24}
        />
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.sm,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: radius.md,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    marginTop: spacing.md,
  },
  searchInput: {
    flex: 1,
    fontSize: fontSizes.base,
    marginLeft: spacing.xs,
    padding: 0, // clears default padding on Android
  },
  categoryScroll: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    gap: spacing.xs,
  },
  categoryTab: {
    borderWidth: 1,
    borderRadius: radius.full,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xxs,
  },
  categoryTabText: {
    fontSize: fontSizes.xs,
    fontFamily: fonts.sans,
  },
  listContainer: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xxl,
    gap: spacing.sm,
  },
  snippetCard: {
    padding: spacing.md,
  },
  cardTopRow: {
    marginBottom: spacing.xxs,
  },
  snippetDesc: {
    marginBottom: spacing.md,
    lineHeight: 16,
  },
  codeBlock: {
    marginBottom: spacing.md,
  },
  windowDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  editorSubtext: {
    fontSize: fontSizes.xxs,
    fontFamily: fonts.mono,
  },
  cardFooterRow: {
    marginTop: spacing.xxs,
  },
  tagsContainer: {
    flexWrap: "wrap",
    flex: 1,
    marginRight: spacing.sm,
  },
  tagBadge: {
    paddingHorizontal: spacing.xs,
    paddingVertical: 2,
    borderRadius: radius.xs,
    borderWidth: 1,
  },
  tagText: {
    fontSize: fontSizes.xxs,
    fontFamily: fonts.mono,
  },
  actionBtn: {
    paddingVertical: spacing.xxs,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.sm,
    flexDirection: "row",
    gap: 4,
  },
  actionBtnText: {
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.semibold,
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: spacing.xxl,
  },
  emptyText: {
    marginTop: spacing.sm,
    fontSize: fontSizes.base,
    textAlign: "center",
  },
  addButton: {
    position: "absolute",
    bottom: spacing.lg,
    right: spacing.md,
    width: 56,
    height: 56,
    borderRadius: radius.full,
    alignItems: "center",
    justifyContent: "center",
    ...Platform.select({
      ios: {
        shadowColor: defaultTheme.palette.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 6,
      },
      android: {
        elevation: 6,
      },
      default: {
        shadowColor: defaultTheme.palette.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 6,
      },
    }),
  },
});
