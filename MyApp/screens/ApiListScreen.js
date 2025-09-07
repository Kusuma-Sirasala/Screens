import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";

export default function ApiListScreen({ navigation }) {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((res) => res.json())
      .then((data) => setPosts(data));
  }, []);

  return (
    <View style={styles.container}>
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.item}
            // 👇 pass post object to Details screen
            onPress={() => navigation.navigate("Details", { post: item })}
          >
            <Text style={styles.title}>{item.title}</Text>
            <Text numberOfLines={1} style={styles.body}>
              {item.body}
            </Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  item: { padding: 15, borderBottomWidth: 1, borderBottomColor: "#ddd" },
  title: { fontWeight: "bold", fontSize: 16, marginBottom: 4 },
  body: { color: "#555" },
});
