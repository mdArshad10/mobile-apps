import * as Progress from "react-native-progress";

import React from "react";
import { StyleSheet } from "react-native";

interface ProgressProps {
  type: "linear" | "circular";
  color: string;
  progress: number;
}

const ProgressBar = ({ type, color, progress }: ProgressProps) => {
  return <Progress.Bar color={color} progress={progress} />;
};

export default ProgressBar;

const styles = StyleSheet.create({});
