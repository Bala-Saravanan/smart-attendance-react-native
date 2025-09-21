// app/index.tsx
import { Redirect } from "expo-router";
import { useAuth } from "../src/hooks/useAuth";

export default function Index() {
  const { user, loading } = useAuth();

  if (loading) return null; // Show splash or loader later

  // If logged in → go to tabs
  if (user) return <Redirect href="/(tabs)/attendance" />;

  // If not logged in → go to login
  return <Redirect href="/(auth)/login" />;
}
