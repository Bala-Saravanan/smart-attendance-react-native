// app/subjects/[id].jsx
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  FlatList,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { getSubjectById } from "../../src/api/subjectApi";
import Button from "../../src/components/ui/Button";

export default function SubjectDetails() {
  const { id, classId } = useLocalSearchParams();
  const [subject, setSubject] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchSubject = async () => {
      try {
        const res = await getSubjectById(id, classId);
        setSubject(res);
      } catch (err) {
        console.error("Error fetching subject details:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchSubject();
  }, [id, classId]);

  if (loading) {
    return (
      <ActivityIndicator
        style={{ flex: 1, marginTop: 50 }}
        size="large"
        color="#0000ff"
      />
    );
  }

  if (!subject) {
    return (
      <View style={styles.container}>
        <Text style={styles.error}>Subject not found</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Subject Name */}
      <Text style={styles.title}>{subject.subjectName || "Subject Name"}</Text>
      {/* Mark Attendance Button */}
      <Button
        title="Mark Attendance"
        onPress={() =>
          router.push({
            pathname: "/attendance",
            params: { subjectId: id }, // 👈 pass subjectId
          })
        }
      />

      {/* Attendance Summary */}
      <View style={styles.summaryContainer}>
        <Text style={styles.summary}>
          Total Present: {subject.totalPresent}
        </Text>
        <Text style={styles.summary}>Total Absent: {subject.totalAbsent}</Text>
      </View>

      {/* Present Students */}
      <Text style={styles.sectionTitle}>Present Students</Text>
      {subject.presentStudents?.length > 0 ? (
        <FlatList
          data={subject.presentStudents}
          keyExtractor={(item) => item._id}
          renderItem={({ item }) => (
            <Text style={styles.listItem}>• {item.name}</Text>
          )}
        />
      ) : (
        <Text style={styles.listItem}>None</Text>
      )}

      {/* Absent Students */}
      <Text style={styles.sectionTitle}>Absent Students</Text>
      {subject.absentStudents?.length > 0 ? (
        <FlatList
          data={subject.absentStudents}
          keyExtractor={(item) => item._id}
          renderItem={({ item }) => (
            <Text style={styles.listItem}>• {item.name}</Text>
          )}
        />
      ) : (
        <Text style={styles.listItem}>None</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 12 },
  summaryContainer: { flexDirection: "row", marginBottom: 20 },
  summary: { fontSize: 16, marginRight: 20, fontWeight: "500" },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 15,
    marginBottom: 8,
  },
  listItem: { fontSize: 16, paddingVertical: 3 },
  error: { fontSize: 18, color: "red" },
});
