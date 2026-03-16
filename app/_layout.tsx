import { Stack } from "expo-router";
import { CartProvider } from "../src/context/CartContext";

export default function Layout() {
  return (
    <CartProvider>
      <Stack>
        {/* ─── Landing ─── */}
        <Stack.Screen name="index" options={{ headerShown: false }} />

        {/* ─── Farmer Screens ─── */}
        <Stack.Screen name="login"           options={{ headerShown: false }} />
        <Stack.Screen name="signup"          options={{ headerShown: false }} />
        <Stack.Screen name="home"            options={{ headerShown: false }} />
        <Stack.Screen name="weather"         options={{ headerShown: false }} />
        <Stack.Screen name="crop-planner"    options={{ headerShown: false }} />
        <Stack.Screen name="farmer-listings" options={{ headerShown: false }} />
        <Stack.Screen name="farmer-orders"   options={{ headerShown: false }} />
        <Stack.Screen name="add-product"     options={{ headerShown: false }} />

        {/* ─── Buyer Screens ─── */}
        <Stack.Screen name="buyer-login"     options={{ headerShown: false }} />
        <Stack.Screen name="buyer-signup"    options={{ headerShown: false }} />
        <Stack.Screen name="buyer-dashboard" options={{ headerShown: false }} />
        <Stack.Screen name="product-detail"  options={{ headerShown: false }} />
        <Stack.Screen name="cart"            options={{ headerShown: false }} />
        <Stack.Screen name="checkout"        options={{ headerShown: false }} />
        <Stack.Screen name="order-success"   options={{ headerShown: false }} />
        <Stack.Screen name="buyer-orders"    options={{ headerShown: false }} />

        {/* ─── Admin Screens ─── */}
        <Stack.Screen name="admin-login"     options={{ headerShown: false }} />
        <Stack.Screen name="admin-panel"     options={{ headerShown: false }} />

        {/* ─── Tab Navigator (unused legacy) ─── */}
        <Stack.Screen name="(tabs)"          options={{ headerShown: false }} />
      </Stack>
    </CartProvider>
  );
}
