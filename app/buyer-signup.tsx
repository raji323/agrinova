import React, { useState } from "react";
import {
  View, Text, TouchableOpacity, Image, StyleSheet,
  TextInput, Alert, StatusBar, KeyboardAvoidingView, Platform, ScrollView,
} from "react-native";
import { useRouter } from "expo-router";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth as firebaseAuth } from "../src/config/firebaseConfig";
import { LinearGradient } from "expo-linear-gradient";

export default function BuyerSignupScreen() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    if (!email || !password || !confirmPassword) {
      Alert.alert("Missing Fields", "Please fill in all fields.");
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert("Error", "Passwords do not match.");
      return;
    }
    setLoading(true);
    try {
      await createUserWithEmailAndPassword(firebaseAuth, email, password);
      Alert.alert("Account Created!", "Welcome to AgriNova. Let's shop fresh! 🛒");
      setTimeout(() => router.replace("/buyer-dashboard"), 600);
    } catch (error: any) {
      const msg = error?.error?.message || error?.message || "";
      let errorMessage = "An error occurred during signup.";
      if (error.code === "auth/email-already-in-use" || msg.includes("EMAIL_EXISTS")) errorMessage = "This email is already registered.";
      else if (error.code === "auth/invalid-email" || msg.includes("INVALID_EMAIL")) errorMessage = "The email address is not valid.";
      else if (error.code === "auth/weak-password" || msg.includes("WEAK_PASSWORD")) errorMessage = "Password must be at least 6 characters.";
      else if (error.code === "auth/network-request-failed") errorMessage = "Network error. Check your connection.";
      Alert.alert("Signup Failed", errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient colors={["#0A1628", "#0A1F3F", "#0A1628"]} style={styles.gradient}>
      <StatusBar barStyle="light-content" />
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          <TouchableOpacity style={styles.backBtn} onPress={() => router.replace("/buyer-login")}>
            <Text style={styles.backText}>← Back to Login</Text>
          </TouchableOpacity>

          <View style={styles.logoWrap}>
            <Image source={require("../assets/images/logo.png")} style={styles.logo} />
          </View>
          <Text style={styles.brand}>AgriNova</Text>
          <Text style={styles.title}>Create Account</Text>
          <Text style={styles.subtitle}>Join as a buyer and shop fresh 🛒</Text>

          <View style={styles.form}>
            <Text style={styles.label}>Email Address</Text>
            <TextInput
              style={styles.input}
              placeholder="you@example.com"
              placeholderTextColor="rgba(255,255,255,0.25)"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <Text style={styles.label}>Password</Text>
            <TextInput
              style={styles.input}
              placeholder="Min. 6 characters"
              placeholderTextColor="rgba(255,255,255,0.25)"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />

            <Text style={styles.label}>Confirm Password</Text>
            <TextInput
              style={styles.input}
              placeholder="Re-enter password"
              placeholderTextColor="rgba(255,255,255,0.25)"
              secureTextEntry
              value={confirmPassword}
              onChangeText={setConfirmPassword}
            />

            <TouchableOpacity
              style={[styles.primaryBtn, loading && { opacity: 0.6 }]}
              onPress={handleSignup}
              disabled={loading}
            >
              <LinearGradient colors={["#2563EB", "#1D4ED8"]} style={styles.btnGradient}>
                <Text style={styles.primaryBtnText}>{loading ? "Creating Account…" : "Sign Up"}</Text>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity style={styles.linkRow} onPress={() => router.replace("/buyer-login")}>
              <Text style={styles.linkText}>Already have an account? <Text style={styles.linkAccent}>Sign In</Text></Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  scroll: { flexGrow: 1, alignItems: "center", paddingHorizontal: 24, paddingBottom: 40 },
  backBtn: { alignSelf: "flex-start", marginTop: 56, marginBottom: 12, paddingVertical: 6, paddingHorizontal: 4 },
  backText: { color: "rgba(255,255,255,0.5)", fontSize: 15 },
  logoWrap: { width: 72, height: 72, borderRadius: 36, backgroundColor: "rgba(255,255,255,0.06)", alignItems: "center", justifyContent: "center", marginTop: 8, borderWidth: 1, borderColor: "rgba(255,255,255,0.1)" },
  logo: { width: 52, height: 52 },
  brand: { fontSize: 15, color: "#60A5FA", fontWeight: "700", letterSpacing: 2, marginTop: 12, textTransform: "uppercase" },
  title: { fontSize: 30, fontWeight: "800", color: "#FFFFFF", marginTop: 4 },
  subtitle: { fontSize: 14, color: "rgba(255,255,255,0.45)", marginTop: 4, marginBottom: 32 },
  form: { width: "100%" },
  label: { fontSize: 13, color: "rgba(255,255,255,0.55)", marginBottom: 8, fontWeight: "600", letterSpacing: 0.5 },
  input: {
    backgroundColor: "rgba(255,255,255,0.07)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    color: "#FFFFFF",
    marginBottom: 20,
  },
  primaryBtn: { borderRadius: 14, overflow: "hidden", marginBottom: 20 },
  btnGradient: { paddingVertical: 16, alignItems: "center", borderRadius: 14 },
  primaryBtnText: { color: "#FFFFFF", fontSize: 17, fontWeight: "700" },
  linkRow: { alignItems: "center" },
  linkText: { color: "rgba(255,255,255,0.4)", fontSize: 14 },
  linkAccent: { color: "#60A5FA", fontWeight: "700" },
});
