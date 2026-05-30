import {
  defaultTheme,
  fonts,
  fontSizes,
  fontWeights,
  getLanguageStyle,
  radius,
  spacing,
} from "@/style";
import { SymbolView } from "expo-symbols";
import React, { useMemo, useState } from "react";
import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useLocalFileSystem } from "@/hook/useFile";

export default function FileSystemScreen() {
  const {
    files,
    addFile,
    handleDeleteFile,
    handleRetrievesText,
    handleUpdateFile,
  } = useLocalFileSystem();

  const { palette, typography, layout } = defaultTheme;

  // Search query state
  const [searchQuery, setSearchQuery] = useState("");

  // File Inspector States
  const [selectedFile, setSelectedFile] = useState<any>(null);
  const [inspectorMode, setInspectorMode] = useState<"read" | "edit">("read");
  const [inspectorContent, setInspectorContent] = useState("");

  // New File Form States
  const [isCreatingFile, setIsCreatingFile] = useState(false);
  const [newFileName, setNewFileName] = useState("");
  const [newFileContent, setNewFileContent] = useState("");
  const [creationError, setCreationError] = useState<string | null>(null);

  // Filtered files
  const filteredFiles = useMemo(() => {
    return files.filter((f) =>
      f.name.toLowerCase().includes(searchQuery.toLowerCase()),
    );
  }, [files, searchQuery]);

  // Create File Action
  const handleCreateFile = () => {
    if (!newFileName.trim()) {
      setCreationError("File name cannot be empty");
      return;
    }
    if (
      files.some(
        (f) => f.name.toLowerCase() === newFileName.trim().toLowerCase(),
      )
    ) {
      setCreationError("A file with this name already exists");
      return;
    }

    // const newFile: LocalFile = {
    //   id: `f_${Date.now()}`,
    //   name: newFileName.trim(),
    //   content: newFileContent,
    //   size: `${Math.round(newFileContent.length / 10) / 100} KB`,
    //   lang: newFileLang,
    //   lastModified: "Just now",
    // };
    addFile(newFileName.trim(), newFileContent);

    // setFiles([newFile, ...files]);
    setIsCreatingFile(false);
    setNewFileName("");
    setNewFileContent("");
    setCreationError(null);
    // triggerToast(`File "${newFileName}" created successfully`);
  };

  // Edit File Save Action
  const handleSaveChanges = () => {
    if (!selectedFile) return;
    handleUpdateFile(selectedFile.uri, inspectorContent);
    setInspectorMode("read");
    console.log("update the file");
  };

  // Move / Rename Action
  const handleRenameFile = (file: any) => {
    // e.stopPropagation();
    // In React Native, window.prompt is supported in browsers but not always devices.
    // Fall back to a standard prompt alert.
    // if (!newName || newName.trim() === "" || newName === file.name) return;
    // if (
    //   files.some(
    //     (f) =>
    //       f.name.toLowerCase() === newName.trim().toLowerCase() &&
    //       f.id !== file.id,
    //   )
    // ) {
    //   triggerToast(`Error: File named "${newName}" already exists`);
    //   return;
    // }
    // setFiles(
    //   files.map((f) =>
    //     f.id === file.id
    //       ? {
    //           ...f,
    //           name: newName.trim(),
    //           lastModified: "Just now",
    //         }
    //       : f,
    //   ),
    // );
    // triggerToast(`Renamed to "${newName}"`);
  };

  const handleReadFile = (uri: string) => {
    const { content, fileInfo } = handleRetrievesText(uri);
    setSelectedFile(fileInfo);
    setInspectorContent(content);
    setInspectorMode("read");
  };

  return (
    <View style={[styles.container, { backgroundColor: palette.background }]}>
      {/* 1. INITIAL LIST VIEW */}
      {!selectedFile && !isCreatingFile && (
        <View style={styles.mainView}>
          {/* Search and Action Bar */}
          <View style={styles.searchActionRow}>
            <View
              style={[
                styles.searchBar,
                {
                  backgroundColor: palette.surface,
                  borderColor: palette.border,
                },
              ]}
            >
              <SymbolView
                name={{ ios: "magnifyingglass", android: "search" }}
                size={16}
                tintColor={palette.textMuted}
              />
              <TextInput
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholder="Search sandbox files..."
                placeholderTextColor={palette.textMuted}
                style={[styles.searchInput, { color: palette.text }]}
              />
              {searchQuery.length > 0 && (
                <Pressable onPress={() => setSearchQuery("")}>
                  <SymbolView
                    name={{ ios: "xmark.circle.fill", android: "cancel" }}
                    size={14}
                    tintColor={palette.textMuted}
                  />
                </Pressable>
              )}
            </View>

            <Pressable
              onPress={() => {
                setNewFileName("");
                setNewFileContent("");
                setCreationError(null);
                setIsCreatingFile(true);
              }}
              style={({ pressed }) => [
                layout.btnPrimary,
                styles.newFileBtn,
                pressed && { opacity: 0.9, transform: [{ scale: 0.98 }] },
              ]}
            >
              <SymbolView
                name={{ ios: "plus", android: "add" }}
                size={14}
                tintColor="#FFFFFF"
              />
              <Text style={[layout.btnTextPrimary, { fontSize: fontSizes.xs }]}>
                Write File
              </Text>
            </Pressable>
          </View>

          {/* File List */}
          <ScrollView
            contentContainerStyle={styles.scrollList}
            showsVerticalScrollIndicator={false}
          >
            {filteredFiles.length === 0 ? (
              <View style={styles.emptyView}>
                <SymbolView
                  name={{
                    ios: "folder.badge.minus",
                    android: "folder_off",
                  }}
                  size={40}
                  tintColor={palette.textMuted}
                />
                <Text
                  style={[
                    typography.bodySecondary,
                    { marginTop: spacing.xs, textAlign: "center" },
                  ]}
                >
                  No sandbox files found
                </Text>
                <Text
                  style={[
                    typography.caption,
                    { textAlign: "center", marginTop: 4 },
                  ]}
                >
                  Write a new file, download templates, or extract code from
                  captures.
                </Text>
              </View>
            ) : (
              <FlatList
                data={filteredFiles}
                renderItem={({ item: file }: any) => {
                  console.log(file);
                  const fileStyle = getLanguageStyle();
                  return (
                    <Pressable
                      key={file.creationTime}
                      onPress={() => handleReadFile(file.uri)}
                      style={({ pressed }) => [
                        layout.card,
                        styles.fileCard,
                        { borderColor: palette.border },
                        pressed && {
                          backgroundColor: palette.surfaceElevated,
                        },
                      ]}
                    >
                      {/* File icon + truncated meta — takes all available space */}
                      <View style={styles.fileInfoRow}>
                        <View
                          style={[
                            styles.fileIconWrapper,
                            {
                              backgroundColor: fileStyle.bgColor,
                              borderColor: fileStyle.border,
                              borderWidth: 1,
                            },
                          ]}
                        >
                          <SymbolView
                            name={{ ios: "curlybraces", android: "code" }}
                            size={16}
                            tintColor={fileStyle.color}
                          />
                        </View>

                        <View style={styles.fileMetaContainer}>
                          <Text
                            numberOfLines={1}
                            ellipsizeMode="middle"
                            style={[
                              typography.h3,
                              styles.fileNameText,
                              { fontSize: fontSizes.base },
                            ]}
                          >
                            {file.name}
                          </Text>
                          <View style={styles.fileMetaRow}>
                            <Text
                              numberOfLines={1}
                              style={[typography.caption, styles.fileMetaText]}
                            >
                              {file.size}
                            </Text>
                            <Text
                              style={[
                                typography.caption,
                                { color: palette.textMuted },
                              ]}
                            >
                              •
                            </Text>
                            <Text
                              numberOfLines={1}
                              style={[typography.caption, styles.fileMetaText]}
                            >
                              {file.lastModified}
                            </Text>
                          </View>
                        </View>
                      </View>

                      {/* Quick File Action Buttons — never shrink */}
                      <View style={styles.fileActionsRow}>
                        <Pressable
                          onPress={(e) => handleRenameFile(file)}
                          style={styles.actionIconButton}
                        >
                          <SymbolView
                            name={{ ios: "pencil", android: "edit" }}
                            size={14}
                            tintColor={palette.textSecondary}
                          />
                        </Pressable>

                        <Pressable
                          onPress={() => handleDeleteFile(file.uri)}
                          style={styles.actionIconButton}
                        >
                          <SymbolView
                            name={{ ios: "trash", android: "delete" }}
                            size={14}
                            tintColor={palette.error}
                          />
                        </Pressable>
                      </View>
                    </Pressable>
                  );
                }}
              />
            )}
          </ScrollView>
        </View>
      )}

      {/* 2. FILE INSPECTOR READ/EDIT VIEW */}
      {selectedFile && (
        <ScrollView
          contentContainerStyle={styles.inspectorContainer}
          showsVerticalScrollIndicator={false}
        >
          {/* Header Info */}
          <View style={styles.inspectorHeader}>
            <Pressable
              onPress={() => setSelectedFile(null)}
              style={({ pressed }) => [
                layout.btnSecondary,
                styles.backButton,
                pressed && { opacity: 0.8 },
              ]}
            >
              <SymbolView
                name={{ ios: "chevron.left", android: "chevron_left" }}
                size={16}
                tintColor={palette.text}
              />
              <Text style={styles.backButtonText}>Back</Text>
            </Pressable>
            <View style={styles.inspectorTitleBlock}>
              <Text style={[typography.h3, { fontWeight: fontWeights.bold }]}>
                {selectedFile.uri.split("/").at(-1)}
              </Text>
              <Text style={[typography.caption, { color: palette.textMuted }]}>
                {selectedFile?.size} • {selectedFile?.modificationTime}
              </Text>
            </View>
          </View>

          {inspectorMode === "read" ? (
            /* READ ONLY SHOWN */
            <ReadFileComp
              content={inspectorContent}
              setInspectorMode={setInspectorMode}
            />
          ) : (
            /* EDIT MODE SHOWN */
            <EditFileComp
              file={selectedFile}
              inspectorContent={inspectorContent}
              setInspectorContent={setInspectorContent}
              setInspectorMode={setInspectorMode}
              onHandleSaveChanges={handleSaveChanges}
            />
          )}
        </ScrollView>
      )}

      {/* 3. CREATE NEW FILE MODAL FORM */}
      {isCreatingFile && (
        <ScrollView
          contentContainerStyle={styles.createContainer}
          showsVerticalScrollIndicator={false}
        >
          {/* Header Info */}
          <View style={styles.inspectorHeader}>
            <Pressable
              onPress={() => setIsCreatingFile(false)}
              style={({ pressed }) => [
                layout.btnSecondary,
                styles.backButton,
                pressed && { opacity: 0.8 },
              ]}
            >
              <SymbolView
                name={{ ios: "xmark", android: "close" }}
                size={16}
                tintColor={palette.text}
              />
              <Text style={styles.backButtonText}>Cancel</Text>
            </Pressable>
            <View style={styles.inspectorTitleBlock}>
              <Text style={[typography.h3, { fontWeight: fontWeights.bold }]}>
                Write New Block
              </Text>
              <Text style={[typography.caption, { color: palette.textMuted }]}>
                Create an isolated sandbox code or config script
              </Text>
            </View>
          </View>

          {/* Form */}
          <View style={styles.formWrapper}>
            {creationError && (
              <View
                style={[
                  styles.errorBox,
                  {
                    backgroundColor: palette.errorMuted,
                    borderColor: palette.error,
                  },
                ]}
              >
                <SymbolView
                  name={{
                    ios: "exclamationmark.triangle.fill",
                    android: "warning",
                  }}
                  size={14}
                  tintColor={palette.error}
                />
                <Text style={[styles.errorText, { color: palette.text }]}>
                  {creationError}
                </Text>
              </View>
            )}

            <View style={layout.inputWrapper}>
              <Text style={layout.inputLabel}>File Name</Text>
              <TextInput
                value={newFileName}
                onChangeText={(txt) => {
                  setNewFileName(txt);
                  setCreationError(null);
                }}
                placeholder="e.g. format_date.ts, theme.json"
                placeholderTextColor={palette.textMuted}
                style={[layout.inputField, { borderColor: palette.border }]}
                autoCapitalize="none"
                autoCorrect={false}
              />
            </View>

            <View style={layout.inputWrapper}>
              <Text style={layout.inputLabel}>Script Content</Text>
              <View style={[layout.editorContainer, { minHeight: 220 }]}>
                <View style={layout.editorHeader}>
                  <Text
                    style={[styles.editorSubtext, { color: palette.textMuted }]}
                  >
                    editor • text input
                  </Text>
                </View>
                <TextInput
                  value={newFileContent}
                  onChangeText={setNewFileContent}
                  multiline
                  placeholder="// Paste or write your custom code block here..."
                  placeholderTextColor={palette.textMuted}
                  style={[
                    styles.editorTextInput,
                    { color: palette.text, fontFamily: fonts.mono },
                  ]}
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </View>
            </View>

            <View style={styles.inspectorActionButtons}>
              <Pressable
                onPress={handleCreateFile}
                style={({ pressed }) => [
                  layout.btnPrimary,
                  { flex: 1 },
                  pressed && { opacity: 0.9 },
                ]}
              >
                <SymbolView
                  name={{ ios: "plus", android: "add" }}
                  size={16}
                  tintColor="#FFFFFF"
                />
                <Text style={[layout.btnTextPrimary, { marginLeft: 8 }]}>
                  Create Block
                </Text>
              </Pressable>
            </View>
          </View>
        </ScrollView>
      )}
    </View>
  );
}

