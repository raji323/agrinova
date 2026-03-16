import React from "react";
import {
  View, Text, TouchableOpacity, StyleSheet,
  StatusBar, ScrollView,
} from "react-native";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";

const STATS = [
  { label: "Listings", value: "12", icon: "📦" },
  { label: "Orders", value: "34", icon: "🛒" },
  { label: "Revenue", value: "₹18,240", icon: "💰" },
  { label: "Rating", value: "4.8 ⭐", icon: "🏆" },
];

const QUICK_ACTIONS = [
  { label: "Weather & AI", icon: "🌦", route: "/weather", color: ["#0369A1", "#0284C7"] },
  { label: "Crop Planner", icon: "🌱", route: "/crop-planner", color: ["#15803D", "#16A34A"] },
  { label: "My Listings", icon: "📦", route: "/farmer-listings", color: ["#92400E", "#B45309"] },
  { label: "Add Product", icon: "➕", route: "/add-product", color: ["#7E22CE", "#9333EA"] },
  { label: "My Orders", icon: "📋", route: "/farmer-orders", color: ["#B91C1C", "#DC2626"] },
  { label: "Analytics", icon: "📊", route: "/admin-panel", color: ["#374151", "#4B5563"] },
];

export default function HomeScreen() {
  const router = useRouter();

  return (
    <LinearGradient colors={["#0A1628", "#0F2D1F", "#0A1628"]} style={styles.gradient}>
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.scroll}>

        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good Morning 👋</Text>
            <Text style={styles.farmerName}>Farmer Dashboard</Text>
          </View>
          <TouchableOpacity style={styles.logoutBtn} onPress={() => router.replace("/")}>
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </View>

        {/* Stats Row */}
        <View style={styles.statsGrid}>
          {STATS.map((s) => (
            <View key={s.label} style={styles.statCard}>
              <Text style={styles.statIcon}>{s.icon}</Text>
              <Text style={styles.statValue}>{s.value}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>

        {/* Quick Actions */}
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.actionsGrid}>
          {QUICK_ACTIONS.map((a) => (
            <TouchableOpacity
              key={a.label}
              style={styles.actionCard}
              onPress={() => router.push(a.route as any)}
              activeOpacity={0.85}
            >
              <LinearGradient colors={a.color as [string, string]} style={styles.actionGradient}>
                <Text style={styles.actionIcon}>{a.icon}</Text>
                <Text style={styles.actionLabel}>{a.label}</Text>
              </LinearGradient>
            </TouchableOpacity>
          ))}
        </View>

        {/* Recent Orders */}
        <Text style={styles.sectionTitle}>Recent Activity</Text>
        {[
          { buyer: "Priya K.", product: "Tomatoes × 3kg", amount: "₹360", status: "Delivered", color: "#16A34A" },
          { buyer: "Rahul M.", product: "Basmati Rice × 5kg", amount: "₹1550", status: "Processing", color: "#D97706" },
          { buyer: "Meena S.", product: "Mango × 2kg", amount: "₹560", status: "Shipped", color: "#2563EB" },
        ].map((o, i) => (
          <View key={i} style={styles.orderRow}>
            <View style={styles.orderAvatarWrap}>
              <Text style={styles.orderAvatar}>{o.buyer[0]}</Text>
            </View>
            <View style={styles.orderInfo}>
              <Text style={styles.orderBuyer}>{o.buyer}</Text>
              <Text style={styles.orderProduct}>{o.product}</Text>
            </View>
            <View style={styles.orderRight}>
              <Text style={styles.orderAmount}>{o.amount}</Text>
              <View style={[styles.statusBadge, { backgroundColor: o.color + "22" }]}>
                <Text style={[styles.statusText, { color: o.color }]}>{o.status}</Text>
              </View>
            </View>
          </View>
        ))}

      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  scroll: { paddingHorizontal: 20, paddingBottom: 40 },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 62,
    paddingBottom: 24,
  },
  greeting: { fontSize: 14, color: "rgba(255,255,255,0.45)", fontWeight: "500" },
  farmerName: { fontSize: 26, fontWeight: "800", color: "#FFFFFF" },
  logoutBtn: {
    backgroundColor: "rgba(239,68,68,0.12)",
    borderWidth: 1,
    borderColor: "rgba(239,68,68,0.25)",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  logoutText: { color: "#F87171", fontSize: 13, fontWeight: "600" },

  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    marginBottom: 28,
  },
  statCard: {
    flex: 1,
    minWidth: "44%",
    backgroundColor: "rgba(255,255,255,0.06)",
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
    alignItems: "center",
  },
  statIcon: { fontSize: 26, marginBottom: 6 },
  statValue: { fontSize: 22, fontWeight: "800", color: "#FFFFFF" },
  statLabel: { fontSize: 12, color: "rgba(255,255,255,0.4)", marginTop: 2 },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 14,
    marginTop: 4,
  },

  actionsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    marginBottom: 28,
  },
  actionCard: {
    width: "30%",
    flex: 1,
    minWidth: "30%",
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  actionGradient: { padding: 18, alignItems: "center", borderRadius: 16 },
  actionIcon: { fontSize: 28, marginBottom: 8 },
  actionLabel: { fontSize: 12, color: "#FFFFFF", fontWeight: "700", textAlign: "center" },

  orderRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.05)",
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
  },
  orderAvatarWrap: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#16A34A",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  orderAvatar: { fontSize: 18, fontWeight: "800", color: "#FFFFFF" },
  orderInfo: { flex: 1 },
  orderBuyer: { fontSize: 15, fontWeight: "700", color: "#FFFFFF" },
  orderProduct: { fontSize: 12, color: "rgba(255,255,255,0.45)", marginTop: 2 },
  orderRight: { alignItems: "flex-end" },
  orderAmount: { fontSize: 15, fontWeight: "800", color: "#4ADE80", marginBottom: 4 },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 3, borderRadius: 20 },
  statusText: { fontSize: 11, fontWeight: "700" },
});
