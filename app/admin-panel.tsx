import React, { useState } from "react";
import {
  View, Text, TouchableOpacity, StyleSheet,
  ScrollView, StatusBar,
} from "react-native";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";

const STATS = [
  { label: "Total Farmers", value: "142", icon: "👨‍🌾", color: "#16A34A" },
  { label: "Total Buyers", value: "890", icon: "🛒", color: "#2563EB" },
  { label: "Active Listings", value: "1,240", icon: "📦", color: "#9333EA" },
  { label: "Disputes", value: "7", icon: "⚠️", color: "#EF4444" },
];

const RECENT_TXN = [
  { id: "TXN001", buyer: "Priya K.", farmer: "Ravi's Farm", amount: "₹360", status: "Success", date: "16 Mar" },
  { id: "TXN002", buyer: "Rahul M.", farmer: "Green Valley", amount: "₹1,550", status: "Pending", date: "15 Mar" },
  { id: "TXN003", buyer: "Meena S.", farmer: "Gir Goshala", amount: "₹280", status: "Success", date: "15 Mar" },
  { id: "TXN004", buyer: "Vikram S.", farmer: "Devgad Orchard", amount: "₹840", status: "Failed", date: "14 Mar" },
];

const STATUS_COLOR: Record<string, string> = {
  Success: "#16A34A",
  Pending: "#D97706",
  Failed: "#EF4444",
};

const QUICK_ACTIONS = [
  { icon: "👨‍🌾", title: "Approve New Farmers", subtitle: "4 pending applications", color: "#16A34A" },
  { icon: "📦", title: "Manage Listings", subtitle: "Monitor & moderate products", color: "#9333EA" },
  { icon: "🏷", title: "Monitor Transactions", subtitle: "View payment histories & disputes", color: "#2563EB" },
  { icon: "📊", title: "Platform Reports", subtitle: "Revenue & growth analytics", color: "#D97706" },
  { icon: "🔔", title: "Notifications", subtitle: "Send alerts to users", color: "#0891B2" },
  { icon: "⚙️", title: "Settings", subtitle: "Platform configuration", color: "#4B5563" },
];

