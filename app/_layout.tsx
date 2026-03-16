import { Stack } from "expo-router";

export default function Layout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />

      {/* Farmer Screens */}
      <Stack.Screen name="login" options={{ title: "Farmer Login" }} />
      <Stack.Screen name="signup" options={{ title: "Farmer Sign Up" }} />
      <Stack.Screen name="home" options={{ headerShown: false }} />
      <Stack.Screen name="weather" options={{ title: "Weather" }} />

      {/* Buyer Screens */}
      <Stack.Screen name="buyer-login" options={{ title: "Buyer Login" }} />
      <Stack.Screen name="buyer-dashboard" options={{ headerShown: false }} />

      {/* Admin Screens */}
      <Stack.Screen name="admin-login" options={{ title: "Admin Login" }} />
      <Stack.Screen name="admin-panel" options={{ headerShown: false }} />

      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    </Stack>
  );
}

