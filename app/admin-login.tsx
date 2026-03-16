import React, { useState } from "react";
import { View, Text, TouchableOpacity, Image, StyleSheet, TextInput, Alert } from "react-native";
import { useRouter } from "expo-router";

export default function AdminLoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleAdminLogin = () => {
    if (email === "admin@agrinova.com" && password === "admin123") {
      Alert.alert("Success", "Welcome, Admin!");
      setTimeout(() => router.replace("/admin-panel"), 500);
    } else {
      Alert.alert("Error", "Invalid admin credentials");
    }
  };

  return (
    <View style={styles.container}>
      <Image source={require("../assets/images/logo.png")} style={[styles.logo, { tintColor: "#1E293B" }]} />
      <Text style={styles.title}>Admin Portal ⚙️</Text>

      <TextInput
        style={styles.input}
        placeholder="Admin Email"
        placeholderTextColor="#666"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        placeholderTextColor="#666"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity style={styles.loginBtn} onPress={handleAdminLogin}>
        <Text style={styles.loginText}>Login as Admin</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#F8FAFC", padding: 20 },
  logo: { width: 100, height: 100, marginBottom: 15 },
  title: { fontSize: 24, fontWeight: "bold", color: "#334155", marginBottom: 30 },
  input: {
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 8,
    width: "90%",
    padding: 12,
    fontSize: 16,
    backgroundColor: "#fff",
    marginBottom: 15,
  },
  loginBtn: { backgroundColor: "#475569", paddingVertical: 12, paddingHorizontal: 40, borderRadius: 8, width: "90%", alignItems: "center" },
  loginText: { color: "white", fontSize: 16, fontWeight: "600" },
});
