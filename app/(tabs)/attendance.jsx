import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Button,
  Image,
  Alert,
  ActivityIndicator,
  FlatList,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { useLocalSearchParams } from "expo-router";
import axiosInstance from "../../src/api/axiosInstance";

export default function Attendance() {
  const { subjectId } = useLocalSearchParams();
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState([]);

  // Pick image from gallery
  const pickImage = async () => {
    try {
      let result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images, // Gallery only
        quality: 0.7,
      });

      if (!result.canceled) {
        setImage(result.assets[0]);
      }
    } catch (err) {
      console.log("Image Picker Error:", err);
      Alert.alert("Error", "Failed to pick image from gallery");
    }
  };

  const markAttendance = async () => {
    if (!image) return Alert.alert("Please select an image first");
    setLoading(true);
    const formData = new FormData();
    formData.append("file", {
      uri: image.uri,
      type: "image/jpeg",
      name: "attendance.jpg",
    });
    formData.append("subjectId", subjectId);
    console.log(formData);
    try {
      const response = await axiosInstance.post(
        "/attendance/mark-attendance",
        formData
      );
      console.log(response);
      setResults(response.data.students || []);
    } catch (err) {
      console.log("Attendance Error:", err, err.response?.data, err.message);
      Alert.alert("Error", err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mark Attendance</Text>

      <Button title="Pick Image from Gallery" onPress={pickImage} />
      {image && <Image source={{ uri: image.uri }} style={styles.preview} />}

      <Button
        title={loading ? "Marking..." : "Mark Attendance"}
        onPress={markAttendance}
        disabled={loading}
      />

      {loading && <ActivityIndicator size="large" style={{ marginTop: 20 }} />}

      {results.length > 0 && (
        <View style={{ marginTop: 20 }}>
          <Text style={styles.sectionTitle}>Attendance Results:</Text>
          <FlatList
            data={results}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item }) => (
              <Text style={styles.resultItem}>
                {item.email} → {item.message}
              </Text>
            )}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 20 },
  sectionTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 10 },
  preview: { width: 200, height: 200, marginVertical: 20, alignSelf: "center" },
  resultItem: { fontSize: 16, marginBottom: 6 },
});
