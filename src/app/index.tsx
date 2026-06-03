import { theme } from "@/styles";
import { useRouter } from "expo-router";
import { SymbolView } from "expo-symbols";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Index() {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Welcome on board Shield Drive.</Text>
      <Pressable
        onPress={() => {
          router.navigate("/home");
        }}
      >
        <Text style={styles.text}> Let's Start </Text>
        <SymbolView
          name={{ ios: "info.circle", android: "east", web: "east" }}
          tintColor="#007AFF"
          size={35}
        />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    color: "white",
  },
  text: {
    color: theme.colors.primary,
  },
});
