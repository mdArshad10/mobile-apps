import { FontAwesome5 } from "@expo/vector-icons";
import React from "react";
import { FlatList, Pressable, StyleSheet, View } from "react-native";

type socialIconsProps = {
  id: number;
  name: string;
  icon: string;
};

const socialIcons: socialIconsProps[] = [
  {
    id: 1,
    name: "Google",
    icon: "google",
  },
  {
    id: 2,
    name: "Facebook",
    icon: "facebook",
  },
  {
    id: 3,
    name: "Instagram",
    icon: "instagram",
  },
];

const RenderItem = ({ item }: { item: socialIconsProps }) => {
  return (
    <Pressable
      style={{
        marginVertical: 10,
        borderRadius: 10,
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderWidth: 1,
        borderColor: "#7B89BB",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <FontAwesome5 name={item.icon} size={24} />
    </Pressable>
  );
};

const SocialIcons = () => {
  return (
    <View>
      <FlatList
        data={socialIcons}
        horizontal
        keyExtractor={(item: socialIconsProps) => item.id.toString()}
        renderItem={({ item }: { item: socialIconsProps }) => (
          <RenderItem item={item} />
        )}
        contentContainerStyle={{
          justifyContent: "center",
          alignItems: "center",
          gap: 20,
          width: "100%",
        }}
      />
    </View>
  );
};

export default SocialIcons;

const styles = StyleSheet.create({});
