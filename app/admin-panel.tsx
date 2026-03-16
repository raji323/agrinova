import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { useRouter } from "expo-router";

export default function AdminPanelScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Admin Dashboard 📊</Text>
        <TouchableOpacity onPress={() => router.replace("/")}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>142</Text>
            <Text style={styles.statLabel}>Total Farmers</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>890</Text>
            <Text style={styles.statLabel}>Total Buyers</Text>
          </View>
        </View>

        <View style={styles.statBoxFull}>
          <Text style={styles.statNumber}>$14,500</Text>
          <Text style={styles.statLabel}>Total Platform Transactions (This Month)</Text>
        </View>

        <Text style={styles.sectionTitle}>Quick Actions</Text>

        <TouchableOpacity style={styles.card}>
          <Text style={styles.cardTitle}>👨‍🌾 Approve New Farmers</Text>
          <Text style={styles.cardText}>Review pending applications</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card}>
          <Text style={styles.cardTitle}>📦 Manage Listings</Text>
          <Text style={styles.cardText}>Monitor and moderate products</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.card}>
          <Text style={styles.cardTitle}>🏷 Monitor Transactions</Text>
          <Text style={styles.cardText}>View payment histories and disputes</Text>
        </TouchableOpacity>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F1F5F9" },
  header: { 
    flexDirection: "row", 
    justifyContent: "space-between", 
    alignItems: "center", 
    padding: 20, 
    paddingTop: 60, 
    backgroundColor: "#0F172A" 
  },
  title: { fontSize: 22, fontWeight: "bold", color: "#FFFFFF" },
  logoutText: { color: "#CBD5E1", fontSize: 16, fontWeight: "600" },
  scrollContent: { padding: 20 },
  statsRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 15 },
  statBox: {
    backgroundColor: "#FFFFFF",
    flex: 1,
    padding: 20,
    borderRadius: 12,
    alignItems: "center",
    marginHorizontal: 5,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  statBoxFull: {
    backgroundColor: "#10B981",
    padding: 20,
    borderRadius: 12,
    alignItems: "center",
    marginHorizontal: 5,
    marginBottom: 25,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  statNumber: { fontSize: 28, fontWeight: "bold", color: "#334155" },
  statLabel: { fontSize: 14, color: "#64748B", marginTop: 5 },
  sectionTitle: { fontSize: 18, fontWeight: "bold", color: "#1E293B", marginBottom: 15, paddingHorizontal: 5 },
  card: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 12,
    marginBottom: 15,
    marginHorizontal: 5,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    borderLeftWidth: 4,
    borderLeftColor: "#3B82F6",
  },
  cardTitle: { fontSize: 18, fontWeight: "bold", color: "#1E293B" },
  cardText: { color: "#64748B", marginTop: 5 },
});
