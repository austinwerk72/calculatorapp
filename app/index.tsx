import React, { useRef, useState } from "react";
import { SafeAreaView, StyleSheet, View } from "react-native";
import CalculatorButton from "../components/CalculatorButton";
import Display from "../components/Display";
import { Calculator } from "../logic/calculator";

export default function App() {
  // Create calculator instance
  const calculator = useRef(new Calculator()).current;

  // State for display value
  const [display, setDisplay] = useState(calculator.getDisplay());

  // Handle button press
  const handlePress = (value: string) => {
    const newDisplay = calculator.handleButtonPress(value);
    setDisplay(newDisplay);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Display value={display} />

      {/* Row 1 */}
      <View style={styles.row}>
        <CalculatorButton
          label="C"
          onPress={handlePress}
          backgroundColor="#A5A5A5"
          textColor="#000"
        />

        <CalculatorButton
          label="⌫"
          onPress={handlePress}
          backgroundColor="#A5A5A5"
          textColor="#000"
        />

        <CalculatorButton
          label="÷"
          onPress={handlePress}
          backgroundColor="#FF9500"
        />
      </View>

      {/* Row 2 */}
      <View style={styles.row}>
        <CalculatorButton label="7" onPress={handlePress} />
        <CalculatorButton label="8" onPress={handlePress} />
        <CalculatorButton label="9" onPress={handlePress} />

        <CalculatorButton
          label="×"
          onPress={handlePress}
          backgroundColor="#FF9500"
        />
      </View>

      {/* Row 3 */}
      <View style={styles.row}>
        <CalculatorButton label="4" onPress={handlePress} />
        <CalculatorButton label="5" onPress={handlePress} />
        <CalculatorButton label="6" onPress={handlePress} />

        <CalculatorButton
          label="-"
          onPress={handlePress}
          backgroundColor="#FF9500"
        />
      </View>

      {/* Row 4 */}
      <View style={styles.row}>
        <CalculatorButton label="1" onPress={handlePress} />
        <CalculatorButton label="2" onPress={handlePress} />
        <CalculatorButton label="3" onPress={handlePress} />

        <CalculatorButton
          label="+"
          onPress={handlePress}
          backgroundColor="#FF9500"
        />
      </View>

      {/* Row 5 */}
      <View style={styles.row}>
        <CalculatorButton label="0" onPress={handlePress} flex={2} />

        <CalculatorButton label="." onPress={handlePress} />

        <CalculatorButton
          label="="
          onPress={handlePress}
          backgroundColor="#34C759"
        />
      </View>
    </SafeAreaView>
  );
}

// Styles sheet
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111",
    justifyContent: "flex-end",
    padding: 10,
  },

  row: {
    flexDirection: "row",
    flex: 1,
  },
});
