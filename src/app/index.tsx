import AddButton from "@/components/addButton";
import Card from "@/components/card";
import CreatePage from "@/components/CreatePage";
import SearchBox from "@/components/searchbox";
import { useTheme } from "@/context/ThemeContext";
import { CardType } from "@/types/card.type";
import { useMemo, useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import Headers from "../components/headers";

export default function Index() {
  const { theme } = useTheme();
  const [isCreatePage, setIsCreatePage] = useState(false);
  const [editNote, setEditNote] = useState<CardType | null>(null);
  const [notesData, setNotesData] = useState<CardType[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  
  const styles = useMemo(() => getStyles(theme), [theme]);

  const handleEditNote = (note: CardType) => {
    setEditNote(note);
    setIsCreatePage(true);
  };

  const handleAddNote = (note: CardType) => {
    setNotesData((prevNotes) => [...prevNotes, note]);
  };

  const handleUpdateNote = (note: CardType) => {
    setNotesData((prevNotes) =>
      prevNotes.map((prevNote) => (prevNote.id === note.id ? note : prevNote)),
    );
    setEditNote(null);
  };

  const searchData = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return notesData;

    return notesData.filter(
      (note) =>
        note.title.toLowerCase().includes(query) ||
        note.description.toLowerCase().includes(query),
    );
  }, [searchQuery, notesData]);

  return (
    <View style={styles.container}>
      <Headers
        isCreatePage={isCreatePage}
        setIsCreatePage={setIsCreatePage}
        setEditNote={setEditNote}
      />
      {!isCreatePage ? (
        <>
          <SearchBox
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />
          {notesData.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>
                No notes yet. Tap + to capture your thoughts.
              </Text>
            </View>
          ) : searchData.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>
                No notes match your search. Try a different term.
              </Text>
            </View>
          ) : (
            <FlatList
              data={searchData}
              renderItem={({ item }) => (
                <Card item={item} handleEditNote={handleEditNote} />
              )}
              keyExtractor={(item) => item.id.toString()}
              contentContainerStyle={{
                padding: theme.spacing.gutter,
                gap: theme.spacing.md,
              }}
            />
          )}
          <AddButton setIsCreatePage={setIsCreatePage} />
        </>
      ) : (
        <CreatePage
          isCreatePage={isCreatePage}
          setIsCreatePage={setIsCreatePage}
          onHandleAddNote={handleAddNote}
          notes={editNote}
          onHandleUpdateNote={handleUpdateNote}
        />
      )}
    </View>
  );
}

const getStyles = (theme: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: theme.spacing.xl,
  },
  emptyText: {
    fontFamily: theme.typography.bodyLg.fontFamily,
    fontSize: theme.typography.bodyLg.fontSize,
    color: theme.colors.onSurfaceVariant,
    textAlign: "center",
    lineHeight: theme.typography.bodyLg.lineHeight,
  },
});
