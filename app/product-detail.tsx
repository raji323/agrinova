import React, { useState } from "react";
import {
  View, Text, TouchableOpacity, StyleSheet, StatusBar,
  ScrollView, Image, Alert,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { useCart } from "../src/context/CartContext";

const ALL_PRODUCTS = [
  {
    id: "1", name: "Organic Tomatoes", price: 120, priceLabel: "₹120/kg", unit: "kg",
    category: "Vegetables", image: "https://cdn-icons-png.flaticon.com/512/1202/1202125.png",
    farmer: "Ravi's Farm", farmerId: "F001", rating: 4.8, badge: "🌿 Organic",
    description: "Freshly harvested sun-ripened tomatoes grown without pesticides. Rich in vitamins and bursting with flavour. Harvested the same morning.",
    stock: 50, location: "Nashik, Maharashtra", since: "2019",
    tags: ["Pesticide Free", "Hand Picked", "Same Day Harvest"],
  },
  {
    id: "2", name: "Basmati Rice", price: 310, priceLabel: "₹310/kg", unit: "kg",
    category: "Grains", image: "https://cdn-icons-png.flaticon.com/512/3063/3063822.png",
    farmer: "Green Valley", farmerId: "F002", rating: 4.6, badge: "⭐ Premium",
    description: "Long-grain aromatic basmati rice directly from the fields of Dehradun. Aged for 1 year for maximum aroma and fluffiness.",
    stock: 100, location: "Dehradun, Uttarakhand", since: "2015",
    tags: ["Aged 1 Year", "Long Grain", "Aromatic"],
  },
  {
    id: "3", name: "Farm Fresh Eggs", price: 90, priceLabel: "₹90/dozen", unit: "dozen",
    category: "Eggs", image: "https://cdn-icons-png.flaticon.com/512/837/837560.png",
    farmer: "Sunny Poultry", farmerId: "F003", rating: 4.9, badge: "🥚 Free Range",
    description: "Free-range eggs from hens raised on natural feed. Deep orange yolks with rich taste. Collected fresh every morning.",
    stock: 200, location: "Coimbatore, Tamil Nadu", since: "2018",
    tags: ["Free Range", "Natural Feed", "Daily Collection"],
  },
  {
    id: "4", name: "Sweet Potatoes", price: 65, priceLabel: "₹65/kg", unit: "kg",
    category: "Vegetables", image: "https://cdn-icons-png.flaticon.com/512/1135/1135502.png",
    farmer: "Local Roots", farmerId: "F004", rating: 4.5, badge: "",
    description: "Naturally sweet and nutritious sweet potatoes grown in mineral-rich soil. Perfect for roasting, soups, and healthy snacks.",
    stock: 30, location: "Ooty, Tamil Nadu", since: "2020",
    tags: ["High Fibre", "Mineral Rich", "Natural"],
  },
  {
    id: "5", name: "Alphonso Mango", price: 280, priceLabel: "₹280/kg", unit: "kg",
    category: "Fruits", image: "https://cdn-icons-png.flaticon.com/512/415/415733.png",
    farmer: "Devgad Orchard", farmerId: "F005", rating: 5.0, badge: "🏆 Best Seller",
    description: "The king of mangoes! GI-tagged Alphonso from Devgad orchards. Naturally ripened on trees, sweet with a honey-like richness.",
    stock: 40, location: "Devgad, Ratnagiri", since: "2010",
    tags: ["GI Tagged", "Tree Ripened", "Export Quality"],
  },
  {
    id: "6", name: "A2 Cow Milk", price: 70, priceLabel: "₹70/L", unit: "litre",
    category: "Dairy", image: "https://cdn-icons-png.flaticon.com/512/3050/3050158.png",
    farmer: "Gir Goshala", farmerId: "F006", rating: 4.7, badge: "🐄 A2 Certified",
    description: "Pure A2 milk from indigenous Gir cows. Unprocessed and collected twice daily. Rich in beta-casein A2 protein beneficial for digestion.",
    stock: 80, location: "Junagadh, Gujarat", since: "2016",
    tags: ["A2 Protein", "Unprocessed", "Gir Breed"],
  },
];

export default function ProductDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { addToCart, items } = useCart();
  const [qty, setQty] = useState(1);

  const product = ALL_PRODUCTS.find((p) => p.id === id) ?? ALL_PRODUCTS[0];
  const cartItem = items.find((i) => i.id === product.id);

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) {
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        priceLabel: product.priceLabel,
        unit: product.unit,
        image: product.image,
        farmer: product.farmer,
      });
    }
    Alert.alert("Added to Cart ✅", `${qty} × ${product.name} added!`, [
      { text: "Continue Shopping", style: "cancel" },
      { text: "View Cart", onPress: () => router.push("/cart") },
    ]);
  };

  const total = product.price * qty;

  return (
    <LinearGradient colors={["#0A1628", "#0F2D1F", "#0A1628"]} style={styles.gradient}>
      <StatusBar barStyle="light-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.push("/cart")} style={styles.cartBtn}>
          <Text style={styles.cartIcon}>🛒</Text>
          {cartItem && (
            <View style={styles.cartBadge}>
              <Text style={styles.cartBadgeText}>{cartItem.quantity}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

        {/* Product Image */}
        <View style={styles.imageCard}>
          <Image source={{ uri: product.image }} style={styles.image} />
          {product.badge ? (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{product.badge}</Text>
            </View>
          ) : null}
        </View>

        {/* Product Info */}
        <View style={styles.infoCard}>
          <Text style={styles.category}>{product.category}</Text>
          <Text style={styles.name}>{product.name}</Text>

          <View style={styles.ratingRow}>
            <Text style={styles.rating}>⭐ {product.rating}</Text>
            <View style={styles.stockBadge}>
              <Text style={styles.stockText}>
                {product.stock > 20 ? "✅ In Stock" : `⚠️ Only ${product.stock} left`}
              </Text>
            </View>
          </View>

          <Text style={styles.price}>{product.priceLabel}</Text>

          {/* Tags */}
          <View style={styles.tagsRow}>
            {product.tags.map((t) => (
              <View key={t} style={styles.tag}>
                <Text style={styles.tagText}>{t}</Text>
              </View>
            ))}
          </View>

          {/* Description */}
          <Text style={styles.sectionTitle}>About this Product</Text>
          <Text style={styles.description}>{product.description}</Text>

          {/* Farmer Info */}
          <Text style={styles.sectionTitle}>From the Farm</Text>
          <View style={styles.farmerCard}>
            <View style={styles.farmerAvatar}>
              <Text style={styles.farmerAvatarText}>{product.farmer[0]}</Text>
            </View>
            <View style={styles.farmerInfo}>
              <Text style={styles.farmerName}>{product.farmer}</Text>
              <Text style={styles.farmerDetail}>📍 {product.location}</Text>
              <Text style={styles.farmerDetail}>🌱 Farming since {product.since}</Text>
            </View>
            <View style={styles.farmerRating}>
              <Text style={styles.farmerRatingText}>⭐</Text>
              <Text style={styles.farmerRatingValue}>{product.rating}</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Bar */}
      <View style={styles.bottomBar}>
        <View style={styles.qtyControl}>
          <TouchableOpacity
            style={styles.qtyBtn}
            onPress={() => setQty((q) => Math.max(1, q - 1))}
          >
            <Text style={styles.qtyBtnText}>−</Text>
          </TouchableOpacity>
          <Text style={styles.qtyValue}>{qty}</Text>
          <TouchableOpacity
            style={styles.qtyBtn}
            onPress={() => setQty((q) => Math.min(product.stock, q + 1))}
          >
            <Text style={styles.qtyBtnText}>+</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.addCartBtn} onPress={handleAddToCart}>
          <LinearGradient colors={["#16A34A", "#15803D"]} style={styles.addCartGradient}>
            <Text style={styles.addCartText}>Add to Cart · ₹{total}</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 58,
    paddingHorizontal: 20,
    paddingBottom: 10,
  },
  backBtn: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.1)",
    alignItems: "center", justifyContent: "center",
  },
  backText: { color: "#fff", fontSize: 22, fontWeight: "bold" },
  cartBtn: { position: "relative", padding: 6 },
  cartIcon: { fontSize: 26 },
  cartBadge: {
    position: "absolute", top: 0, right: 0,
    backgroundColor: "#EF4444", borderRadius: 10,
    width: 18, height: 18, alignItems: "center", justifyContent: "center",
  },
  cartBadgeText: { color: "#fff", fontSize: 10, fontWeight: "800" },

  scroll: { paddingBottom: 120 },

  imageCard: {
    marginHorizontal: 20, marginBottom: 4,
    backgroundColor: "rgba(255,255,255,0.06)",
    borderRadius: 20, borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
    alignItems: "center", justifyContent: "center",
    height: 240, overflow: "hidden",
  },
  image: { width: "70%", height: "80%", resizeMode: "contain" },
  badge: {
    position: "absolute", top: 12, left: 12,
    backgroundColor: "rgba(22,163,74,0.25)",
    borderRadius: 20, paddingHorizontal: 12, paddingVertical: 4,
    borderWidth: 1, borderColor: "rgba(74,222,128,0.3)",
  },
  badgeText: { color: "#4ADE80", fontSize: 12, fontWeight: "700" },

  infoCard: { paddingHorizontal: 20, paddingTop: 16 },
  category: { fontSize: 12, color: "#4ADE80", fontWeight: "700", letterSpacing: 1, textTransform: "uppercase", marginBottom: 4 },
  name: { fontSize: 26, fontWeight: "800", color: "#FFFFFF", marginBottom: 10 },
  ratingRow: { flexDirection: "row", alignItems: "center", gap: 12, marginBottom: 10 },
  rating: { fontSize: 15, color: "#FBBF24", fontWeight: "700" },
  stockBadge: {
    backgroundColor: "rgba(22,163,74,0.15)",
    borderRadius: 20, paddingHorizontal: 10, paddingVertical: 4,
    borderWidth: 1, borderColor: "rgba(74,222,128,0.2)",
  },
  stockText: { fontSize: 12, color: "#4ADE80", fontWeight: "600" },
  price: { fontSize: 30, fontWeight: "800", color: "#4ADE80", marginBottom: 16 },

  tagsRow: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 20 },
  tag: {
    backgroundColor: "rgba(255,255,255,0.07)",
    borderRadius: 20, paddingHorizontal: 12, paddingVertical: 5,
    borderWidth: 1, borderColor: "rgba(255,255,255,0.12)",
  },
  tagText: { color: "rgba(255,255,255,0.6)", fontSize: 12, fontWeight: "600" },

  sectionTitle: { fontSize: 16, fontWeight: "700", color: "#FFFFFF", marginBottom: 8, marginTop: 4 },
  description: { fontSize: 14, color: "rgba(255,255,255,0.55)", lineHeight: 22, marginBottom: 20 },

  farmerCard: {
    flexDirection: "row", alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.06)",
    borderRadius: 16, padding: 14,
    borderWidth: 1, borderColor: "rgba(255,255,255,0.1)",
  },
  farmerAvatar: {
    width: 48, height: 48, borderRadius: 24,
    backgroundColor: "#16A34A",
    alignItems: "center", justifyContent: "center", marginRight: 12,
  },
  farmerAvatarText: { fontSize: 20, fontWeight: "800", color: "#fff" },
  farmerInfo: { flex: 1 },
  farmerName: { fontSize: 15, fontWeight: "700", color: "#FFFFFF", marginBottom: 3 },
  farmerDetail: { fontSize: 12, color: "rgba(255,255,255,0.4)", marginTop: 2 },
  farmerRating: { alignItems: "center" },
  farmerRatingText: { fontSize: 16 },
  farmerRatingValue: { fontSize: 16, fontWeight: "800", color: "#FBBF24" },

  bottomBar: {
    position: "absolute", bottom: 0, left: 0, right: 0,
    flexDirection: "row", alignItems: "center",
    paddingHorizontal: 20, paddingVertical: 16,
    paddingBottom: 32,
    backgroundColor: "rgba(10,22,40,0.97)",
    borderTopWidth: 1, borderTopColor: "rgba(255,255,255,0.08)",
    gap: 12,
  },
  qtyControl: {
    flexDirection: "row", alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: 12, borderWidth: 1, borderColor: "rgba(255,255,255,0.12)",
    overflow: "hidden",
  },
  qtyBtn: { paddingHorizontal: 16, paddingVertical: 14 },
  qtyBtnText: { color: "#FFFFFF", fontSize: 20, fontWeight: "700" },
  qtyValue: { fontSize: 18, fontWeight: "800", color: "#FFFFFF", paddingHorizontal: 14 },
  addCartBtn: { flex: 1, borderRadius: 14, overflow: "hidden" },
  addCartGradient: { paddingVertical: 16, alignItems: "center", borderRadius: 14 },
  addCartText: { color: "#FFFFFF", fontSize: 16, fontWeight: "800" },
});
