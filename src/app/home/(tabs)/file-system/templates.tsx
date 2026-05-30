import { defaultTheme, fontSizes, fontWeights, getLanguageStyle, radius, spacing } from "@/style";
import { SymbolView } from "expo-symbols";
import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useFileSystem, type LocalFile } from "./_layout";

interface FileTemplate {
  id: string;
  name: string;
  description: string;
  content: string;
  size: string;
  lang: string;
}

const BOILERPLATE_TEMPLATES: FileTemplate[] = [
  {
    id: "t1",
    name: "React Native Auth Flow",
    description:
      "Complete navigation structure for login, signup, and password recovery states.",
    content: `// React Native Auth Flow Boilerplate\nimport React, { useState } from 'react';\nimport { TextInput, Button } from 'react-native';\n\nexport function AuthFlow() {\n  const [email, setEmail] = useState('');\n  const [password, setPassword] = useState('');\n\n  return (\n    <>\n      <TextInput value={email} onChangeText={setEmail} placeholder="Email" />\n      <TextInput value={password} onChangeText={setPassword} secureTextEntry placeholder="Password" />\n      <Button title="Login" onPress={() => {}} />\n    </>\n  );\n}`,
    size: "2.1 KB",
    lang: "TypeScript",
  },
  {
    id: "t2",
    name: "Express API Server",
    description:
      "Standard Express server setup with CORS, body-parser, and health check routing.",
    content: `// Express Server Template\nconst express = require('express');\nconst cors = require('cors');\nconst app = express();\n\napp.use(cors());\napp.use(express.json());\n\napp.get('/api/health', (req, res) => {\n  res.json({ status: 'ok', uptime: process.uptime() });\n});\n\napp.listen(3000, () => console.log('Server running on port 3000'));`,
    size: "1.4 KB",
    lang: "JavaScript",
  },
  {
    id: "t3",
    name: "Tailwind Config v4",
    description:
      "Extended theme customization with neon palette, responsive breakpoints, and custom typography variables.",
    content: `// Tailwind Config v4\nmodule.exports = {\n  theme: {\n    extend: {\n      colors: {\n        obsidian: '#0A0812',\n        violet: '#A78BFA',\n      }\n    }\n  }\n}`,
    size: "800 B",
    lang: "JavaScript",
  },
];

export default function TemplatesScreen() {
  const {
    files,
    setFiles,
    downloadedIds,
    setDownloadedIds,
    downloadingId,
    setDownloadingId,
    triggerToast,
  } = useFileSystem();

  const { palette, typography, layout } = defaultTheme;

  const handleDownloadTemplate = (template: FileTemplate) => {
    setDownloadingId(template.id);
    setTimeout(() => {
      const fileName = `${template.name.replace(/\s+/g, "")}.tsx`;
      const isAlreadyAdded = files.some(
        (f) => f.name.toLowerCase() === fileName.toLowerCase()
      );

      if (!isAlreadyAdded) {
        const newFile: LocalFile = {
          id: `f_${Date.now()}`,
          name: fileName,
          content: template.content,
          size: template.size,
          type: "code",
          lang: template.lang,
          lastModified: "Synced now",
        };
        setFiles([newFile, ...files]);
      }

      setDownloadedIds([...downloadedIds, template.id]);
      setDownloadingId(null);
      triggerToast(`Synced template "${fileName}" to workspace`);
    }, 1000);
  };

  return (
    <ScrollView
      contentContainerStyle={styles.boilerplatesScroll}
      showsVerticalScrollIndicator={false}
    >
      <View style={[styles.infoBanner, { backgroundColor: palette.surfaceElevated, borderColor: palette.border }]}>
        <SymbolView
          name={{ ios: "info.circle", android: "info" }}
          size={16}
          tintColor={palette.accent}
        />
        <Text style={[typography.caption, { color: palette.textSecondary, flex: 1, marginLeft: spacing.xs }]}>
          Download local template scripts into your current sandbox workspace for rapid scaffolding.
        </Text>
      </View>

      {BOILERPLATE_TEMPLATES.map((tmpl) => {
        const isDownloaded = downloadedIds.includes(tmpl.id);
        const isDownloading = downloadingId === tmpl.id;
        const langStyle = getLanguageStyle(tmpl.lang);

        return (
          <View
            key={tmpl.id}
            style={[
              layout.card,
              styles.templateCard,
              { borderColor: palette.border },
            ]}
          >
            <View style={[layout.rowBetween, { marginBottom: spacing.xs }]}>
              <Text style={[typography.h3, { fontWeight: fontWeights.semibold }]}>
                {tmpl.name}
              </Text>
              <View
                style={[
                  layout.badge,
                  {
                    borderColor: langStyle.border,
                    backgroundColor: langStyle.bgColor,
                  },
                ]}
              >
                <Text style={[layout.badgeText, { color: langStyle.color }]}>
                  {langStyle.name}
                </Text>
              </View>
            </View>

            <Text
              style={[
                typography.caption,
                {
                  color: palette.textSecondary,
                  marginBottom: spacing.md,
                },
              ]}
            >
              {tmpl.description}
            </Text>

            <View
              style={[
                layout.rowBetween,
                {
                  borderTopWidth: 1,
                  borderTopColor: palette.border,
                  paddingTop: spacing.xs,
                },
              ]}
            >
              <Text style={typography.caption}>{tmpl.size}</Text>

              {isDownloaded ? (
                <View style={styles.syncedState}>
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
                    Synced
                  </Text>
                </View>
              ) : (
                <Pressable
                  onPress={() => handleDownloadTemplate(tmpl)}
                  disabled={isDownloading}
                  style={({ pressed }) => [
                    layout.btnPrimary,
                    styles.downloadBtn,
                    pressed && {
                      opacity: 0.9,
                      transform: [{ scale: 0.98 }],
                    },
                    isDownloading && {
                      backgroundColor: palette.surfaceMuted,
                    },
                  ]}
                >
                  {isDownloading ? (
                    <View style={[layout.rowStart, { gap: 6 }]}>
                      <SymbolView
                        name={{
                          ios: "arrow.triangle.2.circlepath",
                          android: "sync",
                        }}
                        size={12}
                        tintColor={palette.textMuted}
                      />
                      <Text
                        style={[
                          layout.btnTextPrimary,
                          {
                            color: palette.textMuted,
                            fontSize: fontSizes.xs,
                          },
                        ]}
                      >
                        Syncing...
                      </Text>
                    </View>
                  ) : (
                    <View style={[layout.rowStart, { gap: 4 }]}>
                      <SymbolView
                        name={{
                          ios: "icloud.and.arrow.down",
                          android: "download",
                        }}
                        size={14}
                        tintColor="#FFFFFF"
                      />
                      <Text style={[layout.btnTextPrimary, { fontSize: fontSizes.xs }]}>
                        Download File
                      </Text>
                    </View>
                  )}
                </Pressable>
              )}
            </View>
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  boilerplatesScroll: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xl,
    gap: spacing.sm,
  },
  infoBanner: {
    flexDirection: "row",
    alignItems: "center",
    padding: spacing.sm,
    borderRadius: radius.md,
    borderWidth: 1,
    marginBottom: spacing.xs,
  },
  templateCard: {
    marginBottom: 0,
  },
  syncedState: {
    flexDirection: "row",
    alignItems: "center",
  },
  downloadBtn: {
    paddingVertical: spacing.xs - 2,
    paddingHorizontal: spacing.sm,
  },
});
