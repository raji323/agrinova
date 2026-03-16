import React from "react";
import {
  View, Text, TouchableOpacity, StyleSheet, FlatList,
  StatusBar, Image, Alert,
} from "react-native";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { useCart } from "../src/context/CartContext";

export default function CartScreen() {
  const router = useRouter();
  const { items, removeFromCart, updateQuantity, clearCart, totalItems, totalPrice } = useCart();

  const deliveryFee = totalPrice > 500 ? 0 : 40;
  const grandTotal = totalPrice + deliveryFee;

  const handleCheckout = () => {
    if (items.length === 0) return;
    router.push("/checkout");
  };

  const handleClear = () => {
    Alert.alert("Clear Cart", "Remove all items from cart?", [
      { text: "Cancel", style: "cancel" },
      { text: "Clear", style: "destructive", onPress: clearCart },
    ]);
  };

  if (items.length === 0) {
    return (
      <LinearGradient colors={["#0A1628", "#0F2D1F", "#0A1628"]} style={styles.gradient}>
        <StatusBar barStyle="light-content" />
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Cart</Text>
          <View style={{ width: 48 }} />
        </View>
        <View style={styles.empty}>
          <Text style={styles.emptyIcon}>🛒</Text>
          <Text style={styles.emptyTitle}>Your cart is empty</Text>
          <Text style={styles.emptySubtitle}>Add fresh produce from the marketplace</Text>
          <TouchableOpacity
            style={styles.shopBtn}
            onPress={() => router.replace("/buyer-dashboard")}
          >
            <Text style={styles.shopBtnText}>Browse Marketplace</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    );
  }

  const renderItem = ({ item }: { item: ReturnType<typeof useCart>["items"][0] }) => (
    <View style={styles.cartItem}>
      <Image source={{ uri: item.image }} style={styles.itemImage} />
      <View style={styles.itemInfo}>
        <Text style={styles.itemName} numberOfLines={1}>{item.name}</Text>
        <Text style={styles.itemFarmer}>by {item.farmer}</Text>
        <Text style={styles.itemPrice}>₹{item.price}/{item.unit}</Text>
      </View>
      <View style={styles.itemRight}>
        <View style={styles.qtyControl}>
          <TouchableOpacity
            onPress={() => updateQuantity(item.id, -1)}
            style={styles.qtyBtn}
          >
            <Text style={styles.qtyBtnText}>−</Text>
          </TouchableOpacity>
          <Text style={styles.qtyValue}>{item.quantity}</Text>
          <TouchableOpacity
            onPress={() => updateQuantity(item.id, 1)}
            style={styles.qtyBtn}
          >
            <Text style={styles.qtyBtnText}>+</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.itemTotal}>₹{item.price * item.quantity}</Text>
        <TouchableOpacity onPress={() => removeFromCart(item.id)}>
          <Text style={styles.removeText}>🗑️</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <LinearGradient colors={["#0A1628", "#0F2D1F", "#0A1628"]} style={styles.gradient}>
      <StatusBar barStyle="light-content" />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Cart ({totalItems})</Text>
        <TouchableOpacity onPress={handleClear}>
          <Text style={styles.clearText}>Clear</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={items}
        keyExtractor={(i) => i.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        ListFooterComponent={
          <View style={styles.summaryCard}>
            <Text style={styles.summaryTitle}>Order Summary</Text>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Subtotal ({totalItems} items)</Text>
              <Text style={styles.summaryValue}>₹{totalPrice}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Delivery</Text>
              <Text style={[styles.summaryValue, deliveryFee === 0 && { color: "#4ADE80" }]}>
                {deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}
              </Text>
            </View>
            {deliveryFee === 0 && (
              <Text style={styles.freeDeliveryNote}>🎉 You unlocked free delivery!</Text>
            )}
            {deliveryFee > 0 && (
              <Text style={styles.freeDeliveryNote}>
                Add ₹{500 - totalPrice} more for free delivery
              </Text>
            )}
            <View style={[styles.summaryRow, styles.totalRow]}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>₹{grandTotal}</Text>
            </View>
          </View>
        }
      />

      <View style={styles.bottomBar}>
        <View>
          <Text style={styles.bottomTotal}>₹{grandTotal}</Text>
          <Text style={styles.bottomItems}>{totalItems} item{totalItems > 1 ? "s" : ""}</Text>
        </View>
        <TouchableOpacity style={styles.checkoutBtn} onPress={handleCheckout}>
          <LinearGradient colors={["#16A34A", "#15803D"]} style={styles.checkoutGradient}>
            <Text style={styles.checkoutText}>Proceed to Checkout →</Text>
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
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 60,
    paddingBottom: 12,
    paddingHorizontal: 20,
  },
  backText: { color: "rgba(255,255,255,0.5)", fontSize: 15 },
  headerTitle: { fontSize: 20, fontWeight: "800", color: "#FFFFFF" },
  clearText: { color: "#F87171", fontSize: 14, fontWeight: "600" },

  list: { paddingHorizontal: 20, paddingBottom: 120 },

  cartItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.07)",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
    padding: 12,
    marginBottom: 12,
  },
  itemImage: { width: 60, height: 60, resizeMode: "contain", marginRight: 12 },
  itemInfo: { flex: 1 },
  itemName: { fontSize: 15, fontWeight: "700", color: "#FFFFFF", marginBottom: 2 },
  itemFarmer: { fontSize: 11, color: "rgba(255,255,255,0.35)", marginBottom: 4 },
  itemPrice: { fontSize: 13, color: "#4ADE80", fontWeight: "600" },
  itemRight: { alignItems: "center", gap: 6 },
  qtyControl: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: 10,
  },
  qtyBtn: { paddingHorizontal: 10, paddingVertical: 6 },
  qtyBtnText: { color: "#FFFFFF", fontSize: 18, fontWeight: "700" },
  qtyValue: { color: "#FFFFFF", fontSize: 15, fontWeight: "700", paddingHorizontal: 6 },
  itemTotal: { fontSize: 15, fontWeight: "800", color: "#4ADE80" },
  removeText: { fontSize: 18 },

  summaryCard: {
    backgroundColor: "rgba(255,255,255,0.06)",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
    padding: 16,
    marginTop: 8,
  },
  summaryTitle: { fontSize: 16, fontWeight: "700", color: "#FFFFFF", marginBottom: 12 },
  summaryRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 10 },
  summaryLabel: { fontSize: 14, color: "rgba(255,255,255,0.5)" },
  summaryValue: { fontSize: 14, fontWeight: "700", color: "#FFFFFF" },
  freeDeliveryNote: { fontSize: 12, color: "#4ADE80", marginBottom: 10 },
  totalRow: { borderTopWidth: 1, borderTopColor: "rgba(255,255,255,0.1)", paddingTop: 10, marginTop: 4 },
  totalLabel: { fontSize: 17, fontWeight: "800", color: "#FFFFFF" },
  totalValue: { fontSize: 22, fontWeight: "800", color: "#4ADE80" },

  empty: { flex: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: 40 },
  emptyIcon: { fontSize: 64, marginBottom: 16 },
  emptyTitle: { fontSize: 22, fontWeight: "800", color: "#FFFFFF", marginBottom: 8 },
  emptySubtitle: { fontSize: 14, color: "rgba(255,255,255,0.4)", textAlign: "center", marginBottom: 28 },
  shopBtn: { backgroundColor: "#16A34A", paddingHorizontal: 28, paddingVertical: 14, borderRadius: 14 },
  shopBtnText: { color: "#fff", fontWeight: "700", fontSize: 15 },

  bottomBar: {
    position: "absolute", bottom: 0, left: 0, right: 0,
    flexDirection: "row", alignItems: "center", justifyContent: "space-between",
    paddingHorizontal: 20, paddingVertical: 16, paddingBottom: 32,
    backgroundColor: "rgba(10,22,40,0.97)",
    borderTopWidth: 1, borderTopColor: "rgba(255,255,255,0.08)",
  },
  bottomTotal: { fontSize: 22, fontWeight: "800", color: "#4ADE80" },
  bottomItems: { fontSize: 12, color: "rgba(255,255,255,0.4)", marginTop: 2 },
  checkoutBtn: { borderRadius: 14, overflow: "hidden" },
  checkoutGradient: { paddingHorizontal: 24, paddingVertical: 14, alignItems: "center" },
  checkoutText: { color: "#fff", fontWeight: "800", fontSize: 15 },
});
