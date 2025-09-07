import React, { useState } from "react";
import { View, Text, Button, StyleSheet } from "react-native";

export default function CounterScreen() {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Counter App</Text>
      <Text style={styles.counter}>{count}</Text>

      <View style={styles.buttonRow}>
        <Button title="➕ Increment" onPress={() => setCount(count + 1)} />
        <Button title="➖ Decrement" onPress={() => setCount(count - 1)} />
        <Button title="🔄 Reset" onPress={() => setCount(0)} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  label: {
    fontSize: 22,
    fontWeight: "600",
    marginBottom: 10,
  },
  counter: {
    fontSize: 40,
    fontWeight: "bold",
    marginBottom: 20,
  },
  buttonRow: {
    flexDirection: "row",
    gap: 10,
  },
});
