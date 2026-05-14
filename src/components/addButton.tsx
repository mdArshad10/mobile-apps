import { useTheme } from "@/context/ThemeContext";
import Feather from "@expo/vector-icons/Feather";
import React from "react";
import { Pressable, StyleSheet, View } from "react-native";

const AddButton = ({
  setIsCreatePage,
}: {
  setIsCreatePage: (value: boolean) => void;
}) => {
  const { theme } = useTheme();
  const styles = React.useMemo(() => getStyles(theme), [theme]);
  return (
    <View style={styles.container}>
      <Pressable
        onPress={() => setIsCreatePage(true)}
        style={({ pressed }) => [
          styles.button,
          pressed && styles.buttonPressed,
        ]}
      >
        <Feather name="plus" size={24} color={theme.colors.onPrimary} />
      </Pressable>
    </View>
  );
};

export default AddButton;

const getStyles = (theme: any) => StyleSheet.create({
  container: {
    position: "absolute",
    bottom: 20,
    right: 20,
  },
  buttonPressed: {
    transform: [{ scale: 0.95 }],
  },
  button: {
    width: 60,
    height: 60,
    borderRadius: theme.rounded.full,
    backgroundColor: theme.colors.primary,
    justifyContent: "center",
    alignItems: "center",
  },
});
