import React, { useState } from "react";
import { View, Text, StyleSheet, Button } from "react-native";

export default function DetailsScreen({ route }) {
  // Get post object from navigation params
  const { post } = route.params;

  // Local counter state
  const [count, setCount] = useState(0);

  return (
    <View style={styles.container}>
      {/* Post details */}
      <Text style={styles.title}>{post.title}</Text>
      <Text style={styles.body}>{post.body}</Text>
      <Text style={styles.meta}>Post ID: {post.id}</Text>
      <Text style={styles.meta}>User ID: {post.userId}</Text>

      {/* Counter section */}
      <View style={styles.counterContainer}>
        <Text style={styles.counterLabel}>Counter:</Text>
        <Text style={styles.counterValue}>{count}</Text>
        <View style={styles.buttonRow}>
          <Button title="Increment" onPress={() => setCount(count + 1)} />
          <Button title="Decrement" onPress={() => setCount(count - 1)} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
  body: { fontSize: 16, marginBottom: 10, lineHeight: 22 },
  meta: { fontSize: 14, color: "#666", marginBottom: 4 },

  counterContainer: {
    marginTop: 30,
    alignItems: "center",
  },
  counterLabel: { fontSize: 18, fontWeight: "600", marginBottom: 10 },
  counterValue: { fontSize: 32, fontWeight: "bold", marginBottom: 15 },
  buttonRow: { flexDirection: "row", gap: 10 },
});
