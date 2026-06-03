import Card from "@/components/card";
import Progress from "@/components/progress";
import { theme } from "@/styles";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

const CreateScreen = () => {
  return (
    <View style={{ margin: theme.spacing.marginMobile }}>
      <Text
        style={{
          fontFamily: "Inter",
          fontSize: 14,
          fontWeight: 400,
          lineHeight: 16,
          color: theme.colors.onTertiaryContainer,
        }}
      >
        Mission Control
      </Text>
      <Text
        style={{
          ...theme.typography.display01,
          color: "white",
        }}
      >
        Systems Ready.{" "}
      </Text>

      <View>
        <Card>
          <Text>Last Score</Text>
          <View>
            <View>
              <Text>80</Text>
              <Text>Good</Text>
            </View>
            <Progress color="blue" progress={0.5} type="linear" />
          </View>
        </Card>
      </View>
    </View>
  );
};

export default CreateScreen;

const styles = StyleSheet.create({});
