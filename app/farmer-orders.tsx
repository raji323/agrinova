import React, { useState } from "react";
import {
  View, Text, TouchableOpacity, StyleSheet, FlatList,
  StatusBar, Alert,
} from "react-native";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";

type OrderStatus = "New" | "Processing" | "Shipped" | "Delivered" | "Cancelled";

interface FarmerOrder {
  id: string;
  buyer: string;
  buyerPhone: string;
  product: string;
  qty: string;
  amount: string;
  status: OrderStatus;
  date: string;
  address: string;
  icon: string;
}

const STATUS_COLORS: Record<OrderStatus, string> = {
  New: "#F59E0B",
  Processing: "#3B82F6",
  Shipped: "#8B5CF6",
  Delivered: "#16A34A",
  Cancelled: "#EF4444",
};

const SAMPLE_ORDERS: FarmerOrder[] = [
  { id: "ORD001", buyer: "Priya Kapoor", buyerPhone: "+91 98765 43210", product: "Organic Tomatoes", qty: "3 kg", amount: "₹360", status: "New", date: "16 Mar 2026", address: "12 MG Road, Pune 411001", icon: "🍅" },
  { id: "ORD002", buyer: "Rahul Mehta", buyerPhone: "+91 87654 32109", product: "Basmati Rice", qty: "5 kg", amount: "₹1,550", status: "Processing", date: "15 Mar 2026", address: "34 Laxmi Nagar, Delhi 110091", icon: "🌾" },
  { id: "ORD003", buyer: "Meena Sharma", buyerPhone: "+91 76543 21098", product: "A2 Cow Milk", qty: "4 L", amount: "₹280", status: "Shipped", date: "14 Mar 2026", address: "78 Anna Salai, Chennai 600002", icon: "🥛" },
  { id: "ORD004", buyer: "Vikram Singh", buyerPhone: "+91 65432 10987", product: "Organic Tomatoes", qty: "5 kg", amount: "₹600", status: "Delivered", date: "13 Mar 2026", address: "56 Gandhi Road, Ahmedabad 380009", icon: "🍅" },
];

const STATUS_FLOW: Record<OrderStatus, OrderStatus | null> = {
  New: "Processing",
  Processing: "Shipped",
  Shipped: "Delivered",
  Delivered: null,
  Cancelled: null,
};