const ReadFileComp = ({ content, setInspectorMode }: any) => {
  const { palette, syntax, layout } = defaultTheme;
  // Code Tokenizer for View Mode
  const tokenizeLine = (line: string) => {
    const regex =
      /(\/\/.*|#.*|"(?:\\"|[^"])*"|'(?:\\'|[^'])*'|`[^`]*`|\b\w+\b|\s+|[^\s\w])/g;
    return line.match(regex) || [line];
  };

  const renderToken = (token: string, idx: number) => {
    const keywords =
      /\b(const|let|var|function|return|import|from|export|def|class|async|await|with|as|fn|pub|mut|struct|impl|type|interface|use|Self|false|true|null|undefined)\b/;
    const strings = /(^".*"$|^'.*'$|^`.*`$)/;
    const numbers = /^\d+$/;

    if (keywords.test(token)) {
      return (
        <Text key={idx} style={{ color: syntax.keyword }}>
          {token}
        </Text>
      );
    }
    if (strings.test(token)) {
      return (
        <Text key={idx} style={{ color: syntax.string }}>
          {token}
        </Text>
      );
    }
    if (numbers.test(token)) {
      return (
        <Text key={idx} style={{ color: syntax.number }}>
          {token}
        </Text>
      );
    }
    if (token.startsWith("//") || token.startsWith("#")) {
      return (
        <Text key={idx} style={{ color: syntax.comment }}>
          {token}
        </Text>
      );
    }
    return (
      <Text key={idx} style={{ color: palette.text }}>
        {token}
      </Text>
    );
  };
  return (
    <View style={styles.codeBlockWrapper}>
      <View style={layout.editorContainer}>
        <View style={layout.editorHeader}>
          <View style={[layout.rowStart, layout.gapXXS]}>
            <View
              style={[styles.windowDot, { backgroundColor: palette.error }]}
            />
            <View
              style={[styles.windowDot, { backgroundColor: palette.warning }]}
            />
            <View
              style={[styles.windowDot, { backgroundColor: palette.success }]}
            />
          </View>
          <Text style={[styles.editorSubtext, { color: palette.textMuted }]}>
            Read Only
          </Text>
        </View>
        <View style={layout.editorBody}>
          {content.split("\n").map((line, lIdx) => (
            <View key={lIdx} style={layout.editorLine}>
              <Text style={layout.editorLineNumber}>{lIdx + 1}</Text>
              <Text style={layout.editorLineContent}>
                {tokenizeLine(line).map((token, tIdx) =>
                  renderToken(token, tIdx),
                )}
              </Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.inspectorActionButtons}>
        <Pressable
          onPress={() => setInspectorMode("edit")}
          style={({ pressed }) => [
            layout.btnPrimary,
            { flex: 1 },
            pressed && { opacity: 0.9 },
          ]}
        >
          <SymbolView
            name={{ ios: "pencil", android: "edit" }}
            size={16}
            tintColor="#FFFFFF"
          />
          <Text style={[layout.btnTextPrimary, { marginLeft: 8 }]}>
            Edit Code
          </Text>
        </Pressable>
      </View>
    </View>
  );
};

const EditFileComp = ({
  file,
  inspectorContent,
  setInspectorContent,
  setInspectorMode,
  onHandleSaveChanges,
}: any) => {
  const { palette, layout } = defaultTheme;
  return (
    <View style={styles.codeBlockWrapper}>
      <View style={[layout.editorContainer, { borderColor: palette.primary }]}>
        <View style={layout.editorHeader}>
          <Text
            style={[
              styles.editorSubtext,
              {
                color: palette.accent,
                fontWeight: fontWeights.semibold,
              },
            ]}
          >
            editing...
          </Text>
          <Text style={[styles.editorSubtext, { color: palette.textMuted }]}>
            {file.uri.split("/").at(-1)}
          </Text>
        </View>
        <TextInput
          value={inspectorContent}
          onChangeText={setInspectorContent}
          multiline
          style={[
            styles.editorTextInput,
            { color: palette.text, fontFamily: fonts.mono },
          ]}
          autoCapitalize="none"
          autoCorrect={false}
        />
      </View>

      <View style={styles.inspectorActionButtons}>
        <Pressable
          onPress={onHandleSaveChanges}
          style={({ pressed }) => [
            layout.btnPrimary,
            { flex: 1 },
            pressed && { opacity: 0.9 },
          ]}
        >
          <SymbolView
            name={{ ios: "checkmark.circle.fill", android: "save" }}
            size={16}
            tintColor="#FFFFFF"
          />
          <Text style={[layout.btnTextPrimary, { marginLeft: 8 }]}>
            Save changes
          </Text>
        </Pressable>

        <Pressable
          onPress={() => setInspectorMode("read")}
          style={({ pressed }) => [
            layout.btnSecondary,
            { flex: 1, borderColor: palette.border },
            pressed && { opacity: 0.8 },
          ]}
        >
          <Text style={[layout.btnText, { color: palette.textSecondary }]}>
            Cancel
          </Text>
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  mainView: {
    flex: 1,
  },
  searchActionRow: {
    flexDirection: "row",
    gap: spacing.xs,
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.sm,
    alignItems: "center",
  },
  searchBar: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: radius.md,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs - 2,
  },
  searchInput: {
    flex: 1,
    fontSize: fontSizes.sm,
    marginLeft: spacing.xs,
    padding: 0,
  },
  newFileBtn: {
    paddingVertical: spacing.xs - 2,
    paddingHorizontal: spacing.sm,
    flexDirection: "row",
    gap: spacing.xxs,
  },
  scrollList: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xl,
    gap: spacing.xs,
  },
  emptyView: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: spacing.xxl,
  },
  fileCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: spacing.sm,
    marginBottom: 0,
    overflow: "hidden",
  },
  // Left section: icon + text; flex:1 lets it shrink before action buttons do
  fileInfoRow: {
    flex: 1,
    flexShrink: 1,
    flexDirection: "row",
    alignItems: "center",
    minWidth: 0, // required for flex children to truncate properly
  },
  fileIconWrapper: {
    width: 32,
    height: 32,
    borderRadius: radius.sm,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  fileMetaContainer: {
    marginLeft: spacing.sm,
    flex: 1,
    flexShrink: 1,
    minWidth: 0, // allow Text to truncate
  },
  fileNameText: {
    flexShrink: 1,
    maxWidth: "100%",
  },
  fileMetaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 2,
    minWidth: 0,
  },
  fileMetaText: {
    flexShrink: 1,
  },
  // Right section: action buttons; never shrink
  fileActionsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
    flexShrink: 0,
    width: 100,
    justifyContent: "flex-end",
    marginLeft: spacing.sm,
  },
  actionIconButton: {
    width: 28,
    height: 32,
    borderRadius: radius.xs,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  inspectorContainer: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xl,
  },
  inspectorHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: spacing.md,
  },
  backButton: {
    paddingVertical: spacing.xxs,
    paddingHorizontal: spacing.xs,
    borderRadius: radius.sm,
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
  backButtonText: {
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.semibold,
  },
  inspectorTitleBlock: {
    marginLeft: spacing.md,
    flex: 1,
  },
  codeBlockWrapper: {
    gap: spacing.md,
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
  editorTextInput: {
    fontSize: fontSizes.sm,
    lineHeight: fontSizes.sm + 4,
    padding: spacing.md,
    minHeight: 180,
    textAlignVertical: "top",
  },
  inspectorActionButtons: {
    flexDirection: "row",
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
  createContainer: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xl,
  },
  formWrapper: {
    gap: spacing.md,
  },
  errorBox: {
    borderWidth: 1,
    borderRadius: radius.md,
    padding: spacing.sm,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
  },
  errorText: {
    fontFamily: fonts.sans,
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.semibold,
  },
  languageSelectionRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.xs,
    marginTop: spacing.xxs,
  },
  langBadge: {
    borderWidth: 1,
    borderRadius: radius.full,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
  },
  langBadgeText: {
    fontFamily: fonts.sans,
    fontSize: fontSizes.xs,
  },
});
