import { useTheme } from "@/context/ThemeContext";
import Feather from "@expo/vector-icons/Feather";
import { CardType } from "@/types/card.type";
import React, { useEffect, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

interface CreatePageProps {
  isCreatePage: boolean;
  setIsCreatePage: (value: boolean) => void;
  onHandleAddNote: (note: CardType) => void;
  notes: CardType | null;
  onHandleUpdateNote?: (note: CardType) => void;
}

const CreatePage = ({
  isCreatePage,
  setIsCreatePage,
  onHandleAddNote,
  notes = null,
  onHandleUpdateNote,
}: CreatePageProps) => {
  const { theme } = useTheme();
  const [title, setTitle] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const styles = React.useMemo(() => getStyles(theme), [theme]);

  const handleAddNote = () => {
    if (!title || !description) return;
    if (notes) {
      onHandleUpdateNote?.({
        id: notes.id,
        title,
        description,
        createdAt: notes.createdAt,
      });
    } else {
      onHandleAddNote({
        id: Date.now(),
        title,
        description,
        createdAt: new Date().toISOString(),
      });
    }
    setTitle("");
    setDescription("");
    setIsCreatePage(false);
  };

  useEffect(() => {
    if (notes) {
      setTitle(notes.title);
      setDescription(notes.description);
    }
  }, [notes]);

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.editorContainer}>
        <TextInput
          placeholder="Title"
          placeholderTextColor={theme.colors.outline}
          value={title}
          onChangeText={setTitle}
          style={styles.titleInput}
        />
        <TextInput
          multiline={true}
          onChangeText={setDescription}
          value={description}
          placeholder="Write your note..."
          placeholderTextColor={theme.colors.outlineVariant}
          textAlignVertical="top"
          style={styles.descriptionInput}
        />
      </View>
      <View style={styles.fabContainer}>
        <Pressable
          onPress={handleAddNote}
          style={({ pressed }) => [
            styles.fab,
            pressed && styles.fabPressed,
          ]}
        >
          <Feather name="check" size={24} color={theme.colors.onPrimary} />
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
};

export default CreatePage;

const getStyles = (theme: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  editorContainer: {
    flex: 1,
    paddingHorizontal: theme.spacing.gutter,
    paddingTop: theme.spacing.xl, // Increased top padding for zen feel
  },
  titleInput: {
    fontFamily: theme.typography.h1.fontFamily,
    fontSize: theme.typography.h1.fontSize,
    fontWeight: theme.typography.h1.fontWeight as any,
    color: theme.colors.onSurface,
    marginBottom: theme.spacing.md,
    letterSpacing: -0.8, // Tighter tracking for title
  },
  descriptionInput: {
    flex: 1,
    fontFamily: theme.typography.bodyLg.fontFamily,
    fontSize: theme.typography.bodyLg.fontSize,
    color: theme.colors.onSurfaceVariant,
    lineHeight: theme.typography.bodyLg.lineHeight,
  },
  fabContainer: {
    position: "absolute",
    bottom: 20,
    right: 20,
  },
  fab: {
    width: 60,
    height: 60,
    borderRadius: theme.rounded.full,
    backgroundColor: theme.colors.primary,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: theme.colors.onSurface,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 6,
  },
  fabPressed: {
    backgroundColor: theme.colors.primaryContainer,
    transform: [{ scale: 0.95 }],
  },
});
