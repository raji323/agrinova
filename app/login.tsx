import React, { useEffect } from "react";
import { View, Text, TouchableOpacity, Image, StyleSheet } from "react-native";
import * as Google from "expo-auth-session/providers/google";
import { makeRedirectUri } from "expo-auth-session";
import { useRouter } from "expo-router";

export default function LoginScreen() {
  const router = useRouter();

  const [request, response, promptAsync] = Google.useAuthRequest(
    {
      clientId: "937617086625-5bg5eo9jfiql1113vp78s9qm9r84c0jf.apps.googleusercontent.com", // web client ID
      androidClientId: "937617086625-lls7hv3ft9h8k45g86iri5t5ac092lm2.apps.googleusercontent.com", // android client ID
      redirectUri: makeRedirectUri({ scheme: "agrinova" }),
      scopes: ["profile", "email"],
    },
    
  );

  useEffect(() => {
    if (response?.type === "success") {
      const { authentication } = response;
      console.log("✅ Google Sign-In success:", authentication);
      router.replace("/weather");
    }
  }, [response]);

  return (
    <View style={styles.container}>
      <Image source={require("../assets/images/logo.png")} style={styles.logo} />
      <Text style={styles.title}>Welcome to AgriNova 🌾</Text>

      <TouchableOpacity
        disabled={!request}
        onPress={() => promptAsync()}
        style={styles.googleBtn}
      >
        <Text style={styles.googleText}>Continue with Google</Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => router.push("/signup")}
        style={{ marginTop: 15 }}
      >
        <Text style={{ color: "#0a6b3e" }}>
          Don’t have an account? Sign Up
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#E6F4FE" },
  logo: { width: 150, height: 150, marginBottom: 20 },
  title: { fontSize: 24, fontWeight: "bold", color: "#2E7D32", marginBottom: 40 },
  googleBtn: { backgroundColor: "#4285F4", paddingVertical: 12, paddingHorizontal: 25, borderRadius: 8 },
  googleText: { color: "white", fontSize: 16, fontWeight: "600" },
});
