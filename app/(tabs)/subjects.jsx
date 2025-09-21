import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity } from "react-native";
import { getSubjects } from "../../src/api/subjectApi";
import { useRouter } from "expo-router";

export default function SubjectList() {
  const [subjects, setSubjects] = useState([]);
  const router = useRouter();

  useEffect(() => {
    const fetchSubjects = async () => {
      try {
        const data = await getSubjects();
        setSubjects(data);
      } catch (err) {
        console.log("Failed to load subjects", err);
      }
    };
    fetchSubjects();
  }, []);

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={{
        padding: 15,
        borderBottomWidth: 1,
        borderColor: "#ccc",
      }}
      onPress={() => router.push(`/subjects/${item._id}`)} // navigate with subjectId
    >
      <Text style={{ fontSize: 18, fontWeight: "bold" }}>{item.name}</Text>
      <Text style={{ fontSize: 16, color: "gray" }}>
        Teacher: {item.teacherId?.name}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: "bold", marginBottom: 10 }}>
        Subjects
      </Text>
      <FlatList
        data={subjects}
        keyExtractor={(item) => item._id}
        renderItem={renderItem}
      />
    </View>
  );
}
