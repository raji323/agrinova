import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Image, Alert, ScrollView } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";

export default function HomeScreen() {
  const router = useRouter();

  return (
    <LinearGradient colors={["#E8F5E9", "#C8E6C9"]} style={styles.container}>
      <Text style={styles.title}>Welcome to AgriNova 🌾</Text>
      <Text style={styles.subtitle}>Your Smart Farming Assistant</Text>

      <Image
        source={{ uri: "https://cdn-icons-png.flaticon.com/512/1998/1998627.png" }}
        style={styles.image}
      />

      <TouchableOpacity style={styles.card} onPress={() => router.push("/weather")}>
        <Text style={styles.cardTitle}>🌤 Weather Forecast</Text>
        <Text style={styles.cardText}>Check real-time weather for your crops</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.card, { backgroundColor: "#A5D6A7" }]}>
        <Text style={styles.cardTitle}>🌱 Crop Planner</Text>
        <Text style={styles.cardText}>Plan and optimize your yield</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.card, { backgroundColor: "#81C784" }]}>
        <Text style={styles.cardTitle}>💰 Credit Score</Text>
        <Text style={styles.cardText}>Track eligibility for microloans</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.card, { backgroundColor: "#4CAF50" }]} onPress={() => Alert.alert("Coming Soon", "You will be able to manage your listings here.")}>
        <Text style={styles.cardTitle}>🛒 My Market Listings</Text>
        <Text style={styles.cardText}>Sell your crops directly to buyers</Text>
      </TouchableOpacity>

      <TouchableOpacity style={{ marginTop: 20 }} onPress={() => router.replace("/")}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", paddingTop: 60 },
  title: { fontSize: 28, fontWeight: "bold", color: "#1B5E20" },
  subtitle: { fontSize: 16, color: "#33691E", marginBottom: 20 },
  image: { width: 180, height: 180, marginBottom: 20 },
  card: {
    backgroundColor: "#C5E1A5",
    width: "85%",
    padding: 20,
    borderRadius: 15,
    marginVertical: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  cardTitle: { fontSize: 20, fontWeight: "bold", color: "#2E7D32" },
  cardText: { color: "#4E342E", marginTop: 5 },
  logoutText: { color: "#B71C1C", fontSize: 16, fontWeight: "600", marginTop: 10 },
});
