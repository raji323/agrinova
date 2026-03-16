import React, { useEffect, useRef } from "react";
import {
  View, Text, TouchableOpacity, StyleSheet, StatusBar, Animated,
} from "react-native";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";

export default function OrderSuccessScreen() {
  const router = useRouter();
  const scale = useRef(new Animated.Value(0)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.spring(scale, { toValue: 1, useNativeDriver: true, tension: 60, friction: 6 }),
      Animated.timing(opacity, { toValue: 1, duration: 400, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <LinearGradient colors={["#0A1628", "#0F2D1F", "#0A1628"]} style={styles.gradient}>
      <StatusBar barStyle="light-content" />
      <View style={styles.container}>

        {/* Success Animation */}
        <Animated.View style={[styles.iconCircle, { transform: [{ scale }] }]}>
          <LinearGradient colors={["#16A34A", "#15803D"]} style={styles.iconGradient}>
            <Text style={styles.icon}>✓</Text>
          </LinearGradient>
        </Animated.View>

        <Animated.View style={{ opacity }}>
          <Text style={styles.title}>Order Placed!</Text>
          <Text style={styles.subtitle}>
            Your order has been confirmed and sent directly to the farmer. You'll receive updates shortly.
          </Text>

          <View style={styles.infoCard}>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Order ID</Text>
              <Text style={styles.infoValue}>#AGR{Math.floor(Math.random() * 90000) + 10000}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Expected Delivery</Text>
              <Text style={styles.infoValue}>2–3 Business Days</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Payment</Text>
              <Text style={[styles.infoValue, { color: "#4ADE80" }]}>Confirmed ✓</Text>
            </View>
          </View>

          <View style={styles.noteCard}>
            <Text style={styles.noteText}>
              🌿 Your purchase directly supports Indian farmers and promotes sustainable agriculture.
            </Text>
          </View>

          <TouchableOpacity
            style={styles.trackBtn}
            onPress={() => router.replace("/buyer-orders")}
          >
            <LinearGradient colors={["#16A34A", "#15803D"]} style={styles.trackGradient}>
              <Text style={styles.trackBtnText}>Track My Order</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.shopMoreBtn}
            onPress={() => router.replace("/buyer-dashboard")}
          >
            <Text style={styles.shopMoreText}>Continue Shopping</Text>
          </TouchableOpacity>
        </Animated.View>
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
    paddingHorizontal: 28,
  },
  iconCircle: {
    width: 100, height: 100, borderRadius: 50,
    marginBottom: 28,
    shadowColor: "#16A34A",
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 12,
  },
  iconGradient: {
    width: 100, height: 100, borderRadius: 50,
    alignItems: "center", justifyContent: "center",
  },
  icon: { fontSize: 48, color: "#FFFFFF", fontWeight: "900" },
  title: {
    fontSize: 32, fontWeight: "800", color: "#FFFFFF",
    textAlign: "center", marginBottom: 12,
  },
  subtitle: {
    fontSize: 15, color: "rgba(255,255,255,0.5)",
    textAlign: "center", lineHeight: 22, marginBottom: 28,
  },
  infoCard: {
    backgroundColor: "rgba(255,255,255,0.06)",
    borderRadius: 16, borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
    padding: 16, marginBottom: 16, width: "100%",
  },
  infoRow: {
    flexDirection: "row", justifyContent: "space-between",
    paddingVertical: 10,
    borderBottomWidth: 1, borderBottomColor: "rgba(255,255,255,0.06)",
  },
  infoLabel: { fontSize: 13, color: "rgba(255,255,255,0.4)", fontWeight: "500" },
  infoValue: { fontSize: 13, color: "#FFFFFF", fontWeight: "700" },
  noteCard: {
    backgroundColor: "rgba(22,163,74,0.1)",
    borderRadius: 12, borderWidth: 1,
    borderColor: "rgba(74,222,128,0.2)",
    padding: 14, marginBottom: 24, width: "100%",
  },
  noteText: { fontSize: 13, color: "rgba(255,255,255,0.55)", lineHeight: 20, textAlign: "center" },
  trackBtn: { borderRadius: 14, overflow: "hidden", marginBottom: 12, width: "100%" },
  trackGradient: { paddingVertical: 16, alignItems: "center" },
  trackBtnText: { color: "#FFFFFF", fontSize: 16, fontWeight: "800" },
  shopMoreBtn: {
    paddingVertical: 14, width: "100%", alignItems: "center",
    borderWidth: 1, borderColor: "rgba(255,255,255,0.15)", borderRadius: 14,
  },
  shopMoreText: { color: "rgba(255,255,255,0.6)", fontSize: 15, fontWeight: "600" },
});
