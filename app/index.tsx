import { View, Text, Button,FlatList, StyleSheet, TouchableOpacity,Alert } from 'react-native';
import { useEffect, useState } from "react";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getWorkouts } from "../utils/storage";

export default function HomeScreen() {
  const router = useRouter(); 
  const [workouts, setWorkouts] = useState<any[]>([]);

  
  useEffect(() => {
    loadWorkouts();
  }, []);

  const loadWorkouts = async () => {
    const data = await getWorkouts();
    setWorkouts(data);
  };

  const deleteWorkout = (id: string) => {
    Alert.alert("Delete Workout?", "This cannot be undone", [
      { text: "Cancel" },
      {
        text: "Delete",
        onPress: async () => {
          const updated = workouts.filter((w) => w.id !== id);
          setWorkouts(updated);
          await AsyncStorage.setItem("WORKOUTS", JSON.stringify(updated));
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🏋️ My Workouts</Text>

      <Button
        title="➕ Start New Workout"
        onPress={() => router.push("/new-workout")}
      />

      <FlatList
        data={workouts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => router.push({pathname: "/workout/[id]" as any, params: { id: item.id },
          })
          }


            onLongPress={() => deleteWorkout(item.id)}
          >
            <Text style={styles.date}>{item.date}</Text>
            <Text>{item.exercises.length} exercises</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  card: {
    padding: 15,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 6,
    marginVertical: 8,
  },
  date: {
    fontSize: 18,
    fontWeight: "bold",
  },
});
