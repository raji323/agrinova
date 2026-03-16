import React, { useState } from "react";
import {
  View, Text, TouchableOpacity, StyleSheet, FlatList,
  Image, TextInput, StatusBar, SafeAreaView,
} from "react-native";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { useCart } from "../src/context/CartContext";

const CATEGORIES = ["All", "Vegetables", "Fruits", "Grains", "Dairy", "Eggs"];

const PRODUCTS = [
  { id: "1", name: "Organic Tomatoes",  price: 120, priceLabel: "₹120/kg",  unit: "kg",     category: "Vegetables", image: "https://cdn-icons-png.flaticon.com/512/1202/1202125.png", farmer: "Ravi's Farm",    rating: 4.8, badge: "🌿 Organic" },
  { id: "2", name: "Basmati Rice",      price: 310, priceLabel: "₹310/kg",  unit: "kg",     category: "Grains",     image: "https://cdn-icons-png.flaticon.com/512/3063/3063822.png", farmer: "Green Valley",   rating: 4.6, badge: "⭐ Premium" },
  { id: "3", name: "Farm Fresh Eggs",   price: 90,  priceLabel: "₹90/doz",  unit: "dozen",  category: "Eggs",       image: "https://cdn-icons-png.flaticon.com/512/837/837560.png",  farmer: "Sunny Poultry",  rating: 4.9, badge: "🥚 Free Range" },
  { id: "4", name: "Sweet Potatoes",    price: 65,  priceLabel: "₹65/kg",   unit: "kg",     category: "Vegetables", image: "https://cdn-icons-png.flaticon.com/512/1135/1135502.png",farmer: "Local Roots",    rating: 4.5, badge: "" },
  { id: "5", name: "Alphonso Mango",    price: 280, priceLabel: "₹280/kg",  unit: "kg",     category: "Fruits",     image: "https://cdn-icons-png.flaticon.com/512/415/415733.png",  farmer: "Devgad Orchard", rating: 5.0, badge: "🏆 Best Seller" },
  { id: "6", name: "A2 Cow Milk",       price: 70,  priceLabel: "₹70/L",    unit: "litre",  category: "Dairy",      image: "https://cdn-icons-png.flaticon.com/512/3050/3050158.png",farmer: "Gir Goshala",    rating: 4.7, badge: "🐄 A2 Certified" },
];

