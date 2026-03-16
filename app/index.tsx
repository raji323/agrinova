import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  StatusBar,
  Dimensions,
} from "react-native";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";

const { width } = Dimensions.get("window");

export default function RoleSelectionScreen() {
  const router = useRouter();

  return (
    <LinearGradient colors={["#0A1628", "#0F2D1F", "#0A1628"]} style={styles.gradient}>
      <StatusBar barStyle="light-content" backgroundColor="#0A1628" />
      <View style={styles.container}>
        <View style={styles.logoWrap}>
          <Image source={require("../assets/images/logo.png")} style={styles.logo} />
        </View>

        <Text style={styles.brand}>AgriNova</Text>
        <Text style={styles.tagline}>Farm to Table, Direct.</Text>
        <Text style={styles.subtitle}>Choose how you'd like to continue</Text>

        <View style={styles.cardsWrap}>
          <TouchableOpacity
            style={styles.roleCard}
            onPress={() => router.push("/login")}
            activeOpacity={0.85}
          >
            <LinearGradient colors={["#16A34A", "#15803D"]} style={styles.cardGradient}>
              <Text style={styles.roleIcon}>👩‍🌾</Text>
              <Text style={styles.roleTitle}>Farmer</Text>
              <Text style={styles.roleDesc}>List & sell your crops directly to buyers</Text>
              <View style={styles.arrow}><Text style={styles.arrowText}>→</Text></View>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.roleCard}
            onPress={() => router.push("/buyer-login")}
            activeOpacity={0.85}
          >
            <LinearGradient colors={["#1D4ED8", "#1E40AF"]} style={styles.cardGradient}>
              <Text style={styles.roleIcon}>🛒</Text>
              <Text style={styles.roleTitle}>Buyer</Text>
              <Text style={styles.roleDesc}>Shop fresh produce directly from farms</Text>
              <View style={styles.arrow}><Text style={styles.arrowText}>→</Text></View>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.roleCard, { opacity: 0.85 }]}
            onPress={() => router.push("/admin-login")}
            activeOpacity={0.85}
          >
            <LinearGradient colors={["#374151", "#1F2937"]} style={styles.cardGradient}>
              <Text style={styles.roleIcon}>⚙️</Text>
              <Text style={styles.roleTitle}>Admin</Text>
              <Text style={styles.roleDesc}>Manage platform, users & transactions</Text>
              <View style={styles.arrow}><Text style={styles.arrowText}>→</Text></View>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        <Text style={styles.footer}>© 2025 AgriNova · Empowering Farmers</Text>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  logoWrap: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: "rgba(255,255,255,0.08)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
  },
  logo: { width: 72, height: 72 },
  brand: {
    fontSize: 36,
    fontWeight: "800",
    color: "#FFFFFF",
    letterSpacing: 1,
  },
  tagline: {
    fontSize: 15,
    color: "#4ADE80",
    fontWeight: "600",
    letterSpacing: 0.5,
    marginTop: 4,
  },
  subtitle: {
    fontSize: 14,
    color: "rgba(255,255,255,0.45)",
    marginTop: 8,
    marginBottom: 36,
  },
  cardsWrap: { width: "100%", gap: 14 },
  roleCard: {
    width: "100%",
    borderRadius: 18,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 8,
  },
  cardGradient: {
    padding: 22,
    borderRadius: 18,
  },
  roleIcon: { fontSize: 30, marginBottom: 6 },
  roleTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: "#FFFFFF",
    marginBottom: 4,
  },
  roleDesc: { fontSize: 13, color: "rgba(255,255,255,0.75)" },
  arrow: {
    position: "absolute",
    right: 22,
    top: "50%",
    marginTop: -14,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "rgba(255,255,255,0.15)",
    alignItems: "center",
    justifyContent: "center",
  },
  arrowText: { color: "#fff", fontSize: 18, fontWeight: "bold" },
  footer: {
    marginTop: 40,
    fontSize: 12,
    color: "rgba(255,255,255,0.2)",
  },
});
