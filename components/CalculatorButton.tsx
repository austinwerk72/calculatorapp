import React from "react";
import { StyleSheet, Text, TouchableOpacity, ViewStyle } from "react-native";

//creates a button component for the calculator
interface CalculatorButtonProps {
  label: string;
  onPress: (value: string) => void;
  backgroundColor?: string;
  textColor?: string;
  flex?: number;
}

export default function CalculatorButton({
  label,
  onPress,
  backgroundColor = "#333",
  textColor = "#fff",
  flex = 1,
}: CalculatorButtonProps) {
  return (
    <TouchableOpacity
      style={[styles.button, { backgroundColor, flex } as ViewStyle]}
      onPress={() => onPress(label)}
      activeOpacity={0.7}
    >
      <Text style={[styles.text, { color: textColor }]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    margin: 6,
    height: 75,
    borderRadius: 20,

    justifyContent: "center",
    alignItems: "center",

    elevation: 3,
  },

  text: {
    fontSize: 30,
    fontWeight: "600",
  },
});
