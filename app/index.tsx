import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Image } from "react-native";
import { useRouter } from "expo-router";

export default function RoleSelectionScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Image source={require("../assets/images/logo.png")} style={styles.logo} />
      <Text style={styles.title}>Welcome to AgriNova</Text>
      <Text style={styles.subtitle}>Who are you?</Text>

      <TouchableOpacity
        style={[styles.button, styles.farmerButton]}
        onPress={() => router.push("/login")}
      >
        <Text style={styles.buttonText}>👩‍🌾 I am a Farmer</Text>
        <Text style={styles.buttonSubText}>Sell your products directly</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.buyerButton]}
        onPress={() => router.push("/buyer-login")}
      >
        <Text style={styles.buttonText}>🛒 I am a Buyer</Text>
        <Text style={styles.buttonSubText}>Buy fresh from farmers</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.adminButton]}
        onPress={() => router.push("/admin-login")}
      >
        <Text style={styles.buttonText}>⚙️ I am an Admin</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F0Fdf4",
    padding: 20,
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#166534",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 18,
    color: "#4ade80",
    marginBottom: 40,
    fontWeight: "600",
  },
  button: {
    width: "100%",
    padding: 20,
    borderRadius: 12,
    marginBottom: 15,
    alignItems: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  farmerButton: {
    backgroundColor: "#22c55e",
  },
  buyerButton: {
    backgroundColor: "#3b82f6",
  },
  adminButton: {
    backgroundColor: "#64748b",
  },
  buttonText: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 4,
  },
  buttonSubText: {
    color: "rgba(255,255,255,0.9)",
    fontSize: 14,
  },
});
