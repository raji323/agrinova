import React, { useState } from "react";
import {
  View, Text, TouchableOpacity, StyleSheet, FlatList, StatusBar,
} from "react-native";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";

type OrderStatus = "Processing" | "Shipped" | "Delivered" | "Cancelled";

interface BuyerOrder {
  id: string;
  items: string;
  farmer: string;
  amount: string;
  status: OrderStatus;
  date: string;
  icon: string;
  deliveryDate?: string;
}

const STATUS_COLORS: Record<OrderStatus, string> = {
  Processing: "#3B82F6",
  Shipped: "#8B5CF6",
  Delivered: "#16A34A",
  Cancelled: "#EF4444",
};

const STATUS_ICONS: Record<OrderStatus, string> = {
  Processing: "⚙️",
  Shipped: "🚚",
  Delivered: "✅",
  Cancelled: "❌",
};

const SAMPLE_ORDERS: BuyerOrder[] = [
  {
    id: "AGR52381", items: "Organic Tomatoes × 3 kg, A2 Cow Milk × 2 L",
    farmer: "Ravi's Farm & Gir Goshala", amount: "₹500", status: "Shipped",
    date: "15 Mar 2026", deliveryDate: "17 Mar 2026", icon: "🍅",
  },
  {
    id: "AGR44210", items: "Alphonso Mango × 2 kg",
    farmer: "Devgad Orchard", amount: "₹560", status: "Delivered",
    date: "10 Mar 2026", deliveryDate: "12 Mar 2026", icon: "🥭",
  },
  {
    id: "AGR39102", items: "Basmati Rice × 5 kg",
    farmer: "Green Valley", amount: "₹1,550", status: "Processing",
    date: "16 Mar 2026", icon: "🌾",
  },
  {
    id: "AGR28754", items: "Farm Fresh Eggs × 2 dozen",
    farmer: "Sunny Poultry", amount: "₹180", status: "Cancelled",
    date: "8 Mar 2026", icon: "🥚",
  },
];

const STEPS: OrderStatus[] = ["Processing", "Shipped", "Delivered"];

function StatusStepper({ status }: { status: OrderStatus }) {
  if (status === "Cancelled") return null;
  const currentIdx = STEPS.indexOf(status);
  return (
    <View style={styles.stepper}>
      {STEPS.map((step, idx) => (
        <View key={step} style={styles.stepItem}>
          <View style={[styles.stepDot, idx <= currentIdx && { backgroundColor: STATUS_COLORS[step] }]}>
            {idx <= currentIdx && <Text style={styles.stepCheck}>✓</Text>}
          </View>
          <Text style={[styles.stepLabel, idx <= currentIdx && { color: "#FFFFFF" }]}>{step}</Text>
          {idx < STEPS.length - 1 && (
            <View style={[styles.stepLine, idx < currentIdx && { backgroundColor: "#16A34A" }]} />
          )}
        </View>
      ))}
    </View>
  );
}

