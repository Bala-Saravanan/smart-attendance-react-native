import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ActivityIndicator,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { getClassById } from "../../src/api/classApi";

export default function ClassDetails() {
  const { id } = useLocalSearchParams(); // grab classId from route
  const [classData, setClassData] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchClass = async () => {
      try {
        const data = await getClassById(id);
        setClassData(data);
      } catch (err) {
        console.log("Error fetching class:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchClass();
  }, [id]);

  if (loading) return <ActivityIndicator size="large" style={{ flex: 1 }} />;

  if (!classData) return <Text>No class details found.</Text>;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{classData.name}</Text>
      <Text style={styles.subtitle}>Teacher: {classData.teacherId?.name}</Text>

      {/* Subjects */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Subjects</Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => router.push(`/add-subject?classId=${id}`)} // navigate to add subject page
        >
          <Text style={styles.addButtonText}>Add Subject</Text>
        </TouchableOpacity>
      </View>
      {classData.subjectIds?.length > 0 ? (
        <FlatList
          data={classData.subjectIds}
          keyExtractor={(item) => item._id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() => router.push(`/subjects/${item._id}?classId=${id}`)}
            >
              <Text style={styles.listItem}>
                • {item.name} ({item.periodTime})
              </Text>
            </TouchableOpacity>
          )}
        />
      ) : (
        <Text style={styles.emptyText}>No subjects assigned</Text>
      )}

      {/* Students */}
      <Text style={styles.sectionTitle}>Students</Text>
      {classData.studentIds?.length > 0 ? (
        <FlatList
          data={classData.studentIds}
          keyExtractor={(item) => item._id}
          renderItem={({ item }) => (
            <Text style={styles.listItem}>• {item.name}</Text>
          )}
        />
      ) : (
        <Text style={styles.emptyText}>No students enrolled</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 10 },
  subtitle: { fontSize: 18, marginBottom: 20, color: "gray" },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 20,
    marginBottom: 10,
  },
  listItem: { fontSize: 16, paddingVertical: 5 },
  emptyText: { fontSize: 16, fontStyle: "italic", color: "gray" },
  card: {
    padding: 16,
    marginVertical: 8,
    backgroundColor: "#f0f0f0",
    borderRadius: 8,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  addButton: {
    backgroundColor: "#007bff",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 5,
  },
  addButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "bold",
  },
});
