import React, { useEffect, useState } from "react";
import {
  View, Text, TouchableOpacity, Image, StyleSheet,
  TextInput, Alert, StatusBar, KeyboardAvoidingView, Platform, ScrollView,
} from "react-native";
import * as Google from "expo-auth-session/providers/google";
import { makeRedirectUri } from "expo-auth-session";
import { useRouter } from "expo-router";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth as firebaseAuth } from "../src/config/firebaseConfig";
import { LinearGradient } from "expo-linear-gradient";

export default function BuyerLoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const [request, response, promptAsync] = Google.useAuthRequest({
    clientId: "937617086625-5bg5eo9jfiql1113vp78s9qm9r84c0jf.apps.googleusercontent.com",
    androidClientId: "937617086625-lls7hv3ft9h8k45g86iri5t5ac092lm2.apps.googleusercontent.com",
    redirectUri: makeRedirectUri({ scheme: "agrinova" }),
    scopes: ["profile", "email"],
  });

  useEffect(() => {
    if (response?.type === "success") {
      router.replace("/buyer-dashboard");
    }
  }, [response]);

  const handleEmailLogin = async () => {
    if (!email || !password) {
      Alert.alert("Missing Fields", "Please fill in email and password.");
      return;
    }
    setLoading(true);
    try {
      await signInWithEmailAndPassword(firebaseAuth, email, password);
      router.replace("/buyer-dashboard");
    } catch (error: any) {
      const msg = error?.error?.message || error?.message || "";
      let errorMessage = "An error occurred. Please try again.";
      if (error.code === "auth/invalid-credential" || msg.includes("INVALID_LOGIN_CREDENTIALS")) errorMessage = "Invalid email or password.";
      else if (error.code === "auth/invalid-email" || msg.includes("INVALID_EMAIL")) errorMessage = "The email address is not valid.";
      else if (error.code === "auth/user-not-found" || msg.includes("EMAIL_NOT_FOUND")) errorMessage = "No account found with this email.";
      else if (error.code === "auth/wrong-password" || msg.includes("INVALID_PASSWORD")) errorMessage = "Incorrect password.";
      else if (error.code === "auth/network-request-failed") errorMessage = "Network error. Check your connection.";
      Alert.alert("Login Failed", errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient colors={["#0A1628", "#0A1F3F", "#0A1628"]} style={styles.gradient}>
      <StatusBar barStyle="light-content" />
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          {/* Back Button */}
          <TouchableOpacity style={styles.backBtn} onPress={() => router.replace("/")}>
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>

          <View style={styles.logoWrap}>
            <Image source={require("../assets/images/logo.png")} style={styles.logo} />
          </View>
          <Text style={styles.brand}>AgriNova</Text>
          <Text style={styles.title}>Welcome Back</Text>
          <Text style={styles.subtitle}>Login to your buyer account 🛒</Text>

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
              placeholder="••••••••"
              placeholderTextColor="rgba(255,255,255,0.25)"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />

            <TouchableOpacity
              style={[styles.primaryBtn, loading && { opacity: 0.6 }]}
              onPress={handleEmailLogin}
              disabled={loading}
            >
              <LinearGradient colors={["#2563EB", "#1D4ED8"]} style={styles.btnGradient}>
                <Text style={styles.primaryBtnText}>{loading ? "Signing in…" : "Sign In"}</Text>
              </LinearGradient>
            </TouchableOpacity>

            <View style={styles.orRow}>
              <View style={styles.divider} />
              <Text style={styles.orText}>OR</Text>
              <View style={styles.divider} />
            </View>

            <TouchableOpacity
              style={styles.googleBtn}
              disabled={!request}
              onPress={() => promptAsync()}
            >
              <Text style={styles.googleBtnText}>🔵  Continue with Google</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.linkRow} onPress={() => router.push("/buyer-signup" as any)}>
              <Text style={styles.linkText}>Don't have an account? <Text style={styles.linkAccent}>Sign Up</Text></Text>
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
  orRow: { flexDirection: "row", alignItems: "center", marginBottom: 20 },
  divider: { flex: 1, height: 1, backgroundColor: "rgba(255,255,255,0.1)" },
  orText: { color: "rgba(255,255,255,0.3)", marginHorizontal: 12, fontSize: 13 },
  googleBtn: {
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.15)",
    backgroundColor: "rgba(255,255,255,0.06)",
    paddingVertical: 14,
    alignItems: "center",
    marginBottom: 24,
  },
  googleBtnText: { color: "#FFFFFF", fontSize: 15, fontWeight: "600" },
  linkRow: { alignItems: "center" },
  linkText: { color: "rgba(255,255,255,0.4)", fontSize: 14 },
  linkAccent: { color: "#60A5FA", fontWeight: "700" },
});
