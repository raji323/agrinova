import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, FlatList, Image } from "react-native";
import { useRouter } from "expo-router";

// Mock Data for now
const mockProducts = [
  { id: "1", name: "Fresh Organic Tomatoes", price: "$2.50/kg", image: "https://cdn-icons-png.flaticon.com/512/1202/1202125.png", farmer: "John's Farm" },
  { id: "2", name: "Premium Basmati Rice", price: "$4.00/kg", image: "https://cdn-icons-png.flaticon.com/512/3063/3063822.png", farmer: "Green Valley" },
  { id: "3", name: "Farm Fresh Eggs", price: "$3.00/dozen", image: "https://cdn-icons-png.flaticon.com/512/837/837560.png", farmer: "Sunny Side Up" },
  { id: "4", name: "Organic Potatoes", price: "$1.50/kg", image: "https://cdn-icons-png.flaticon.com/512/1135/1135502.png", farmer: "Local Roots Farm" },
];

export default function BuyerDashboardScreen() {
  const router = useRouter();

  const renderProduct = ({ item }: { item: any }) => (
    <View style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.productImage} />
      <View style={styles.cardInfo}>
        <Text style={styles.productName}>{item.name}</Text>
        <Text style={styles.productPrice}>{item.price}</Text>
        <Text style={styles.farmerName}>Sold by: {item.farmer}</Text>
        <TouchableOpacity style={styles.addBtn}>
          <Text style={styles.addBtnText}>Add to Cart</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Marketplace 🛒</Text>
        <TouchableOpacity onPress={() => router.replace("/")}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.subtitle}>Fresh from farm to your door</Text>

      <FlatList
        data={mockProducts}
        keyExtractor={(item) => item.id}
        renderItem={renderProduct}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F3F4F6" },
  header: { 
    flexDirection: "row", 
    justifyContent: "space-between", 
    alignItems: "center", 
    padding: 20, 
    paddingTop: 60, 
    backgroundColor: "#1E3A8A" 
  },
  title: { fontSize: 24, fontWeight: "bold", color: "#FFFFFF" },
  logoutText: { color: "#93C5FD", fontSize: 16, fontWeight: "600" },
  subtitle: { fontSize: 16, color: "#4B5563", paddingHorizontal: 20, marginVertical: 15 },
  list: { paddingHorizontal: 15, paddingBottom: 20 },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    flexDirection: "row",
    padding: 15,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  productImage: { width: 80, height: 80, borderRadius: 8, marginRight: 15 },
  cardInfo: { flex: 1, justifyContent: "center" },
  productName: { fontSize: 18, fontWeight: "bold", color: "#1F2937", marginBottom: 5 },
  productPrice: { fontSize: 16, color: "#059669", fontWeight: "600", marginBottom: 5 },
  farmerName: { fontSize: 12, color: "#6B7280", marginBottom: 10 },
  addBtn: {
    backgroundColor: "#3B82F6",
    paddingVertical: 8,
    borderRadius: 6,
    alignItems: "center",
  },
  addBtnText: { color: "#FFFFFF", fontWeight: "bold" },
});
