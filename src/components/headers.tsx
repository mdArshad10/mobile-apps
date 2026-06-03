import { theme } from "@/styles";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

const Headers = () => {
  return (
    <View
      style={{
        paddingTop: 20,
        paddingBottom: 20,
        paddingLeft: 10,
      }}
    >
      <Text
        style={{
          textTransform: "uppercase",
          fontWeight: "500",
          fontSize: 20,
          color: theme.colors.primaryFixed,
          letterSpacing: -1,
        }}
      >
        Shield Drive
      </Text>
    </View>
  );
};

export default Headers;

const styles = StyleSheet.create({});
