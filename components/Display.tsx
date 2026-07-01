import React from "react";
import { StyleSheet, Text, View } from "react-native";

//creates a display component
interface DisplayProps {
  value: string;
}

export default function Display({ value }: DisplayProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.display} numberOfLines={1} adjustsFontSizeToFit>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 2,
    justifyContent: "flex-end",
    alignItems: "flex-end",

    paddingHorizontal: 20,
    paddingBottom: 20,
  },

  display: {
    fontSize: 64,
    fontWeight: "300",
    color: "white",
  },
});
