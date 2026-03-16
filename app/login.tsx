import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, Image, StyleSheet, TextInput, Alert } from "react-native";
import * as Google from "expo-auth-session/providers/google";
import { makeRedirectUri } from "expo-auth-session";
import { useRouter } from "expo-router";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth as firebaseAuth } from "../src/config/firebaseConfig";

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [request, response, promptAsync] = Google.useAuthRequest({
    clientId: "937617086625-5bg5eo9jfiql1113vp78s9qm9r84c0jf.apps.googleusercontent.com",
    androidClientId: "937617086625-lls7hv3ft9h8k45g86iri5t5ac092lm2.apps.googleusercontent.com",
    redirectUri: makeRedirectUri({ scheme: "agrinova" }),
    scopes: ["profile", "email"],
  });

  useEffect(() => {
    if (response?.type === "success") {
      console.log("✅ Google Sign-In success:", response.authentication);
      router.replace("/home");
    }
  }, [response]);

  const handleEmailLogin = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }
    try {
      await signInWithEmailAndPassword(firebaseAuth, email, password);
      Alert.alert("Success", "Logged in successfully!");
      setTimeout(() => router.replace("/home"), 500);
    } catch (error: any) {
      console.error("Firebase login error:", error);
      let errorMessage = "An error occurred during login.";
      const errorMsgString = error?.error?.message || error?.message || "";

      if (error.code === "auth/invalid-credential" || errorMsgString.includes("INVALID_LOGIN_CREDENTIALS")) {
        errorMessage = "Invalid email or password.";
      } else if (error.code === "auth/invalid-email" || errorMsgString.includes("INVALID_EMAIL")) {
        errorMessage = "The email address is not valid.";
      } else if (error.code === "auth/user-not-found" || errorMsgString.includes("EMAIL_NOT_FOUND")) {
        errorMessage = "No account found with this email.";
      } else if (error.code === "auth/wrong-password" || errorMsgString.includes("INVALID_PASSWORD")) {
        errorMessage = "Incorrect password.";
      } else if (error.code === "auth/network-request-failed") {
        errorMessage = "Network error. Please check your internet connection.";
      } else {
        errorMessage = error?.error?.message || error?.message || errorMessage;
      }

      Alert.alert("Login Error", errorMessage);
    }
  };

  return (
    <View style={styles.container}>
      <Image source={require("../assets/images/logo.png")} style={styles.logo} />
      <Text style={styles.title}>Farmer Login 👩‍🌾</Text>

      <TextInput
        style={styles.input}
        placeholder="Email"
        placeholderTextColor="#666"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        placeholderTextColor="#666"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity style={styles.loginBtn} onPress={handleEmailLogin}>
        <Text style={styles.loginText}>Login</Text>
      </TouchableOpacity>

      <Text style={styles.orText}>OR</Text>

      <TouchableOpacity
        disabled={!request}
        onPress={() => promptAsync()}
        style={styles.googleBtn}
      >
        <Text style={styles.googleText}>Continue with Google</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push("/signup")} style={{ marginTop: 20 }}>
        <Text style={{ color: "#0a6b3e", fontSize: 16 }}>Don't have an account? Sign Up</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.replace("/")} style={{ marginTop: 15 }}>
        <Text style={{ color: "#999", fontSize: 14 }}>← Back to Home</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#E6F4FE", padding: 20 },
  logo: { width: 120, height: 120, marginBottom: 15 },
  title: { fontSize: 24, fontWeight: "bold", color: "#2E7D32", marginBottom: 30 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    width: "90%",
    padding: 12,
    fontSize: 16,
    backgroundColor: "#fff",
    marginBottom: 15,
  },
  loginBtn: { backgroundColor: "#4caf50", paddingVertical: 12, paddingHorizontal: 40, borderRadius: 8, width: "90%", alignItems: "center" },
  loginText: { color: "white", fontSize: 16, fontWeight: "600" },
  orText: { marginVertical: 15, color: "#666", fontSize: 16, fontWeight: "bold" },
  googleBtn: { backgroundColor: "#4285F4", paddingVertical: 12, paddingHorizontal: 25, borderRadius: 8, width: "90%", alignItems: "center" },
  googleText: { color: "white", fontSize: 16, fontWeight: "600" },
});
