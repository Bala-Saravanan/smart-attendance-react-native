import React, { useContext } from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import { AuthContext } from "../../src/context/AuthContext";
import { useRouter } from "expo-router";

export default function Profile() {
  const { user, logout } = useContext(AuthContext);
  const router = useRouter();
  // console.log("from profile: ", user);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>
      <Text>Name: {user?.name}</Text>
      <Text>Email: {user?.email}</Text>
      <Text>Role: {user?.role}</Text>
      <Button
        title="Logout"
        onPress={() => {
          logout;
          router.replace("login");
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 20 },
});
