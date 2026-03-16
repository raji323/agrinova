import React, { useState } from "react";
import {
  View, Text, TouchableOpacity, StyleSheet, FlatList,
  StatusBar, Alert, Switch,
} from "react-native";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";

interface Listing {
  id: string;
  name: string;
  price: string;
  category: string;
  quantity: string;
  unit: string;
  icon: string;
  active: boolean;
  orders: number;
  organic: boolean;
}

const SAMPLE_LISTINGS: Listing[] = [
  { id: "1", name: "Organic Tomatoes", price: "120", category: "Vegetables", quantity: "50", unit: "kg", icon: "🍅", active: true, orders: 8, organic: true },
  { id: "2", name: "Basmati Rice", price: "310", category: "Grains", quantity: "100", unit: "kg", icon: "🌾", active: true, orders: 14, organic: false },
  { id: "3", name: "Fresh Spinach", price: "40", category: "Vegetables", quantity: "20", unit: "kg", icon: "🥬", active: false, orders: 3, organic: true },
  { id: "4", name: "A2 Cow Milk", price: "70", category: "Dairy", quantity: "30", unit: "litre", icon: "🥛", active: true, orders: 22, organic: false },
];

export default function FarmerListingsScreen() {
  const router = useRouter();
  const [listings, setListings] = useState<Listing[]>(SAMPLE_LISTINGS);

  const toggleActive = (id: string) => {
    setListings((prev) =>
      prev.map((l) => (l.id === id ? { ...l, active: !l.active } : l))
    );
  };

  const handleDelete = (id: string, name: string) => {
    Alert.alert("Delete Listing", `Remove "${name}" from your store?`, [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete", style: "destructive",
        onPress: () => setListings((prev) => prev.filter((l) => l.id !== id)),
      },
    ]);
  };

  const renderItem = ({ item }: { item: Listing }) => (
    <View style={[styles.card, !item.active && styles.cardInactive]}>
      <View style={styles.cardTop}>
        <View style={styles.iconWrap}>
          <Text style={styles.icon}>{item.icon}</Text>
        </View>
        <View style={styles.info}>
          <Text style={styles.productName}>{item.name}</Text>
          <Text style={styles.meta}>
            {item.category}  ·  {item.quantity} {item.unit} available
          </Text>
          {item.organic && (
            <View style={styles.organicBadge}>
              <Text style={styles.organicText}>🌿 Organic</Text>
            </View>
          )}
        </View>
        <View style={styles.priceCol}>
          <Text style={styles.price}>₹{item.price}</Text>
          <Text style={styles.perUnit}>/{item.unit}</Text>
        </View>
      </View>

      <View style={styles.cardBottom}>
        <View style={styles.ordersBadge}>
          <Text style={styles.ordersText}>📦 {item.orders} orders</Text>
        </View>
        <View style={styles.actions}>
          <Switch
            value={item.active}
            onValueChange={() => toggleActive(item.id)}
            trackColor={{ false: "rgba(255,255,255,0.1)", true: "#16A34A" }}
            thumbColor={item.active ? "#fff" : "rgba(255,255,255,0.4)"}
            style={{ transform: [{ scaleX: 0.85 }, { scaleY: 0.85 }] }}
          />
          <Text style={[styles.statusText, { color: item.active ? "#4ADE80" : "rgba(255,255,255,0.3)" }]}>
            {item.active ? "Live" : "Paused"}
          </Text>
          <TouchableOpacity
            onPress={() => handleDelete(item.id, item.name)}
            style={styles.deleteBtn}
          >
            <Text style={styles.deleteIcon}>🗑️</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <LinearGradient colors={["#0A1628", "#0F2D1F", "#0A1628"]} style={styles.gradient}>
      <StatusBar barStyle="light-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.replace("/home")}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Listings</Text>
        <TouchableOpacity
          style={styles.addBtn}
          onPress={() => router.push("/add-product")}
        >
          <Text style={styles.addBtnText}>+ Add</Text>
        </TouchableOpacity>
      </View>

      {/* Summary Row */}
      <View style={styles.summary}>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryValue}>{listings.length}</Text>
          <Text style={styles.summaryLabel}>Total</Text>
        </View>
        <View style={styles.summaryCard}>
          <Text style={[styles.summaryValue, { color: "#4ADE80" }]}>
            {listings.filter((l) => l.active).length}
          </Text>
          <Text style={styles.summaryLabel}>Live</Text>
        </View>
        <View style={styles.summaryCard}>
          <Text style={[styles.summaryValue, { color: "#FBBF24" }]}>
            {listings.filter((l) => !l.active).length}
          </Text>
          <Text style={styles.summaryLabel}>Paused</Text>
        </View>
        <View style={styles.summaryCard}>
          <Text style={[styles.summaryValue, { color: "#60A5FA" }]}>
            {listings.reduce((s, l) => s + l.orders, 0)}
          </Text>
          <Text style={styles.summaryLabel}>Orders</Text>
        </View>
      </View>

      <FlatList
        data={listings}
        keyExtractor={(l) => l.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>📦</Text>
            <Text style={styles.emptyText}>No listings yet</Text>
            <TouchableOpacity
              style={styles.emptyBtn}
              onPress={() => router.push("/add-product")}
            >
              <Text style={styles.emptyBtnText}>Add Your First Product</Text>
            </TouchableOpacity>
          </View>
        }
      />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: { flex: 1 },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 60,
    paddingBottom: 16,
    paddingHorizontal: 20,
  },
  backText: { color: "rgba(255,255,255,0.5)", fontSize: 15 },
  headerTitle: { fontSize: 20, fontWeight: "800", color: "#FFFFFF" },
  addBtn: {
    backgroundColor: "#16A34A",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 10,
  },
  addBtnText: { color: "#FFFFFF", fontWeight: "700", fontSize: 14 },

  summary: {
    flexDirection: "row",
    paddingHorizontal: 20,
    gap: 10,
    marginBottom: 16,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: "rgba(255,255,255,0.06)",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
    alignItems: "center",
    paddingVertical: 12,
  },
  summaryValue: { fontSize: 20, fontWeight: "800", color: "#FFFFFF" },
  summaryLabel: { fontSize: 11, color: "rgba(255,255,255,0.4)", marginTop: 2 },

  list: { paddingHorizontal: 20, paddingBottom: 40 },

  card: {
    backgroundColor: "rgba(255,255,255,0.07)",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
    padding: 16,
    marginBottom: 12,
  },
  cardInactive: { opacity: 0.55 },
  cardTop: { flexDirection: "row", alignItems: "flex-start", marginBottom: 12 },
  iconWrap: {
    width: 50,
    height: 50,
    borderRadius: 14,
    backgroundColor: "rgba(255,255,255,0.08)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  icon: { fontSize: 28 },
  info: { flex: 1 },
  productName: { fontSize: 16, fontWeight: "700", color: "#FFFFFF" },
  meta: { fontSize: 12, color: "rgba(255,255,255,0.4)", marginTop: 2 },
  organicBadge: {
    backgroundColor: "rgba(22,163,74,0.2)",
    borderRadius: 20,
    paddingHorizontal: 8,
    paddingVertical: 2,
    alignSelf: "flex-start",
    marginTop: 6,
  },
  organicText: { fontSize: 11, color: "#4ADE80", fontWeight: "600" },
  priceCol: { alignItems: "flex-end" },
  price: { fontSize: 18, fontWeight: "800", color: "#4ADE80" },
  perUnit: { fontSize: 11, color: "rgba(255,255,255,0.35)", marginTop: 2 },

  cardBottom: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.07)",
    paddingTop: 10,
  },
  ordersBadge: {
    backgroundColor: "rgba(96,165,250,0.12)",
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  ordersText: { fontSize: 12, color: "#60A5FA", fontWeight: "600" },
  actions: { flexDirection: "row", alignItems: "center", gap: 8 },
  statusText: { fontSize: 12, fontWeight: "600" },
  deleteBtn: { padding: 4 },
  deleteIcon: { fontSize: 18 },

  empty: { alignItems: "center", paddingTop: 80 },
  emptyIcon: { fontSize: 50, marginBottom: 12 },
  emptyText: { color: "rgba(255,255,255,0.4)", fontSize: 18, fontWeight: "600", marginBottom: 20 },
  emptyBtn: {
    backgroundColor: "#16A34A",
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 12,
  },
  emptyBtnText: { color: "#fff", fontWeight: "700", fontSize: 15 },
});
