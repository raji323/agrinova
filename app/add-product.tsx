import React, { useState } from "react";
import {
  View, Text, TouchableOpacity, StyleSheet, StatusBar,
  ScrollView, TextInput, Alert, Image, ActivityIndicator,
} from "react-native";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";

const CATEGORIES = ["Vegetables", "Fruits", "Grains", "Dairy", "Eggs", "Spices", "Pulses", "Others"];
const UNITS = ["kg", "g", "piece", "dozen", "litre", "quintal", "box"];

export default function AddProductScreen() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [unit, setUnit] = useState("kg");
  const [category, setCategory] = useState("Vegetables");
  const [description, setDescription] = useState("");
  const [organic, setOrganic] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!name || !price || !quantity) {
      Alert.alert("Missing Fields", "Please fill in product name, price, and quantity.");
      return;
    }
    setLoading(true);
    // Simulate API save
    setTimeout(() => {
      setLoading(false);
      Alert.alert("✅ Product Listed!", `${name} has been added to your store.`, [
        { text: "View Listings", onPress: () => router.replace("/farmer-listings") },
        { text: "Add Another", onPress: () => {
          setName(""); setPrice(""); setQuantity(""); setDescription("");
        }},
      ]);
    }, 1200);
  };

  return (
    <LinearGradient colors={["#0A1628", "#0F2D1F", "#0A1628"]} style={styles.gradient}>
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">

        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.replace("/home")}>
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Add Product</Text>
          <View style={{ width: 48 }} />
        </View>

        {/* Image Upload Placeholder */}
        <TouchableOpacity style={styles.imageUpload}>
          <Text style={styles.imageUploadIcon}>📷</Text>
          <Text style={styles.imageUploadText}>Tap to add product photo</Text>
          <Text style={styles.imageUploadSub}>JPG, PNG · Max 5MB</Text>
        </TouchableOpacity>

        {/* Product Name */}
        <Text style={styles.label}>Product Name *</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. Organic Tomatoes"
          placeholderTextColor="rgba(255,255,255,0.25)"
          value={name}
          onChangeText={setName}
        />

        {/* Price & Quantity Row */}
        <View style={styles.row}>
          <View style={{ flex: 1, marginRight: 10 }}>
            <Text style={styles.label}>Price (₹) *</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. 120"
              placeholderTextColor="rgba(255,255,255,0.25)"
              value={price}
              onChangeText={setPrice}
              keyboardType="numeric"
            />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.label}>Quantity *</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. 50"
              placeholderTextColor="rgba(255,255,255,0.25)"
              value={quantity}
              onChangeText={setQuantity}
              keyboardType="numeric"
            />
          </View>
        </View>

        {/* Unit */}
        <Text style={styles.label}>Unit</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipScroll}>
          {UNITS.map((u) => (
            <TouchableOpacity
              key={u}
              style={[styles.chip, unit === u && styles.chipActive]}
              onPress={() => setUnit(u)}
            >
              <Text style={[styles.chipText, unit === u && styles.chipTextActive]}>{u}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Category */}
        <Text style={styles.label}>Category</Text>
        <View style={styles.catGrid}>
          {CATEGORIES.map((c) => (
            <TouchableOpacity
              key={c}
              style={[styles.catChip, category === c && styles.catChipActive]}
              onPress={() => setCategory(c)}
            >
              <Text style={[styles.catChipText, category === c && styles.catChipTextActive]}>{c}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Description */}
        <Text style={styles.label}>Description</Text>
        <TextInput
          style={[styles.input, { height: 90, textAlignVertical: "top" }]}
          placeholder="Describe your product (freshness, origin, storage…)"
          placeholderTextColor="rgba(255,255,255,0.25)"
          value={description}
          onChangeText={setDescription}
          multiline
        />

        {/* Organic Toggle */}
        <TouchableOpacity style={styles.toggleRow} onPress={() => setOrganic(!organic)}>
          <View style={[styles.toggle, organic && styles.toggleActive]}>
            <View style={[styles.toggleDot, organic && styles.toggleDotActive]} />
          </View>
          <Text style={styles.toggleLabel}>🌿 Mark as Organic / Natural</Text>
        </TouchableOpacity>

        {/* Submit */}
        <TouchableOpacity
          style={[styles.submitBtn, loading && { opacity: 0.6 }]}
          onPress={handleSubmit}
          disabled={loading}
        >
          <LinearGradient colors={["#16A34A", "#15803D"]} style={styles.submitGradient}>
            {loading
              ? <><ActivityIndicator color="#fff" style={{ marginRight: 10 }} /><Text style={styles.submitText}>Listing Product…</Text></>
              : <Text style={styles.submitText}>📦  List Product for Sale</Text>
            }
          </LinearGradient>
        </TouchableOpacity>

      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  scroll: { paddingHorizontal: 20, paddingBottom: 50 },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 60,
    paddingBottom: 20,
  },
  backText: { color: "rgba(255,255,255,0.5)", fontSize: 15 },
  headerTitle: { fontSize: 20, fontWeight: "800", color: "#FFFFFF" },

  imageUpload: {
    backgroundColor: "rgba(255,255,255,0.05)",
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: "rgba(255,255,255,0.12)",
    borderStyle: "dashed",
    height: 130,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 24,
  },
  imageUploadIcon: { fontSize: 34, marginBottom: 8 },
  imageUploadText: { color: "rgba(255,255,255,0.6)", fontSize: 15, fontWeight: "600" },
  imageUploadSub: { color: "rgba(255,255,255,0.25)", fontSize: 12, marginTop: 4 },

  label: {
    fontSize: 13,
    fontWeight: "700",
    color: "rgba(255,255,255,0.5)",
    letterSpacing: 0.5,
    marginBottom: 8,
    marginTop: 18,
    textTransform: "uppercase",
  },
  input: {
    backgroundColor: "rgba(255,255,255,0.07)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
    borderRadius: 12,
    padding: 14,
    fontSize: 15,
    color: "#FFFFFF",
  },
  row: { flexDirection: "row", marginTop: 0 },

  chipScroll: { marginBottom: 4 },
  chip: {
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.15)",
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 9,
    marginRight: 10,
    backgroundColor: "rgba(255,255,255,0.05)",
  },
  chipActive: { backgroundColor: "#16A34A", borderColor: "#16A34A" },
  chipText: { color: "rgba(255,255,255,0.5)", fontSize: 14 },
  chipTextActive: { color: "#FFFFFF", fontWeight: "700" },

  catGrid: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  catChip: {
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
    backgroundColor: "rgba(255,255,255,0.04)",
  },
  catChipActive: { backgroundColor: "#9333EA", borderColor: "#9333EA" },
  catChipText: { color: "rgba(255,255,255,0.45)", fontSize: 13 },
  catChipTextActive: { color: "#FFFFFF", fontWeight: "700" },

  toggleRow: { flexDirection: "row", alignItems: "center", marginTop: 20, marginBottom: 8 },
  toggle: {
    width: 46,
    height: 26,
    borderRadius: 13,
    backgroundColor: "rgba(255,255,255,0.1)",
    padding: 3,
    marginRight: 12,
  },
  toggleActive: { backgroundColor: "#16A34A" },
  toggleDot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "rgba(255,255,255,0.4)",
  },
  toggleDotActive: {
    backgroundColor: "#FFFFFF",
    transform: [{ translateX: 20 }],
  },
  toggleLabel: { color: "rgba(255,255,255,0.7)", fontSize: 15 },

  submitBtn: { borderRadius: 14, overflow: "hidden", marginTop: 28 },
  submitGradient: {
    paddingVertical: 18,
    alignItems: "center",
    borderRadius: 14,
    flexDirection: "row",
    justifyContent: "center",
  },
  submitText: { color: "#FFFFFF", fontSize: 17, fontWeight: "700" },
});
