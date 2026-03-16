import React, { useState } from "react";
import {
  View, Text, TouchableOpacity, StyleSheet, StatusBar,
  ScrollView, TextInput, ActivityIndicator, Alert,
} from "react-native";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import * as Location from "expo-location";
import { getAICropSuggestion } from "../src/services/AIService";

const SOIL_TYPES = ["Sandy", "Loamy", "Clay", "Silt", "Peat", "Chalky"];
const SEASONS = ["Kharif (Jun-Sep)", "Rabi (Oct-Mar)", "Zaid (Apr-Jun)"];
const FARM_SIZES = ["< 1 Acre", "1–3 Acres", "3–10 Acres", "> 10 Acres"];

const SEASON_CROPS: Record<string, string[]> = {
  "Kharif (Jun-Sep)": ["Rice", "Maize", "Sorghum", "Groundnut", "Soybean", "Cotton"],
  "Rabi (Oct-Mar)": ["Wheat", "Barley", "Mustard", "Chickpea", "Peas", "Lentil"],
  "Zaid (Apr-Jun)": ["Cucumber", "Watermelon", "Pumpkin", "Bitter Gourd", "Muskmelon"],
};

export default function CropPlannerScreen() {
  const router = useRouter();
  const [city, setCity] = useState("");
  const [soil, setSoil] = useState("Loamy");
  const [season, setSeason] = useState("Kharif (Jun-Sep)");
  const [farmSize, setFarmSize] = useState("1–3 Acres");
  const [notes, setNotes] = useState("");
  const [loadingLocation, setLoadingLocation] = useState(false);
  const [loadingAI, setLoadingAI] = useState(false);
  const [plan, setPlan] = useState("");

  const handleGetLocation = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Permission Denied", "Location access is needed to auto-fill your region.");
      return;
    }
    setLoadingLocation(true);
    try {
      const loc = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
      const geo = await Location.reverseGeocodeAsync({
        latitude: loc.coords.latitude,
        longitude: loc.coords.longitude,
      });
      const place = geo[0];
      setCity(place?.city || place?.district || place?.region || "Your Location");
    } catch {
      Alert.alert("Error", "Could not detect location. Enter manually.");
    } finally {
      setLoadingLocation(false);
    }
  };

  const handleGeneratePlan = async () => {
    if (!city.trim()) {
      Alert.alert("Missing Info", "Please enter or detect your location.");
      return;
    }
    setLoadingAI(true);
    setPlan("");
    try {
      const result = await getAICropSuggestion({
        city,
        temperature: 28,         // default; can later wire real weather
        humidity: 60,
        weatherDescription: `${season} season conditions`,
        soilType: `${soil} soil, farm size: ${farmSize}${notes ? ", extra notes: " + notes : ""}`,
      });
      setPlan(result);
    } catch (e: any) {
      Alert.alert("AI Error", e.message || "Failed to generate plan.");
    } finally {
      setLoadingAI(false);
    }
  };

  const suggestedCrops = SEASON_CROPS[season] ?? [];

  return (
    <LinearGradient colors={["#0A1628", "#0F2D1F", "#0A1628"]} style={styles.gradient}>
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">

        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.replace("/home")}>
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Crop Planner</Text>
          <View style={{ width: 48 }} />
        </View>

        {/* Location */}
        <Text style={styles.sectionLabel}>📍 Location / Region</Text>
        <View style={styles.searchRow}>
          <TextInput
            style={styles.input}
            placeholder="Enter city or village…"
            placeholderTextColor="rgba(255,255,255,0.3)"
            value={city}
            onChangeText={setCity}
          />
          <TouchableOpacity style={styles.locationBtn} onPress={handleGetLocation} disabled={loadingLocation}>
            {loadingLocation
              ? <ActivityIndicator color="#fff" size="small" />
              : <Text style={styles.locationBtnText}>📍</Text>
            }
          </TouchableOpacity>
        </View>

        {/* Season Selector */}
        <Text style={styles.sectionLabel}>🗓 Growing Season</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipScroll}>
          {SEASONS.map((s) => (
            <TouchableOpacity
              key={s}
              style={[styles.chip, season === s && styles.chipActive]}
              onPress={() => setSeason(s)}
            >
              <Text style={[styles.chipText, season === s && styles.chipTextActive]}>{s}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Seasonal Crop Preview */}
        <View style={styles.previewBox}>
          <Text style={styles.previewTitle}>Common crops for {season.split(" ")[0]} season:</Text>
          <View style={styles.cropPills}>
            {suggestedCrops.map((c) => (
              <View key={c} style={styles.cropPill}>
                <Text style={styles.cropPillText}>{c}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Soil Type */}
        <Text style={styles.sectionLabel}>🪨 Soil Type</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipScroll}>
          {SOIL_TYPES.map((s) => (
            <TouchableOpacity
              key={s}
              style={[styles.chip, soil === s && styles.chipActive]}
              onPress={() => setSoil(s)}
            >
              <Text style={[styles.chipText, soil === s && styles.chipTextActive]}>{s}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Farm Size */}
        <Text style={styles.sectionLabel}>🌾 Farm Size</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipScroll}>
          {FARM_SIZES.map((f) => (
            <TouchableOpacity
              key={f}
              style={[styles.chip, farmSize === f && styles.chipActive]}
              onPress={() => setFarmSize(f)}
            >
              <Text style={[styles.chipText, farmSize === f && styles.chipTextActive]}>{f}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Extra Notes */}
        <Text style={styles.sectionLabel}>📝 Additional Notes (optional)</Text>
        <TextInput
          style={[styles.input, { height: 80, textAlignVertical: "top" }]}
          placeholder="E.g. near river, last crop was wheat…"
          placeholderTextColor="rgba(255,255,255,0.25)"
          value={notes}
          onChangeText={setNotes}
          multiline
        />

        {/* Generate Button */}
        <TouchableOpacity
          style={[styles.generateBtn, loadingAI && { opacity: 0.6 }]}
          onPress={handleGeneratePlan}
          disabled={loadingAI}
        >
          <LinearGradient colors={["#16A34A", "#15803D"]} style={styles.generateGradient}>
            {loadingAI
              ? <><ActivityIndicator color="#fff" style={{ marginRight: 10 }} /><Text style={styles.generateBtnText}>Generating Plan…</Text></>
              : <Text style={styles.generateBtnText}>✨  Generate AI Crop Plan</Text>
            }
          </LinearGradient>
        </TouchableOpacity>

        {/* AI Result */}
        {plan ? (
          <View style={styles.resultCard}>
            <View style={styles.resultHeader}>
              <Text style={styles.resultTitle}>🌱 Your Crop Plan</Text>
              <Text style={styles.resultMeta}>{city} · {soil} · {season.split(" ")[0]}</Text>
            </View>
            <Text style={styles.resultText}>{plan}</Text>
          </View>
        ) : null}

      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  scroll: { paddingHorizontal: 20, paddingBottom: 40 },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 60,
    paddingBottom: 20,
  },
  backText: { color: "rgba(255,255,255,0.5)", fontSize: 15 },
  headerTitle: { fontSize: 20, fontWeight: "800", color: "#FFFFFF" },

  sectionLabel: {
    fontSize: 13,
    fontWeight: "700",
    color: "rgba(255,255,255,0.5)",
    letterSpacing: 0.5,
    marginBottom: 10,
    marginTop: 20,
    textTransform: "uppercase",
  },

  searchRow: { flexDirection: "row", gap: 10 },
  input: {
    flex: 1,
    backgroundColor: "rgba(255,255,255,0.07)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
    borderRadius: 12,
    padding: 14,
    fontSize: 15,
    color: "#FFFFFF",
  },
  locationBtn: {
    backgroundColor: "#16A34A",
    borderRadius: 12,
    width: 50,
    alignItems: "center",
    justifyContent: "center",
  },
  locationBtnText: { fontSize: 22 },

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

  previewBox: {
    backgroundColor: "rgba(22,163,74,0.1)",
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: "rgba(22,163,74,0.25)",
    marginTop: 14,
  },
  previewTitle: { fontSize: 13, color: "#4ADE80", fontWeight: "600", marginBottom: 10 },
  cropPills: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  cropPill: {
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  cropPillText: { color: "#FFFFFF", fontSize: 13 },

  generateBtn: { borderRadius: 14, overflow: "hidden", marginTop: 24 },
  generateGradient: {
    paddingVertical: 18,
    alignItems: "center",
    borderRadius: 14,
    flexDirection: "row",
    justifyContent: "center",
  },
  generateBtnText: { color: "#FFFFFF", fontSize: 17, fontWeight: "700" },

  resultCard: {
    backgroundColor: "rgba(255,255,255,0.05)",
    borderRadius: 18,
    padding: 20,
    marginTop: 20,
    borderWidth: 1,
    borderColor: "rgba(74,222,128,0.2)",
    borderLeftWidth: 4,
    borderLeftColor: "#16A34A",
  },
  resultHeader: { marginBottom: 14 },
  resultTitle: { fontSize: 18, fontWeight: "800", color: "#4ADE80" },
  resultMeta: { fontSize: 12, color: "rgba(255,255,255,0.35)", marginTop: 4 },
  resultText: { fontSize: 14, color: "rgba(255,255,255,0.85)", lineHeight: 24 },
});