export default function FarmerOrdersScreen() {
  const router = useRouter();
  const [orders, setOrders] = useState<FarmerOrder[]>(SAMPLE_ORDERS);
  const [filter, setFilter] = useState<OrderStatus | "All">("All");

  const filtered = filter === "All" ? orders : orders.filter((o) => o.status === filter);

  const advanceStatus = (id: string, current: OrderStatus) => {
    const next = STATUS_FLOW[current];
    if (!next) return;
    setOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, status: next } : o))
    );
  };

  const cancelOrder = (id: string) => {
    Alert.alert("Cancel Order", "Are you sure you want to cancel this order?", [
      { text: "No", style: "cancel" },
      {
        text: "Cancel Order", style: "destructive",
        onPress: () =>
          setOrders((prev) =>
            prev.map((o) => (o.id === id ? { ...o, status: "Cancelled" } : o))
          ),
      },
    ]);
  };

  const FILTERS: Array<OrderStatus | "All"> = ["All", "New", "Processing", "Shipped", "Delivered", "Cancelled"];

  const renderOrder = ({ item }: { item: FarmerOrder }) => {
    const color = STATUS_COLORS[item.status];
    const next = STATUS_FLOW[item.status];
    return (
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <View style={styles.iconWrap}>
            <Text style={styles.icon}>{item.icon}</Text>
          </View>
          <View style={styles.orderMeta}>
            <Text style={styles.orderId}>{item.id}</Text>
            <Text style={styles.orderDate}>{item.date}</Text>
          </View>
          <View style={[styles.statusBadge, { backgroundColor: color + "22", borderColor: color + "44" }]}>
            <Text style={[styles.statusText, { color }]}>{item.status}</Text>
          </View>
        </View>

        <View style={styles.divider} />

        <Text style={styles.productLabel}>{item.product} · {item.qty}</Text>
        <Text style={styles.buyerName}>👤 {item.buyer}</Text>
        <Text style={styles.buyerPhone}>📞 {item.buyerPhone}</Text>
        <Text style={styles.address}>📍 {item.address}</Text>

        <View style={styles.cardFooter}>
          <Text style={styles.amount}>{item.amount}</Text>
          <View style={styles.footerBtns}>
            {item.status !== "Delivered" && item.status !== "Cancelled" && (
              <TouchableOpacity
                style={styles.cancelBtn}
                onPress={() => cancelOrder(item.id)}
              >
                <Text style={styles.cancelBtnText}>Cancel</Text>
              </TouchableOpacity>
            )}
            {next && (
              <TouchableOpacity
                style={[styles.advanceBtn, { backgroundColor: STATUS_COLORS[next] }]}
                onPress={() => advanceStatus(item.id, item.status)}
              >
                <Text style={styles.advanceBtnText}>Mark {next}</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </View>
    );
  };

  const newCount = orders.filter((o) => o.status === "New").length;

  return (
    <LinearGradient colors={["#0A1628", "#0F2D1F", "#0A1628"]} style={styles.gradient}>
      <StatusBar barStyle="light-content" />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.replace("/home")}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <View>
          <Text style={styles.headerTitle}>Orders</Text>
          {newCount > 0 && (
            <Text style={styles.newAlert}>🔔 {newCount} new order{newCount > 1 ? "s" : ""}!</Text>
          )}
        </View>
        <Text style={styles.totalCount}>{orders.length} total</Text>
      </View>

      {/* Filter chips */}
      <View style={styles.filterRow}>
        <FlatList
          data={FILTERS}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(f) => f}
          contentContainerStyle={{ paddingHorizontal: 20, paddingVertical: 8 }}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[styles.filterChip, filter === item && styles.filterChipActive]}
              onPress={() => setFilter(item)}
            >
              <Text style={[styles.filterText, filter === item && styles.filterTextActive]}>
                {item}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(o) => o.id}
        renderItem={renderOrder}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No {filter === "All" ? "" : filter.toLowerCase()} orders.</Text>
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
    paddingBottom: 8,
    paddingHorizontal: 20,
  },
  backText: { color: "rgba(255,255,255,0.5)", fontSize: 15 },
  headerTitle: { fontSize: 20, fontWeight: "800", color: "#FFFFFF", textAlign: "center" },
  newAlert: { fontSize: 12, color: "#FBBF24", textAlign: "center", marginTop: 2 },
  totalCount: { color: "rgba(255,255,255,0.4)", fontSize: 14 },

  filterRow: { marginBottom: 4 },
  filterChip: {
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.15)",
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 7,
    marginRight: 8,
    backgroundColor: "rgba(255,255,255,0.05)",
  },
  filterChipActive: { backgroundColor: "#16A34A", borderColor: "#16A34A" },
  filterText: { color: "rgba(255,255,255,0.5)", fontSize: 13, fontWeight: "600" },
  filterTextActive: { color: "#FFFFFF" },

  list: { paddingHorizontal: 20, paddingBottom: 40 },
  card: {
    backgroundColor: "rgba(255,255,255,0.07)",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
    padding: 16,
    marginBottom: 14,
  },
  cardHeader: { flexDirection: "row", alignItems: "center", marginBottom: 12 },
  iconWrap: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: "rgba(255,255,255,0.08)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  icon: { fontSize: 24 },
  orderMeta: { flex: 1 },
  orderId: { fontSize: 13, fontWeight: "700", color: "#FFFFFF" },
  orderDate: { fontSize: 11, color: "rgba(255,255,255,0.35)", marginTop: 2 },
  statusBadge: {
    borderRadius: 20,
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  statusText: { fontSize: 12, fontWeight: "700" },
  divider: { height: 1, backgroundColor: "rgba(255,255,255,0.07)", marginBottom: 12 },
  productLabel: { fontSize: 15, fontWeight: "700", color: "#FFFFFF", marginBottom: 6 },
  buyerName: { fontSize: 13, color: "rgba(255,255,255,0.6)", marginBottom: 3 },
  buyerPhone: { fontSize: 13, color: "rgba(255,255,255,0.4)", marginBottom: 3 },
  address: { fontSize: 12, color: "rgba(255,255,255,0.35)", marginBottom: 14 },
  cardFooter: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  amount: { fontSize: 20, fontWeight: "800", color: "#4ADE80" },
  footerBtns: { flexDirection: "row", gap: 8 },
  cancelBtn: {
    borderWidth: 1,
    borderColor: "rgba(239,68,68,0.4)",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  cancelBtnText: { color: "#F87171", fontWeight: "600", fontSize: 13 },
  advanceBtn: {
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  advanceBtnText: { color: "#fff", fontWeight: "700", fontSize: 13 },
  emptyText: { textAlign: "center", color: "rgba(255,255,255,0.3)", marginTop: 60, fontSize: 16 },
});