export default function AdminPanelScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"overview" | "transactions" | "actions">("overview");

  return (
    <LinearGradient colors={["#0A1628", "#0F172A", "#0A1628"]} style={styles.gradient}>
      <StatusBar barStyle="light-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.replace("/home")} style={styles.backBtn}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerBrand}>AgriNova</Text>
          <Text style={styles.headerTitle}>Admin Panel ⚙️</Text>
        </View>
        <TouchableOpacity onPress={() => router.replace("/")} style={styles.logoutBtn}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      {/* Platform Revenue Banner */}
      <LinearGradient
        colors={["#15803D", "#16A34A"]}
        style={styles.revenueBanner}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
      >
        <View>
          <Text style={styles.revenueLabel}>Platform Revenue · March 2026</Text>
          <Text style={styles.revenueValue}>₹14,52,080</Text>
        </View>
        <View style={styles.revenueRight}>
          <Text style={styles.revenueGrowth}>↑ 18.4%</Text>
          <Text style={styles.revenueGrowthLabel}>vs last month</Text>
        </View>
      </LinearGradient>

      {/* Tabs */}
      <View style={styles.tabRow}>
        {(["overview", "transactions", "actions"] as const).map((t) => (
          <TouchableOpacity
            key={t}
            style={[styles.tab, activeTab === t && styles.tabActive]}
            onPress={() => setActiveTab(t)}
          >
            <Text style={[styles.tabText, activeTab === t && styles.tabTextActive]}>
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        {activeTab === "overview" && (
          <>
            {/* Stats Grid */}
            <View style={styles.statsGrid}>
              {STATS.map((s) => (
                <View key={s.label} style={styles.statCard}>
                  <Text style={styles.statIcon}>{s.icon}</Text>
                  <Text style={[styles.statValue, { color: s.color }]}>{s.value}</Text>
                  <Text style={styles.statLabel}>{s.label}</Text>
                </View>
              ))}
            </View>

            {/* Pending Approvals Alert */}
            <View style={styles.alertCard}>
              <Text style={styles.alertIcon}>🔔</Text>
              <View style={styles.alertInfo}>
                <Text style={styles.alertTitle}>4 Farmer Applications Pending</Text>
                <Text style={styles.alertSub}>Review and approve new farmers waiting to list products</Text>
              </View>
              <TouchableOpacity style={styles.alertBtn}>
                <Text style={styles.alertBtnText}>Review</Text>
              </TouchableOpacity>
            </View>

            {/* Recent Transactions preview */}
            <Text style={styles.sectionTitle}>Recent Transactions</Text>
            {RECENT_TXN.slice(0, 3).map((t) => (
              <View key={t.id} style={styles.txnRow}>
                <View style={styles.txnLeft}>
                  <Text style={styles.txnId}>{t.id}</Text>
                  <Text style={styles.txnMeta}>{t.buyer} → {t.farmer}</Text>
                </View>
                <View style={styles.txnRight}>
                  <Text style={styles.txnAmount}>{t.amount}</Text>
                  <View style={[styles.statusPill, { backgroundColor: STATUS_COLOR[t.status] + "22" }]}>
                    <Text style={[styles.statusText, { color: STATUS_COLOR[t.status] }]}>{t.status}</Text>
                  </View>
                </View>
              </View>
            ))}
          </>
        )}

        {activeTab === "transactions" && (
          <>
            <Text style={styles.sectionTitle}>All Transactions</Text>
            {RECENT_TXN.map((t) => (
              <View key={t.id} style={styles.txnRowFull}>
                <View style={[styles.txnDot, { backgroundColor: STATUS_COLOR[t.status] }]} />
                <View style={styles.txnLeft}>
                  <Text style={styles.txnId}>{t.id} · {t.date}</Text>
                  <Text style={styles.txnMeta}>{t.buyer} → {t.farmer}</Text>
                </View>
                <View style={styles.txnRight}>
                  <Text style={styles.txnAmount}>{t.amount}</Text>
                  <View style={[styles.statusPill, { backgroundColor: STATUS_COLOR[t.status] + "22" }]}>
                    <Text style={[styles.statusText, { color: STATUS_COLOR[t.status] }]}>{t.status}</Text>
                  </View>
                </View>
              </View>
            ))}
          </>
        )}

        {activeTab === "actions" && (
          <>
            <Text style={styles.sectionTitle}>Admin Actions</Text>
            {QUICK_ACTIONS.map((a) => (
              <TouchableOpacity key={a.title} style={styles.actionCard} activeOpacity={0.75}>
                <View style={[styles.actionIconWrap, { backgroundColor: a.color + "22" }]}>
                  <Text style={styles.actionIcon}>{a.icon}</Text>
                </View>
                <View style={styles.actionInfo}>
                  <Text style={styles.actionTitle}>{a.title}</Text>
                  <Text style={styles.actionSub}>{a.subtitle}</Text>
                </View>
                <Text style={styles.actionArrow}>›</Text>
              </TouchableOpacity>
            ))}
          </>
        )}

      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: { flex: 1 },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 58,
    paddingBottom: 12,
    paddingHorizontal: 20,
  },
  backBtn: {
    width: 38, height: 38, borderRadius: 19,
    backgroundColor: "rgba(255,255,255,0.1)",
    alignItems: "center", justifyContent: "center",
  },
  backText: { color: "#FFFFFF", fontSize: 22, fontWeight: "bold", lineHeight: 26 },
  headerCenter: { alignItems: "center" },
  headerBrand: { fontSize: 11, color: "#4ADE80", fontWeight: "700", letterSpacing: 2, textTransform: "uppercase" },
  headerTitle: { fontSize: 18, fontWeight: "800", color: "#FFFFFF" },
  logoutBtn: {
    backgroundColor: "rgba(239,68,68,0.12)",
    borderWidth: 1, borderColor: "rgba(239,68,68,0.25)",
    borderRadius: 10, paddingHorizontal: 12, paddingVertical: 6,
  },
  logoutText: { color: "#F87171", fontSize: 13, fontWeight: "600" },

  revenueBanner: {
    marginHorizontal: 20, borderRadius: 16, padding: 18,
    flexDirection: "row", justifyContent: "space-between", alignItems: "center",
    marginBottom: 16,
  },
  revenueLabel: { fontSize: 12, color: "rgba(255,255,255,0.7)", marginBottom: 4 },
  revenueValue: { fontSize: 26, fontWeight: "800", color: "#FFFFFF" },
  revenueRight: { alignItems: "flex-end" },
  revenueGrowth: { fontSize: 22, fontWeight: "800", color: "#FFFFFF" },
  revenueGrowthLabel: { fontSize: 11, color: "rgba(255,255,255,0.65)", marginTop: 2 },

  tabRow: {
    flexDirection: "row", marginHorizontal: 20, marginBottom: 16,
    backgroundColor: "rgba(255,255,255,0.06)",
    borderRadius: 12, borderWidth: 1, borderColor: "rgba(255,255,255,0.1)",
    overflow: "hidden",
  },
  tab: { flex: 1, paddingVertical: 10, alignItems: "center" },
  tabActive: { backgroundColor: "#16A34A" },
  tabText: { fontSize: 13, fontWeight: "600", color: "rgba(255,255,255,0.4)" },
  tabTextActive: { color: "#FFFFFF" },

  scroll: { paddingHorizontal: 20, paddingBottom: 40 },

  statsGrid: { flexDirection: "row", flexWrap: "wrap", gap: 12, marginBottom: 16 },
  statCard: {
    flex: 1, minWidth: "44%",
    backgroundColor: "rgba(255,255,255,0.06)",
    borderRadius: 16, borderWidth: 1, borderColor: "rgba(255,255,255,0.1)",
    padding: 16, alignItems: "center",
  },
  statIcon: { fontSize: 26, marginBottom: 6 },
  statValue: { fontSize: 22, fontWeight: "800" },
  statLabel: { fontSize: 11, color: "rgba(255,255,255,0.4)", marginTop: 2, textAlign: "center" },

  alertCard: {
    flexDirection: "row", alignItems: "center",
    backgroundColor: "rgba(251,191,36,0.12)",
    borderRadius: 14, borderWidth: 1, borderColor: "rgba(251,191,36,0.3)",
    padding: 14, marginBottom: 20, gap: 10,
  },
  alertIcon: { fontSize: 24 },
  alertInfo: { flex: 1 },
  alertTitle: { fontSize: 14, fontWeight: "700", color: "#FBBF24" },
  alertSub: { fontSize: 12, color: "rgba(255,255,255,0.45)", marginTop: 3 },
  alertBtn: {
    backgroundColor: "#FBBF24", borderRadius: 8,
    paddingHorizontal: 12, paddingVertical: 6,
  },
  alertBtnText: { color: "#000", fontWeight: "800", fontSize: 12 },

  sectionTitle: { fontSize: 16, fontWeight: "700", color: "#FFFFFF", marginBottom: 12 },

  txnRow: {
    flexDirection: "row", justifyContent: "space-between", alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.05)",
    borderRadius: 12, borderWidth: 1, borderColor: "rgba(255,255,255,0.08)",
    padding: 12, marginBottom: 8,
  },
  txnRowFull: {
    flexDirection: "row", alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.05)",
    borderRadius: 12, borderWidth: 1, borderColor: "rgba(255,255,255,0.08)",
    padding: 12, marginBottom: 8, gap: 10,
  },
  txnDot: { width: 8, height: 8, borderRadius: 4 },
  txnLeft: { flex: 1 },
  txnId: { fontSize: 12, fontWeight: "700", color: "rgba(255,255,255,0.6)" },
  txnMeta: { fontSize: 13, color: "#FFFFFF", fontWeight: "600", marginTop: 2 },
  txnRight: { alignItems: "flex-end", gap: 4 },
  txnAmount: { fontSize: 15, fontWeight: "800", color: "#4ADE80" },
  statusPill: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 20 },
  statusText: { fontSize: 11, fontWeight: "700" },

  actionCard: {
    flexDirection: "row", alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.06)",
    borderRadius: 14, borderWidth: 1, borderColor: "rgba(255,255,255,0.1)",
    padding: 14, marginBottom: 10, gap: 12,
  },
  actionIconWrap: { width: 44, height: 44, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  actionIcon: { fontSize: 24 },
  actionInfo: { flex: 1 },
  actionTitle: { fontSize: 15, fontWeight: "700", color: "#FFFFFF" },
  actionSub: { fontSize: 12, color: "rgba(255,255,255,0.4)", marginTop: 2 },
  actionArrow: { fontSize: 24, color: "rgba(255,255,255,0.25)", fontWeight: "300" },
});
