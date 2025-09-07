// LoginScreen.js
import React, { useState } from "react";
import { View, TextInput, Button, Platform, StyleSheet } from "react-native";

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const showAlert = (title, message, onOk) => {
    
    if (Platform.OS === "web") {
      // For web
      window.alert(`${title}\n\n${message}`);
      if (onOk) onOk();
    } else {
      // For mobile devices
      import("react-native").then(({ Alert }) => {
        Alert.alert(title, message, [
          { text: "OK", onPress: onOk },
        ]);
      });
    }
  };

  const handleLogin = () => {
    if (email === "kusuma@gmail.com" && password === "kusuma@12345") {
      showAlert("Success", "Login Successful", () =>
        navigation.navigate("API List")
      );
    } else {
      showAlert("Error", "Invalid Email or Password");
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Email"
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        style={styles.input}
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />
      <Button title="Login" onPress={handleLogin} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#f8f8f8",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginVertical: 10,
    borderRadius: 5,
    backgroundColor: "#fff",
  },
});

