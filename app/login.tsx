import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Image, Alert } from "react-native";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth as firebaseAuth } from "../src/config/firebaseConfig";
import { useRouter } from "expo-router";

export default function Signup() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSignup = async () => {
    if (!email || !password || !confirmPassword) {
      Alert.alert("Error", "All fields are required!");
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert("Error", "Passwords do not match!");
      return;
    }

    try {
      await createUserWithEmailAndPassword(firebaseAuth, email, password);
      Alert.alert("Success", "Account created successfully!");
      router.push("/weather"); // Navigate to weather page
    } catch (error: any) {
      Alert.alert("Signup Failed", error.message);
    }
  };

  return (
    <View style={{
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "#f0f8ff",
      padding: 20
    }}>
      {/* 🌤️ App Logo */}
      <Image
        source={require("../assets/images/logo.png")} // place your logo in assets folder
        style={{ width: 120, height: 120, marginBottom: 20 }}
        resizeMode="contain"
      />

      <Text style={{ fontSize: 26, fontWeight: "bold", color: "#0066cc", marginBottom: 30 }}>
        Create Your Account
      </Text>

      {/* Email Input */}
      <TextInput
        placeholder="Email"
        placeholderTextColor="#777"
        style={{
          width: "90%",
          borderWidth: 1,
          borderColor: "#ccc",
          borderRadius: 10,
          padding: 12,
          marginBottom: 15,
          backgroundColor: "#fff"
        }}
        value={email}
        onChangeText={setEmail}
      />

      {/* Password Input */}
      <TextInput
        placeholder="Password"
        placeholderTextColor="#777"
        secureTextEntry
        style={{
          width: "90%",
          borderWidth: 1,
          borderColor: "#ccc",
          borderRadius: 10,
          padding: 12,
          marginBottom: 15,
          backgroundColor: "#fff"
        }}
        value={password}
        onChangeText={setPassword}
      />

      {/* Confirm Password */}
      <TextInput
        placeholder="Confirm Password"
        placeholderTextColor="#777"
        secureTextEntry
        style={{
          width: "90%",
          borderWidth: 1,
          borderColor: "#ccc",
          borderRadius: 10,
          padding: 12,
          marginBottom: 20,
          backgroundColor: "#fff"
        }}
        value={confirmPassword}
        onChangeText={setConfirmPassword}
      />

      {/* Sign Up Button */}
      <TouchableOpacity
        onPress={handleSignup}
        style={{
          backgroundColor: "#007bff",
          paddingVertical: 14,
          paddingHorizontal: 60,
          borderRadius: 25,
          marginBottom: 15
        }}
      >
        <Text style={{ color: "#fff", fontSize: 18, fontWeight: "bold" }}>Sign Up</Text>
      </TouchableOpacity>

      {/* Already have an account */}
      <TouchableOpacity onPress={() => router.push("/login")}>
        <Text style={{ color: "#0066cc", fontSize: 16 }}>
          Already have an account? <Text style={{ fontWeight: "bold" }}>Login</Text>
        </Text>
      </TouchableOpacity>
    </View>
  );
}
