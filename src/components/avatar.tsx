import { Image, Pressable, StyleSheet } from "react-native";
import React from "react";
import { Colors } from "../style";

const Avatar = () => {
  return (
    <Pressable
      style={({ pressed }) => [
        { opacity: pressed ? 0.82 : 1 },
        styles.profileAvatar,
      ]}
    >
      <Image
        source={{
          uri: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop",
        }}
        style={styles.avatarImage}
      />
    </Pressable>
  );
};

export default Avatar;

const styles = StyleSheet.create({
  profileAvatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    overflow: "hidden",
    borderWidth: 1.5,
    borderColor: Colors.brand,
  },
  avatarImage: {
    width: "100%",
    height: "100%",
  },
});
