import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { addSubject } from "../src/api/subjectApi";

export default function AddSubject() {
  const { classId } = useLocalSearchParams(); // className from query
  console.log(classId);
  const router = useRouter();

  const [name, setName] = useState("");
  const [teacher, setTeacher] = useState("");
  const [periodTime, setPeriodTime] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAddSubject = async () => {
    if (!name || !teacher || !periodTime) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    setLoading(true);
    try {
      await addSubject({ name, teacher, periodTime, classId });
      Alert.alert("Success", "Subject added successfully");
      router.back();
    } catch (err) {
      console.error(err);
      Alert.alert(
        "Error",
        err.response?.data?.message || "Failed to add subject"
      );
    } finally {
      setLoading(false);
    }
  };

  if (loading)
    return (
      <ActivityIndicator style={{ flex: 1, marginTop: 50 }} size="large" />
    );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add Subject</Text>

      <TextInput
        style={styles.input}
        placeholder="Subject Name"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={styles.input}
        placeholder="Teacher Name"
        value={teacher}
        onChangeText={setTeacher}
      />

      <TextInput
        style={styles.input}
        placeholder="Period Time (e.g., 9:20-10:10)"
        value={periodTime}
        onChangeText={setPeriodTime}
      />

      <TouchableOpacity style={styles.button} onPress={handleAddSubject}>
        <Text style={styles.buttonText}>Add Subject</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    padding: 12,
    marginBottom: 16,
  },
  button: {
    backgroundColor: "#007bff",
    padding: 12,
    borderRadius: 6,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
});