export default function BuyerOrdersScreen() {
  const router = useRouter();
  const [filter, setFilter] = useState<OrderStatus | "All">("All");

  const FILTERS: Array<OrderStatus | "All"> = ["All", "Processing", "Shipped", "Delivered", "Cancelled"];
  const filtered = filter === "All" ? SAMPLE_ORDERS : SAMPLE_ORDERS.filter((o) => o.status === filter);

  const renderOrder = ({ item }: { item: BuyerOrder }) => {
    const color = STATUS_COLORS[item.status];
    return (
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <View style={styles.iconWrap}>
            <Text style={styles.icon}>{item.icon}</Text>
          </View>
          <View style={styles.orderMeta}>
            <Text style={styles.orderId}>#{item.id}</Text>
            <Text style={styles.orderDate}>Ordered {item.date}</Text>
          </View>
          <View style={[styles.statusBadge, { backgroundColor: color + "22", borderColor: color + "44" }]}>
            <Text style={{ fontSize: 12 }}>{STATUS_ICONS[item.status]}</Text>
            <Text style={[styles.statusText, { color }]}>{item.status}</Text>
          </View>
        </View>

        <View style={styles.divider} />

        <Text style={styles.itemsText} numberOfLines={2}>{item.items}</Text>
        <Text style={styles.farmerText}>from {item.farmer}</Text>

        {item.deliveryDate && item.status !== "Cancelled" && (
          <Text style={styles.deliveryText}>
            {item.status === "Delivered" ? "✅ Delivered on" : "🚚 Expected by"} {item.deliveryDate}
          </Text>
        )}

        <StatusStepper status={item.status} />

        <View style={styles.cardFooter}>
          <Text style={styles.amount}>{item.amount}</Text>
          {item.status === "Delivered" && (
            <TouchableOpacity style={styles.reorderBtn}>
              <Text style={styles.reorderText}>🔁 Reorder</Text>
            </TouchableOpacity>
          )}
          {item.status === "Processing" && (
            <TouchableOpacity style={styles.cancelBtn}>
              <Text style={styles.cancelText}>Cancel Order</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    );
  };

  return (
    <LinearGradient colors={["#0A1628", "#0F2D1F", "#0A1628"]} style={styles.gradient}>
      <StatusBar barStyle="light-content" />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Orders</Text>
        <Text style={styles.countText}>{SAMPLE_ORDERS.length} orders</Text>
      </View>

      {/* Filter Row */}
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

      <FlatList
        data={filtered}
        keyExtractor={(o) => o.id}
        renderItem={renderOrder}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No {filter.toLowerCase()} orders.</Text>
        }
      />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  header: {
    flexDirection: "row", alignItems: "center", justifyContent: "space-between",
    paddingTop: 60, paddingBottom: 8, paddingHorizontal: 20,
  },
  backText: { color: "rgba(255,255,255,0.5)", fontSize: 15 },
  headerTitle: { fontSize: 20, fontWeight: "800", color: "#FFFFFF" },
  countText: { color: "rgba(255,255,255,0.35)", fontSize: 14 },

  filterChip: {
    borderWidth: 1, borderColor: "rgba(255,255,255,0.15)",
    borderRadius: 20, paddingHorizontal: 14, paddingVertical: 7,
    marginRight: 8, backgroundColor: "rgba(255,255,255,0.05)",
  },
  filterChipActive: { backgroundColor: "#16A34A", borderColor: "#16A34A" },
  filterText: { color: "rgba(255,255,255,0.5)", fontSize: 13, fontWeight: "600" },
  filterTextActive: { color: "#FFFFFF" },

  list: { paddingHorizontal: 20, paddingBottom: 40 },

  card: {
    backgroundColor: "rgba(255,255,255,0.07)", borderRadius: 16,
    borderWidth: 1, borderColor: "rgba(255,255,255,0.1)",
    padding: 16, marginBottom: 14,
  },
  cardHeader: { flexDirection: "row", alignItems: "center", marginBottom: 12 },
  iconWrap: {
    width: 42, height: 42, borderRadius: 12,
    backgroundColor: "rgba(255,255,255,0.08)",
    alignItems: "center", justifyContent: "center", marginRight: 12,
  },
  icon: { fontSize: 24 },
  orderMeta: { flex: 1 },
  orderId: { fontSize: 13, fontWeight: "700", color: "#FFFFFF" },
  orderDate: { fontSize: 11, color: "rgba(255,255,255,0.35)", marginTop: 2 },
  statusBadge: {
    flexDirection: "row", alignItems: "center", gap: 4,
    borderRadius: 20, borderWidth: 1,
    paddingHorizontal: 10, paddingVertical: 4,
  },
  statusText: { fontSize: 12, fontWeight: "700" },
  divider: { height: 1, backgroundColor: "rgba(255,255,255,0.07)", marginBottom: 10 },
  itemsText: { fontSize: 14, fontWeight: "700", color: "#FFFFFF", marginBottom: 4 },
  farmerText: { fontSize: 12, color: "rgba(255,255,255,0.4)", marginBottom: 6 },
  deliveryText: { fontSize: 12, color: "#FBBF24", marginBottom: 10 },

  stepper: { flexDirection: "row", alignItems: "center", marginVertical: 12 },
  stepItem: { flex: 1, alignItems: "center", position: "relative" },
  stepDot: {
    width: 24, height: 24, borderRadius: 12,
    backgroundColor: "rgba(255,255,255,0.1)",
    alignItems: "center", justifyContent: "center",
    marginBottom: 4,
  },
  stepCheck: { color: "#fff", fontSize: 12, fontWeight: "800" },
  stepLabel: { fontSize: 10, color: "rgba(255,255,255,0.3)", fontWeight: "600" },
  stepLine: {
    position: "absolute", top: 12, right: "-50%",
    width: "100%", height: 2,
    backgroundColor: "rgba(255,255,255,0.1)",
    zIndex: -1,
  },

  cardFooter: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 8 },
  amount: { fontSize: 20, fontWeight: "800", color: "#4ADE80" },
  reorderBtn: {
    backgroundColor: "rgba(22,163,74,0.2)", borderRadius: 10,
    borderWidth: 1, borderColor: "rgba(74,222,128,0.3)",
    paddingHorizontal: 14, paddingVertical: 7,
  },
  reorderText: { color: "#4ADE80", fontWeight: "700", fontSize: 13 },
  cancelBtn: {
    borderWidth: 1, borderColor: "rgba(239,68,68,0.3)", borderRadius: 10,
    paddingHorizontal: 14, paddingVertical: 7,
  },
  cancelText: { color: "#F87171", fontWeight: "600", fontSize: 13 },
  emptyText: { textAlign: "center", color: "rgba(255,255,255,0.3)", marginTop: 60, fontSize: 16 },
});