export default function BuyerDashboardScreen() {
  const router = useRouter();
  const { addToCart, totalItems } = useCart();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = PRODUCTS.filter((p) => {
    const matchCat = selectedCategory === "All" || p.category === selectedCategory;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const renderProduct = ({ item }: { item: typeof PRODUCTS[0] }) => (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.85}
      onPress={() => router.push({ pathname: "/product-detail", params: { id: item.id } })}
    >
      <Image source={{ uri: item.image }} style={styles.productImage} />
      {item.badge ? (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{item.badge}</Text>
        </View>
      ) : null}
      <View style={styles.cardInfo}>
        <Text style={styles.productName} numberOfLines={1}>{item.name}</Text>
        <Text style={styles.farmerName}>by {item.farmer}</Text>
        <Text style={styles.rating}>⭐ {item.rating}</Text>
        <Text style={styles.productPrice}>{item.priceLabel}</Text>
        <TouchableOpacity
          style={styles.addBtn}
          onPress={(e) => {
            e.stopPropagation();
            addToCart({
              id: item.id,
              name: item.name,
              price: item.price,
              priceLabel: item.priceLabel,
              unit: item.unit,
              image: item.image,
              farmer: item.farmer,
            });
          }}
        >
          <Text style={styles.addBtnText}>+ Add</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0F2D1F" />

      {/* Header */}
      <LinearGradient colors={["#0A1628", "#0F2D1F"]} style={styles.header}>
        <SafeAreaView>
          <View style={styles.headerRow}>
            <View>
              <Text style={styles.headerBrand}>AgriNova</Text>
              <Text style={styles.headerTitle}>Marketplace 🛒</Text>
            </View>
            <View style={styles.headerActions}>
              {/* My Orders */}
              <TouchableOpacity
                onPress={() => router.push("/buyer-orders")}
                style={styles.ordersBtn}
              >
                <Text style={styles.ordersBtnText}>📋 Orders</Text>
              </TouchableOpacity>

              {/* Cart */}
              <TouchableOpacity onPress={() => router.push("/cart")} style={styles.cartWrap}>
                <Text style={styles.cartIcon}>🛒</Text>
                {totalItems > 0 && (
                  <View style={styles.cartBadge}>
                    <Text style={styles.cartBadgeText}>{totalItems}</Text>
                  </View>
                )}
              </TouchableOpacity>

              {/* Logout */}
              <TouchableOpacity onPress={() => router.replace("/")} style={styles.logoutBtn}>
                <Text style={styles.logoutText}>Logout</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Search */}
          <View style={styles.searchBar}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput
              style={styles.searchInput}
              placeholder="Search fresh produce…"
              placeholderTextColor="rgba(255,255,255,0.3)"
              value={search}
              onChangeText={setSearch}
            />
          </View>
        </SafeAreaView>
      </LinearGradient>

      {/* Category Chips */}
      <View style={styles.categoryWrap}>
        <FlatList
          data={CATEGORIES}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(c) => c}
          contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 12 }}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[styles.chip, selectedCategory === item && styles.chipActive]}
              onPress={() => setSelectedCategory(item)}
            >
              <Text style={[styles.chipText, selectedCategory === item && styles.chipTextActive]}>
                {item}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>

      {/* Products Grid */}
      <FlatList
        data={filtered}
        numColumns={2}
        keyExtractor={(p) => p.id}
        renderItem={renderProduct}
        contentContainerStyle={styles.grid}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No products found.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F3F4F6" },

  header: { paddingHorizontal: 20, paddingTop: 50, paddingBottom: 18 },
  headerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 },
  headerBrand: { fontSize: 12, color: "#4ADE80", fontWeight: "700", letterSpacing: 2, textTransform: "uppercase" },
  headerTitle: { fontSize: 24, fontWeight: "800", color: "#FFFFFF" },
  headerActions: { flexDirection: "row", alignItems: "center", gap: 10 },

  ordersBtn: {
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: 8, paddingHorizontal: 10, paddingVertical: 6,
    borderWidth: 1, borderColor: "rgba(255,255,255,0.15)",
  },
  ordersBtnText: { color: "rgba(255,255,255,0.8)", fontSize: 12, fontWeight: "600" },

  cartWrap: { position: "relative", padding: 4 },
  cartIcon: { fontSize: 26 },
  cartBadge: {
    position: "absolute", top: 0, right: 0,
    backgroundColor: "#EF4444", borderRadius: 10,
    width: 18, height: 18, alignItems: "center", justifyContent: "center",
  },
  cartBadgeText: { color: "#fff", fontSize: 10, fontWeight: "800" },
  logoutBtn: {
    backgroundColor: "rgba(239,68,68,0.15)",
    borderRadius: 8, paddingHorizontal: 12, paddingVertical: 6,
    borderWidth: 1, borderColor: "rgba(239,68,68,0.3)",
  },
  logoutText: { color: "#F87171", fontSize: 13, fontWeight: "600" },

  searchBar: {
    flexDirection: "row", alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: 12, borderWidth: 1, borderColor: "rgba(255,255,255,0.12)",
    paddingHorizontal: 14, paddingVertical: 10,
  },
  searchIcon: { fontSize: 16, marginRight: 8 },
  searchInput: { flex: 1, fontSize: 15, color: "#FFFFFF" },

  categoryWrap: { backgroundColor: "#FFFFFF", borderBottomWidth: 1, borderBottomColor: "#E5E7EB" },
  chip: {
    paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20,
    backgroundColor: "#F3F4F6", marginRight: 8,
    borderWidth: 1, borderColor: "#E5E7EB",
  },
  chipActive: { backgroundColor: "#15803D", borderColor: "#15803D" },
  chipText: { fontSize: 13, color: "#6B7280", fontWeight: "600" },
  chipTextActive: { color: "#FFFFFF" },

  grid: { padding: 12 },
  card: {
    flex: 1, margin: 6,
    backgroundColor: "#FFFFFF", borderRadius: 16,
    overflow: "hidden", shadowColor: "#000",
    shadowOpacity: 0.08, shadowRadius: 8, elevation: 4,
  },
  productImage: { width: "100%", height: 120, resizeMode: "contain", backgroundColor: "#F9FAFB", padding: 10 },
  badge: {
    position: "absolute", top: 8, left: 8,
    backgroundColor: "#DCFCE7", paddingHorizontal: 8, paddingVertical: 3, borderRadius: 20,
  },
  badgeText: { fontSize: 10, fontWeight: "700", color: "#15803D" },
  cardInfo: { padding: 12 },
  productName: { fontSize: 14, fontWeight: "700", color: "#111827", marginBottom: 2 },
  farmerName: { fontSize: 11, color: "#9CA3AF", marginBottom: 4 },
  rating: { fontSize: 12, color: "#78716C", marginBottom: 6 },
  productPrice: { fontSize: 16, fontWeight: "800", color: "#15803D", marginBottom: 10 },
  addBtn: { backgroundColor: "#15803D", paddingVertical: 8, borderRadius: 10, alignItems: "center" },
  addBtnText: { color: "#FFFFFF", fontWeight: "700", fontSize: 13 },

  emptyText: { textAlign: "center", color: "#9CA3AF", marginTop: 40, fontSize: 16 },
});
