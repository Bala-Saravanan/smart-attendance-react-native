import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { useRouter, useNavigation } from "expo-router";
import { getClasses } from "../../src/api/classApi";
import { Button } from "react-native";

export default function ClassList() {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const navigation = useNavigation();

  useEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <Button title="Add Class" onPress={() => router.push("/class/add")} />
      ),
    });
  }, [navigation]);

  useEffect(() => {
    const fetchClasses = async () => {
      try {
        const data = await getClasses();
        setClasses(data);
      } catch (err) {
        console.log("Failed to load classes", err);
      } finally {
        setLoading(false);
      }
    };
    fetchClasses();
  }, []);

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={{
        padding: 15,
        borderBottomWidth: 1,
        borderColor: "#ccc",
      }}
      onPress={() => router.push(`/class/${item._id}`)} // Navigate to class details
    >
      <Text style={{ fontSize: 18, fontWeight: "bold" }}>{item.name}</Text>
      <Text style={{ fontSize: 16, color: "gray" }}>Year: {item.year}</Text>
    </TouchableOpacity>
  );

  if (loading) return <ActivityIndicator size="large" style={{ flex: 1 }} />;

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: "bold", marginBottom: 10 }}>
        Classes
      </Text>
      <FlatList
        data={classes}
        keyExtractor={(item) => item._id}
        renderItem={renderItem}
      />
    </View>
  );
}
