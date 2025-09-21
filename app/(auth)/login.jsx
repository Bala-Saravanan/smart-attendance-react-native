import React, { useState, useContext } from "react";
import { View, Text, StyleSheet, Alert } from "react-native";
import { AuthContext } from "../../src/context/AuthContext";
import Input from "../../src/components/ui/Input";
import Button from "../../src/components/ui/Button";
import { useRouter } from "expo-router";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useContext(AuthContext);
  const router = useRouter();

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }
    console.log("email: ", email);
    try {
      await login({ email, password });
      router.push("/attendance"); // Navigate to attendance screen
    } catch (err) {
      Alert.alert("Login Failed", err.message || "Unknown error");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>
      <Input placeholder="Email" value={email} onChangeText={setEmail} />
      <Input
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      <Button title="Login" onPress={handleLogin} />
      <Text style={styles.link} onPress={() => router.push("register")}>
        Don't have an account? Register
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: "center" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  link: { marginTop: 20, color: "blue", textAlign: "center" },
});
