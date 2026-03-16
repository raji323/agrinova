import React, { useState } from "react";
import {
  View, Text, TouchableOpacity, StyleSheet, StatusBar,
  ScrollView, TextInput, Alert, ActivityIndicator,
} from "react-native";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { useCart } from "../src/context/CartContext";

const PAYMENT_METHODS = [
  { id: "upi", label: "UPI / PhonePe / GPay", icon: "📱" },
  { id: "card", label: "Credit / Debit Card", icon: "💳" },
  { id: "cod", label: "Cash on Delivery", icon: "💵" },
  { id: "netbanking", label: "Net Banking", icon: "🏦" },
];

export default function CheckoutScreen() {
  const router = useRouter();
  const { items, totalPrice, totalItems, clearCart } = useCart();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [pincode, setPincode] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [placing, setPlacing] = useState(false);

  const deliveryFee = totalPrice > 500 ? 0 : 40;
  const grandTotal = totalPrice + deliveryFee;

  const handlePlaceOrder = () => {
    if (!name.trim() || !phone.trim() || !address.trim() || !pincode.trim()) {
      Alert.alert("Missing Details", "Please fill in all delivery details.");
      return;
    }
    if (phone.length < 10) {
      Alert.alert("Invalid Phone", "Please enter a valid 10-digit phone number.");
      return;
    }

    setPlacing(true);
    // Simulate order placement
    setTimeout(() => {
      setPlacing(false);
      clearCart();
      router.replace("/order-success");
    }, 2000);
  };

  return (
    <LinearGradient colors={["#0A1628", "#0F2D1F", "#0A1628"]} style={styles.gradient}>
      <StatusBar barStyle="light-content" />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Checkout</Text>
        <View style={{ width: 48 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">

        {/* Delivery Details */}
        <Text style={styles.sectionTitle}>📍 Delivery Details</Text>
        <View style={styles.formCard}>
          <Text style={styles.label}>Full Name</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. Priya Kapoor"
            placeholderTextColor="rgba(255,255,255,0.25)"
            value={name}
            onChangeText={setName}
          />
          <Text style={styles.label}>Phone Number</Text>
          <TextInput
            style={styles.input}
            placeholder="+91 XXXXX XXXXX"
            placeholderTextColor="rgba(255,255,255,0.25)"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
          />
          <Text style={styles.label}>Delivery Address</Text>
          <TextInput
            style={[styles.input, { height: 80, textAlignVertical: "top" }]}
            placeholder="House No., Street, Area, City"
            placeholderTextColor="rgba(255,255,255,0.25)"
            value={address}
            onChangeText={setAddress}
            multiline
          />
          <Text style={styles.label}>Pincode</Text>
          <TextInput
            style={styles.input}
            placeholder="6-digit PIN"
            placeholderTextColor="rgba(255,255,255,0.25)"
            value={pincode}
            onChangeText={setPincode}
            keyboardType="number-pad"
            maxLength={6}
          />
        </View>

        {/* Payment Method */}
        <Text style={styles.sectionTitle}>💳 Payment Method</Text>
        <View style={styles.formCard}>
          {PAYMENT_METHODS.map((m) => (
            <TouchableOpacity
              key={m.id}
              style={[styles.payOption, paymentMethod === m.id && styles.payOptionActive]}
              onPress={() => setPaymentMethod(m.id)}
            >
              <Text style={styles.payIcon}>{m.icon}</Text>
              <Text style={[styles.payLabel, paymentMethod === m.id && styles.payLabelActive]}>
                {m.label}
              </Text>
              <View style={[styles.radio, paymentMethod === m.id && styles.radioActive]}>
                {paymentMethod === m.id && <View style={styles.radioDot} />}
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Order Summary */}
        <Text style={styles.sectionTitle}>🛒 Order Summary</Text>
        <View style={styles.formCard}>
          {items.map((item) => (
            <View key={item.id} style={styles.summaryRow}>
              <Text style={styles.summaryItem} numberOfLines={1}>
                {item.name} × {item.quantity}
              </Text>
              <Text style={styles.summaryItemPrice}>₹{item.price * item.quantity}</Text>
            </View>
          ))}
          <View style={styles.divider} />
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Delivery</Text>
            <Text style={[styles.summaryItemPrice, deliveryFee === 0 && { color: "#4ADE80" }]}>
              {deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}
            </Text>
          </View>
          <View style={[styles.summaryRow, { marginTop: 8 }]}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>₹{grandTotal}</Text>
          </View>
        </View>

        <Text style={styles.note}>
          🌿 You're buying directly from farmers. No middlemen, fresher produce, fairer prices.
        </Text>

        {/* Place Order Button */}
        <TouchableOpacity
          style={[styles.placeBtn, placing && { opacity: 0.7 }]}
          onPress={handlePlaceOrder}
          disabled={placing}
        >
          <LinearGradient colors={["#16A34A", "#15803D"]} style={styles.placeGradient}>
            {placing ? (
              <>
                <ActivityIndicator color="#fff" style={{ marginRight: 10 }} />
                <Text style={styles.placeBtnText}>Placing Order…</Text>
              </>
            ) : (
              <Text style={styles.placeBtnText}>Place Order · ₹{grandTotal}</Text>
            )}
          </LinearGradient>
        </TouchableOpacity>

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
    paddingTop: 60,
    paddingBottom: 8,
    paddingHorizontal: 20,
  },
  backText: { color: "rgba(255,255,255,0.5)", fontSize: 15 },
  headerTitle: { fontSize: 20, fontWeight: "800", color: "#FFFFFF" },

  scroll: { paddingHorizontal: 20, paddingBottom: 50 },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#FFFFFF",
    marginTop: 20,
    marginBottom: 10,
  },

  formCard: {
    backgroundColor: "rgba(255,255,255,0.06)",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
    padding: 16,
  },
  label: {
    fontSize: 12,
    fontWeight: "700",
    color: "rgba(255,255,255,0.45)",
    letterSpacing: 0.5,
    marginBottom: 6,
    marginTop: 10,
    textTransform: "uppercase",
  },
  input: {
    backgroundColor: "rgba(255,255,255,0.07)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
    borderRadius: 10,
    padding: 12,
    fontSize: 14,
    color: "#FFFFFF",
  },

  payOption: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.06)",
  },
  payOptionActive: {},
  payIcon: { fontSize: 22, marginRight: 12 },
  payLabel: { flex: 1, fontSize: 14, color: "rgba(255,255,255,0.55)", fontWeight: "600" },
  payLabelActive: { color: "#FFFFFF" },
  radio: {
    width: 20, height: 20, borderRadius: 10,
    borderWidth: 2, borderColor: "rgba(255,255,255,0.25)",
    alignItems: "center", justifyContent: "center",
  },
  radioActive: { borderColor: "#16A34A" },
  radioDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: "#16A34A" },

  summaryRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 6 },
  summaryItem: { fontSize: 13, color: "rgba(255,255,255,0.6)", flex: 1, marginRight: 8 },
  summaryItemPrice: { fontSize: 13, fontWeight: "700", color: "#FFFFFF" },
  divider: { height: 1, backgroundColor: "rgba(255,255,255,0.08)", marginVertical: 10 },
  summaryLabel: { fontSize: 13, color: "rgba(255,255,255,0.5)" },
  totalLabel: { fontSize: 17, fontWeight: "800", color: "#FFFFFF" },
  totalValue: { fontSize: 20, fontWeight: "800", color: "#4ADE80" },

  note: {
    fontSize: 13,
    color: "rgba(255,255,255,0.35)",
    textAlign: "center",
    marginVertical: 16,
    lineHeight: 20,
  },
  placeBtn: { borderRadius: 14, overflow: "hidden", marginBottom: 10 },
  placeGradient: {
    paddingVertical: 18, alignItems: "center",
    flexDirection: "row", justifyContent: "center",
  },
  placeBtnText: { color: "#FFFFFF", fontSize: 17, fontWeight: "800" },
});
