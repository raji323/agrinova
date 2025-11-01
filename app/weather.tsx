import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { getWeatherData } from "../src/services/WeatherService";

export default function WeatherScreen() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleGetWeather = async () => {
    if (!city) {
      setError("Please enter a city name");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const data = await getWeatherData(city);
      setWeather(data);
    } catch (err) {
      setError("Unable to fetch weather. Try again.");
    }
    setLoading(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🌤 Weather Forecast</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter city name"
        value={city}
        onChangeText={setCity}
      />

      <TouchableOpacity style={styles.button} onPress={handleGetWeather}>
        <Text style={styles.buttonText}>Get Weather</Text>
      </TouchableOpacity>

      {loading && (
        <ActivityIndicator size="large" color="#0b532aff" style={{ marginTop: 20 }} />
      )}

      {error ? <Text style={styles.error}>{error}</Text> : null}

      {weather && (
        <View style={styles.weatherBox}>
          <Text style={styles.city}>{weather.name}</Text>
          <Text style={styles.temp}>{Math.round(weather.main.temp)}°C</Text>
          <Text style={styles.desc}>{weather.weather[0].description}</Text>
          <Text style={styles.details}>Humidity: {weather.main.humidity}%</Text>
          <Text style={styles.details}>Wind Speed: {weather.wind.speed} m/s</Text>
        </View>
      )}

      <TouchableOpacity
        style={[styles.button, { backgroundColor: "#555", marginTop: 15 }]}
        onPress={() => router.replace("/login")}
      >
        <Text style={styles.buttonText}>Go Back to Login</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f0f9ff",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#07610eff",
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    width: "90%",
    padding: 10,
    fontSize: 16,
    backgroundColor: "#fff",
  },
  button: {
    backgroundColor: "#419440ff",
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 8,
    marginTop: 15,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
  error: {
    color: "red",
    marginTop: 10,
    fontSize: 16,
  },
  weatherBox: {
    marginTop: 25,
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 12,
    alignItems: "center",
    elevation: 3,
  },
  city: {
    fontSize: 22,
    fontWeight: "bold",
  },
  temp: {
    fontSize: 48,
    fontWeight: "bold",
    color: "#0e5f0fff",
  },
  desc: {
    fontSize: 20,
    fontStyle: "italic",
    textTransform: "capitalize",
  },
  details: {
    fontSize: 16,
    color: "#460641ff",
  },
});
