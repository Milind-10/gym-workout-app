import { View, Text, StyleSheet, ScrollView } from "react-native";
import { useEffect, useState } from "react";
import { useLocalSearchParams } from "expo-router";
import { getWorkouts } from "../../utils/storage";

export default function WorkoutDetailScreen() {
  const { id } = useLocalSearchParams();
  const [workout, setWorkout] = useState<any>(null);

  useEffect(() => {loadWorkout();}, []);

  const loadWorkout = async () => {
    const allWorkouts = await getWorkouts();
    const found = allWorkouts.find((w: any) => w.id === id);
    setWorkout(found);
  };

  if (!workout) {
    return (
      <View style={styles.container}>
        <Text>Loading workout...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>{workout.date}</Text>

      {workout.exercises.map((exercise: any, exIndex: number) => (
        <View key={exercise.id} style={styles.exerciseCard}>
          <Text style={styles.exerciseTitle}>
            {exIndex + 1}. {exercise.name}
          </Text>

          {exercise.sets.map((set: any, setIndex: number) => (
            <Text key={setIndex} style={styles.setText}>
              Set {setIndex + 1}: {set.reps} reps @ {set.weight} kg
            </Text>
          ))}
        </View>
      ))}
    </ScrollView>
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
  exerciseCard: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 6,
    padding: 12,
    marginBottom: 15,
  },
  exerciseTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
  },
  setText: {
    fontSize: 16,
    marginLeft: 10,
    marginBottom: 4,
  },
});
