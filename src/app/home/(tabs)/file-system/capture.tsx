import { defaultTheme, fontSizes, fontWeights, spacing } from "@/style";
import { SymbolView } from "expo-symbols";
import React, { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

export default function CaptureScreen() {
  const { palette, syntax, typography, layout } = defaultTheme;
  const [screenshotStatus, setScreenshotStatus] = useState("none");

  // OCR Extraction Simulator Actions
  // const handleAttachScreenshot = () => {
  //   setScreenshotStatus("attached");
  //   setExtractionProgress(0);
  //   triggerToast("Screenshot attached successfully");
  // };

  // const handleStartExtraction = () => {
  //   setScreenshotStatus("extracting");
  //   setExtractionProgress(0.1);

  //   // Simulate incremental extraction progress
  //   const interval = setInterval(() => {
  //     setExtractionProgress((prev) => {
  //       if (prev >= 1) {
  //         clearInterval(interval);
  //         setScreenshotStatus("extracted");
  //         triggerToast("OCR Extraction completed");
  //         return 1;
  //       }
  //       return prev + 0.3;
  //     });
  //   }, 400);
  // };

  // const handleSaveExtracted = () => {
  //   const filename = "screenshot_style.ts";
  //   const extractedCode = `// Extracted via OCR from Capture\nimport { StyleSheet } from 'react-native';\n\nexport const styles = StyleSheet.create({\n  container: {\n    flex: 1,\n    padding: 16,\n    backgroundColor: '#0A0812',\n    justifyContent: 'center',\n    alignItems: 'center',\n  },\n  extractedText: {\n    fontFamily: 'System',\n    fontSize: 16,\n    color: '#F4F3F7',\n  }\n});`;

  //   const newFile: LocalFile = {
  //     id: `f_${Date.now()}`,
  //     name: filename,
  //     content: extractedCode,
  //     size: "450 B",
  //     type: "code",
  //     lang: "TypeScript",
  //     lastModified: "Extracted now",
  //   };

  //   setFiles([newFile, ...files]);
  //   setScreenshotStatus("none");
  //   triggerToast(`Extracted code saved as "${filename}"`);
  // };

  return (
    <ScrollView
      contentContainerStyle={styles.screenshotsScroll}
      showsVerticalScrollIndicator={false}
    >
      {/* NONE / EMPTY STATE COMPONENT */}
      {screenshotStatus === "none" && (
        <View
          style={[styles.emptyAttachmentBox, { borderColor: palette.border }]}
        >
          <View
            style={[
              styles.emptyIconCircle,
              { backgroundColor: palette.surface },
            ]}
          >
            <SymbolView
              name={{
                ios: "doc.text.viewfinder",
                android: "document_scanner",
              }}
              size={32}
              tintColor={palette.textMuted}
            />
          </View>

          <Text style={[typography.h3, styles.emptyTextTitle]}>
            No Screenshot Attached
          </Text>

          <Text style={[typography.caption, styles.emptyTextDesc]}>
            Attach a snippet layout, design blueprint, or source code screenshot
            from your gallery to automatically analyze variables, imports, and
            style files.
          </Text>

          <Pressable
            // onPress={handleAttachScreenshot}
            style={({ pressed }) => [
              layout.btnPrimary,
              styles.attachBtn,
              pressed && { opacity: 0.9, transform: [{ scale: 0.98 }] },
            ]}
          >
            <SymbolView
              name={{
                ios: "photo.badge.plus",
                android: "add_photo_alternate",
              }}
              size={16}
              tintColor="#FFFFFF"
            />
            <Text style={[layout.btnTextPrimary, { marginLeft: 8 }]}>
              Attach Screen Capture
            </Text>
          </Pressable>
        </View>
      )}

      {/* SCREENSHOT ATTACHED SCREEN */}
      {screenshotStatus !== "none" && (
        <View style={styles.attachedContainer}>
          {/* Mock Screenshot Preview Card */}
          <View
            style={[
              layout.card,
              styles.screenshotPreviewCard,
              { borderColor: palette.border },
            ]}
          >
            {/* Header */}
            <View style={[layout.rowBetween, { marginBottom: spacing.sm }]}>
              <View style={layout.rowStart}>
                <SymbolView
                  name={{ ios: "photo.fill", android: "image" }}
                  size={16}
                  tintColor={palette.accent}
                />
                <Text
                  style={[
                    typography.h3,
                    { marginLeft: 6, fontWeight: fontWeights.semibold },
                  ]}
                >
                  IMG_CAPTURE_CLIP.PNG
                </Text>
              </View>

              {screenshotStatus !== "extracting" && (
                <Pressable
                  onPress={() => setScreenshotStatus("none")}
                  style={styles.removeScreenshotBtn}
                >
                  <SymbolView
                    name={{ ios: "xmark", android: "close" }}
                    size={14}
                    tintColor={palette.error}
                  />
                  <Text
                    style={[
                      typography.caption,
                      { color: palette.error, marginLeft: 4 },
                    ]}
                  >
                    Discard
                  </Text>
                </Pressable>
              )}
            </View>

            {/* Styled mock image graphic container */}
            <View
              style={[
                styles.mockImageContainer,
                { backgroundColor: palette.surfaceElevated },
              ]}
            >
              {/* Simulated code snippet content inside screenshot */}
              <View style={styles.simulatedCodeBlock}>
                <Text
                  style={[
                    styles.simulatedLineCode,
                    { color: palette.textSecondary },
                  ]}
                >
                  import {"{"} StyleSheet {"}"} from &apos;react-native&apos;;
                </Text>
                <Text style={styles.simulatedLineCode} />
                <Text
                  style={[
                    styles.simulatedLineCode,
                    { color: palette.textSecondary },
                  ]}
                >
                  export const styles = StyleSheet.create({"{"}
                </Text>
                <Text
                  style={[
                    styles.simulatedLineCode,
                    { marginLeft: 16, color: palette.textSecondary },
                  ]}
                >
                  container: {"{"}
                </Text>
                <Text
                  style={[
                    styles.simulatedLineCode,
                    { marginLeft: 32, color: palette.textSecondary },
                  ]}
                >
                  flex: 1,
                </Text>
                <Text
                  style={[
                    styles.simulatedLineCode,
                    { marginLeft: 32, color: palette.textSecondary },
                  ]}
                >
                  padding: 16,
                </Text>
                <Text
                  style={[
                    styles.simulatedLineCode,
                    { marginLeft: 16, color: palette.textSecondary },
                  ]}
                >
                  {"}"},
                </Text>
                <Text
                  style={[
                    styles.simulatedLineCode,
                    { color: palette.textSecondary },
                  ]}
                >
                  {"}"});
                </Text>
              </View>

              {/* Shimmer / Scanner line animation */}
              {screenshotStatus === "extracting" && (
                <View
                  style={[
                    styles.scanLine,
                    { backgroundColor: palette.primary },
                  ]}
                />
              )}
            </View>

            {/* Size info metadata */}
            <Text
              style={[
                typography.caption,
                { color: palette.textMuted, marginTop: spacing.xs },
              ]}
            >
              File format: PNG Image • Resolution: 1125x2436 px • File Size: 1.2
              MB
            </Text>
          </View>

          {/* Action button conditional states */}
          {screenshotStatus === "attached" && (
            <Pressable
              // onPress={handleStartExtraction}
              style={({ pressed }) => [
                layout.btnPrimary,
                styles.ocrRunBtn,
                pressed && { opacity: 0.9 },
              ]}
            >
              <SymbolView
                name={{ ios: "sparkles", android: "auto_awesome" }}
                size={16}
                tintColor="#FFFFFF"
              />
              <Text style={[layout.btnTextPrimary, { marginLeft: 8 }]}>
                Extract Code (AI OCR)
              </Text>
            </Pressable>
          )}

          {screenshotStatus === "extracting" && (
            <View style={styles.loaderContainer}>
              <Text
                style={[
                  typography.caption,
                  { color: palette.accent, marginBottom: 8 },
                ]}
              >
                {/* Extracting variables, layouts, and styles (
                {Math.round(extractionProgress * 100)}%)... */}
                Extracting variables, layouts, and styles
              </Text>
              <View
                style={[
                  styles.progressBarBG,
                  { backgroundColor: palette.surface },
                ]}
              >
                <View
                  style={[
                    styles.progressBarFill,
                    {
                      backgroundColor: palette.primary,
                      // width: `${extractionProgress * 100}%`,
                    },
                  ]}
                />
              </View>
            </View>
          )}

          {screenshotStatus === "extracted" && (
            <View style={styles.extractedWrapper}>
              <View style={styles.extractedHeaderBar}>
                <SymbolView
                  name={{
                    ios: "checkmark.circle.fill",
                    android: "check_circle",
                  }}
                  size={14}
                  tintColor={palette.success}
                />
                <Text
                  style={[
                    typography.caption,
                    {
                      color: palette.success,
                      fontWeight: fontWeights.semibold,
                      marginLeft: 4,
                    },
                  ]}
                >
                  Extracted Code Snippet (11 lines detected)
                </Text>
              </View>

              <View style={layout.editorContainer}>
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
                    style={[styles.editorSubtext, { color: palette.textMuted }]}
                  >
                    styles.ts • Extracted Block
                  </Text>
                </View>

                <View style={layout.editorBody}>
                  <View style={layout.editorLine}>
                    <Text style={layout.editorLineNumber}>1</Text>
                    <Text style={layout.editorLineContent}>
                      <Text style={{ color: syntax.keyword }}>import</Text>{" "}
                      {"{ "}StyleSheet{" } "}
                      <Text style={{ color: syntax.keyword }}>from</Text>{" "}
                      <Text style={{ color: syntax.string }}>
                        &apos;react-native&apos;
                      </Text>
                      ;
                    </Text>
                  </View>
                  <View style={layout.editorLine}>
                    <Text style={layout.editorLineNumber}>2</Text>
                    <Text style={layout.editorLineContent} />
                  </View>
                  <View style={layout.editorLine}>
                    <Text style={layout.editorLineNumber}>3</Text>
                    <Text style={layout.editorLineContent}>
                      <Text style={{ color: syntax.keyword }}>export</Text>{" "}
                      <Text style={{ color: syntax.keyword }}>const</Text>{" "}
                      styles = StyleSheet.create({"{"})
                    </Text>
                  </View>
                  <View style={layout.editorLine}>
                    <Text style={layout.editorLineNumber}>4</Text>
                    <Text style={layout.editorLineContent}>
                      {"  "}container: {"{"}
                    </Text>
                  </View>
                  <View style={layout.editorLine}>
                    <Text style={layout.editorLineNumber}>5</Text>
                    <Text style={layout.editorLineContent}>
                      {"    "}flex:{" "}
                      <Text style={{ color: syntax.number }}>1</Text>,
                    </Text>
                  </View>
                  <View style={layout.editorLine}>
                    <Text style={layout.editorLineNumber}>6</Text>
                    <Text style={layout.editorLineContent}>
                      {"    "}padding:{" "}
                      <Text style={{ color: syntax.number }}>16</Text>,
                    </Text>
                  </View>
                  <View style={layout.editorLine}>
                    <Text style={layout.editorLineNumber}>7</Text>
                    <Text style={layout.editorLineContent}>
                      {"    "}backgroundColor:{" "}
                      <Text style={{ color: syntax.string }}>
                        &apos;#0A0812&apos;
                      </Text>
                      ,
                    </Text>
                  </View>
                  <View style={layout.editorLine}>
                    <Text style={layout.editorLineNumber}>8</Text>
                    <Text style={layout.editorLineContent}>
                      {"    "}justifyContent:{" "}
                      <Text style={{ color: syntax.string }}>
                        &apos;center&apos;
                      </Text>
                      ,
                    </Text>
                  </View>
                  <View style={layout.editorLine}>
                    <Text style={layout.editorLineNumber}>9</Text>
                    <Text style={layout.editorLineContent}>
                      {"    "}alignItems:{" "}
                      <Text style={{ color: syntax.string }}>
                        &apos;center&apos;
                      </Text>
                      ,
                    </Text>
                  </View>
                  <View style={layout.editorLine}>
                    <Text style={layout.editorLineNumber}>10</Text>
                    <Text style={layout.editorLineContent}>{"  }"}</Text>
                  </View>
                  <View style={layout.editorLine}>
                    <Text style={layout.editorLineNumber}>11</Text>
                    <Text style={layout.editorLineContent}>{"}"});</Text>
                  </View>
                </View>
              </View>

              <View
                style={[
                  layout.rowStart,
                  { gap: spacing.sm, marginTop: spacing.md },
                ]}
              >
                <Pressable
                  // onPress={handleSaveExtracted}
                  style={({ pressed }) => [
                    layout.btnPrimary,
                    { flex: 1 },
                    pressed && { opacity: 0.9 },
                  ]}
                >
                  <SymbolView
                    name={{
                      ios: "square.and.arrow.down",
                      android: "save",
                    }}
                    size={14}
                    tintColor="#FFFFFF"
                  />
                  <Text style={[layout.btnTextPrimary, { marginLeft: 6 }]}>
                    Save File
                  </Text>
                </Pressable>

                <Pressable
                  onPress={() => setScreenshotStatus("none")}
                  style={({ pressed }) => [
                    layout.btnSecondary,
                    { flex: 1, borderColor: palette.border },
                    pressed && { opacity: 0.9 },
                  ]}
                >
                  <Text
                    style={[layout.btnText, { color: palette.textSecondary }]}
                  >
                    Discard
                  </Text>
                </Pressable>
              </View>
            </View>
          )}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screenshotsScroll: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xl,
  },
  emptyAttachmentBox: {
    borderWidth: 1,
    borderStyle: "dashed",
    borderRadius: 16,
    paddingVertical: spacing.xxl,
    paddingHorizontal: spacing.md,
    alignItems: "center",
    justifyContent: "center",
    marginTop: spacing.xs,
  },
  emptyIconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.md,
  },
  emptyTextTitle: {
    fontWeight: fontWeights.bold,
    textAlign: "center",
    marginBottom: spacing.xs,
  },
  emptyTextDesc: {
    textAlign: "center",
    lineHeight: 18,
    marginBottom: spacing.lg,
  },
  attachBtn: {
    paddingVertical: spacing.sm - 2,
    paddingHorizontal: spacing.md,
    flexDirection: "row",
    gap: spacing.xs,
  },
  attachedContainer: {
    marginTop: spacing.xs,
    gap: spacing.md,
  },
  screenshotPreviewCard: {
    marginBottom: 0,
  },
  removeScreenshotBtn: {
    flexDirection: "row",
    alignItems: "center",
  },
  mockImageContainer: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.05)",
    padding: spacing.md,
    position: "relative",
    overflow: "hidden",
  },
  simulatedCodeBlock: {
    gap: 4,
  },
  simulatedLineCode: {
    fontFamily: "monospace",
    fontSize: fontSizes.xxs,
  },
  scanLine: {
    position: "absolute",
    left: 0,
    right: 0,
    top: "50%",
    height: 2,
    opacity: 0.8,
  },
  ocrRunBtn: {
    flexDirection: "row",
    gap: spacing.xs,
  },
  loaderContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: spacing.md,
  },
  progressBarBG: {
    height: 6,
    borderRadius: 3,
    width: "100%",
    overflow: "hidden",
  },
  progressBarFill: {
    height: "100%",
    borderRadius: 3,
  },
  extractedWrapper: {
    gap: spacing.sm,
  },
  extractedHeaderBar: {
    flexDirection: "row",
    alignItems: "center",
    paddingBottom: spacing.xxs,
  },
  windowDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  editorSubtext: {
    fontSize: fontSizes.xxs,
    fontFamily: "monospace",
  },
});
