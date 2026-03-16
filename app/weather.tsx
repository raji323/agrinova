import React, { useState } from "react";
import {
  View, Text, TouchableOpacity, StyleSheet, StatusBar,
  TextInput, ScrollView, ActivityIndicator, Alert, KeyboardAvoidingView, Platform,
} from "react-native";
import { useRouter } from "expo-router";
import * as Location from "expo-location";
import axios from "axios";
import { LinearGradient } from "expo-linear-gradient";
import { getAICropSuggestion } from "../src/services/AIService";

const WEATHER_API_KEY = "afed794135771c4d514b06561a3d5059";
const WEATHER_BASE = "https://api.openweathermap.org/data/2.5/weather";

const SOIL_TYPES = ["Sandy", "Loamy", "Clay", "Silt", "Peat", "Chalky"];

export default function WeatherScreen() {
  const router = useRouter();
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<any>(null);
  const [loadingWeather, setLoadingWeather] = useState(false);
  const [loadingAI, setLoadingAI] = useState(false);
  const [aiSuggestion, setAiSuggestion] = useState("");
  const [selectedSoil, setSelectedSoil] = useState("Loamy");
  const [error, setError] = useState("");

  const fetchWeatherByCoords = async (lat: number, lon: number) => {
    setLoadingWeather(true);
    setError("");
    try {
      const res = await axios.get(WEATHER_BASE, {
        params: { lat, lon, appid: WEATHER_API_KEY, units: "metric" },
      });
      setWeather(res.data);
      setCity(res.data.name);
    } catch {
      setError("Unable to fetch weather for your location.");
    } finally {
      setLoadingWeather(false);
    }
  };

  const handleGetLocation = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Permission Denied", "Location permission is required to auto-fetch weather.");
      return;
    }
    setLoadingWeather(true);
    try {
      const loc = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
      await fetchWeatherByCoords(loc.coords.latitude, loc.coords.longitude);
    } catch {
      setError("Could not get your location. Try entering city manually.");
      setLoadingWeather(false);
    }
  };

  const handleGetWeather = async () => {
    if (!city.trim()) { setError("Please enter a city name."); return; }
    setLoadingWeather(true);
    setError("");
    setAiSuggestion("");
    try {
      const res = await axios.get(WEATHER_BASE, {
        params: { q: city, appid: WEATHER_API_KEY, units: "metric" },
      });
      setWeather(res.data);
    } catch {
      setError("City not found. Please check the spelling.");
    } finally {
      setLoadingWeather(false);
    }
  };

  const handleAISuggestion = async () => {
    if (!weather) { Alert.alert("No Weather Data", "Please fetch weather first."); return; }
    setLoadingAI(true);
    setAiSuggestion("");
    try {
      const suggestion = await getAICropSuggestion({
        city: weather.name,
        temperature: Math.round(weather.main.temp),
        humidity: weather.main.humidity,
        weatherDescription: weather.weather[0].description,
        soilType: selectedSoil,
      });
      setAiSuggestion(suggestion);
    } catch (err: any) {
      Alert.alert("AI Error", err.message || "Failed to get AI suggestions.");
    } finally {
      setLoadingAI(false);
    }
  };

  const weatherIcon = weather
    ? weather.main.temp > 30 ? "☀️" : weather.main.temp > 20 ? "⛅" : weather.main.temp > 10 ? "🌥️" : "❄️"
    : "🌤";

  return (
    <LinearGradient colors={["#0A1628", "#0F2D1F", "#0A1628"]} style={styles.gradient}>
      <StatusBar barStyle="light-content" />
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={() => router.replace("/home")}>
              <Text style={styles.backText}>← Back</Text>
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Weather & AI Advisor</Text>
            <View style={{ width: 48 }} />
          </View>

          {/* Location Button */}
          <TouchableOpacity style={styles.locationBtn} onPress={handleGetLocation}>
            <Text style={styles.locationBtnText}>📍  Use My Location</Text>
          </TouchableOpacity>

          {/* City Search */}
          <View style={styles.searchRow}>
            <TextInput
              style={styles.input}
              placeholder="Or enter city name…"
              placeholderTextColor="rgba(255,255,255,0.3)"
              value={city}
              onChangeText={setCity}
            />
            <TouchableOpacity style={styles.searchBtn} onPress={handleGetWeather}>
              <Text style={styles.searchBtnText}>Search</Text>
            </TouchableOpacity>
          </View>

          {error ? <Text style={styles.errorText}>{error}</Text> : null}

          {loadingWeather && <ActivityIndicator color="#4ADE80" size="large" style={{ marginTop: 24 }} />}

          {/* Weather Card */}
          {weather && (
            <View style={styles.weatherCard}>
              <Text style={styles.weatherIcon}>{weatherIcon}</Text>
              <Text style={styles.cityName}>{weather.name}, {weather.sys.country}</Text>
              <Text style={styles.tempBig}>{Math.round(weather.main.temp)}°C</Text>
              <Text style={styles.weatherDesc}>{weather.weather[0].description}</Text>
              <View style={styles.statsRow}>
                <View style={styles.statItem}>
                  <Text style={styles.statValue}>{weather.main.humidity}%</Text>
                  <Text style={styles.statLabel}>Humidity</Text>
                </View>
                <View style={styles.statDivider} />
                <View style={styles.statItem}>
                  <Text style={styles.statValue}>{weather.wind.speed} m/s</Text>
                  <Text style={styles.statLabel}>Wind</Text>
                </View>
                <View style={styles.statDivider} />
                <View style={styles.statItem}>
                  <Text style={styles.statValue}>{weather.main.feels_like ? Math.round(weather.main.feels_like) + "°C" : "--"}</Text>
                  <Text style={styles.statLabel}>Feels Like</Text>
                </View>
              </View>
            </View>
          )}

          {/* AI Section */}
          {weather && (
            <View style={styles.aiSection}>
              <Text style={styles.aiTitle}>🌱 AI Crop Advisor</Text>
              <Text style={styles.aiSubtitle}>Select your soil type for tailored advice</Text>

              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.soilScroll}>
                {SOIL_TYPES.map((soil) => (
                  <TouchableOpacity
                    key={soil}
                    style={[styles.soilChip, selectedSoil === soil && styles.soilChipActive]}
                    onPress={() => setSelectedSoil(soil)}
                  >
                    <Text style={[styles.soilChipText, selectedSoil === soil && styles.soilChipTextActive]}>
                      {soil}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>

              <TouchableOpacity
                style={[styles.aiBtn, loadingAI && { opacity: 0.6 }]}
                onPress={handleAISuggestion}
                disabled={loadingAI}
              >
                <LinearGradient colors={["#16A34A", "#15803D"]} style={styles.aiBtnGradient}>
                  {loadingAI
                    ? <ActivityIndicator color="#fff" />
                    : <Text style={styles.aiBtnText}>✨  Get AI Crop Suggestions</Text>
                  }
                </LinearGradient>
              </TouchableOpacity>

              {aiSuggestion ? (
                <View style={styles.aiResultCard}>
                  <Text style={styles.aiResultTitle}>AI Recommendations</Text>
                  <Text style={styles.aiResultText}>{aiSuggestion}</Text>
                </View>
              ) : null}
            </View>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  scroll: { flexGrow: 1, paddingHorizontal: 20, paddingBottom: 40 },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 60,
    paddingBottom: 20,
  },
  backText: { color: "rgba(255,255,255,0.5)", fontSize: 15 },
  headerTitle: { fontSize: 18, fontWeight: "700", color: "#FFFFFF" },

  locationBtn: {
    backgroundColor: "rgba(74,222,128,0.12)",
    borderWidth: 1,
    borderColor: "rgba(74,222,128,0.3)",
    borderRadius: 12,
    paddingVertical: 13,
    alignItems: "center",
    marginBottom: 14,
  },
  locationBtnText: { color: "#4ADE80", fontSize: 15, fontWeight: "600" },

  searchRow: { flexDirection: "row", gap: 10, marginBottom: 12 },
  input: {
    flex: 1,
    backgroundColor: "rgba(255,255,255,0.07)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
    borderRadius: 12,
    padding: 13,
    fontSize: 15,
    color: "#FFFFFF",
  },
  searchBtn: {
    backgroundColor: "#16A34A",
    borderRadius: 12,
    paddingHorizontal: 18,
    justifyContent: "center",
  },
  searchBtnText: { color: "#fff", fontWeight: "700", fontSize: 14 },

  errorText: { color: "#F87171", fontSize: 14, marginTop: 4, marginBottom: 8, textAlign: "center" },

  weatherCard: {
    backgroundColor: "rgba(255,255,255,0.07)",
    borderRadius: 20,
    padding: 24,
    alignItems: "center",
    marginTop: 16,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
  },
  weatherIcon: { fontSize: 56 },
  cityName: { fontSize: 18, color: "rgba(255,255,255,0.7)", marginTop: 8, fontWeight: "600" },
  tempBig: { fontSize: 64, fontWeight: "800", color: "#FFFFFF", lineHeight: 74 },
  weatherDesc: { fontSize: 16, color: "#4ADE80", textTransform: "capitalize", marginBottom: 20 },
  statsRow: { flexDirection: "row", justifyContent: "space-around", width: "100%" },
  statItem: { alignItems: "center", flex: 1 },
  statValue: { fontSize: 18, fontWeight: "700", color: "#FFFFFF" },
  statLabel: { fontSize: 12, color: "rgba(255,255,255,0.45)", marginTop: 2 },
  statDivider: { width: 1, backgroundColor: "rgba(255,255,255,0.1)" },

  aiSection: { marginTop: 28 },
  aiTitle: { fontSize: 20, fontWeight: "800", color: "#FFFFFF", marginBottom: 4 },
  aiSubtitle: { fontSize: 13, color: "rgba(255,255,255,0.4)", marginBottom: 14 },

  soilScroll: { marginBottom: 16 },
  soilChip: {
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.15)",
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 10,
    backgroundColor: "rgba(255,255,255,0.05)",
  },
  soilChipActive: {
    backgroundColor: "#16A34A",
    borderColor: "#16A34A",
  },
  soilChipText: { color: "rgba(255,255,255,0.5)", fontSize: 14 },
  soilChipTextActive: { color: "#FFFFFF", fontWeight: "700" },

  aiBtn: { borderRadius: 14, overflow: "hidden", marginBottom: 16 },
  aiBtnGradient: { paddingVertical: 16, alignItems: "center", borderRadius: 14 },
  aiBtnText: { color: "#FFFFFF", fontSize: 16, fontWeight: "700" },

  aiResultCard: {
    backgroundColor: "rgba(255,255,255,0.05)",
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: "rgba(74,222,128,0.2)",
    borderLeftWidth: 4,
    borderLeftColor: "#16A34A",
  },
  aiResultTitle: { fontSize: 16, fontWeight: "800", color: "#4ADE80", marginBottom: 10 },
  aiResultText: { fontSize: 14, color: "rgba(255,255,255,0.8)", lineHeight: 22 },
});
