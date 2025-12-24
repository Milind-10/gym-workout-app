import { View, Text, StyleSheet, TextInput, Button, ScrollView, TouchableOpacity, KeyboardAvoidingView, Platform} from "react-native";
import { useState } from "react";
import { saveWorkout } from "../utils/storage";
import { useRouter } from "expo-router";
import DateTimePicker from "@react-native-community/datetimepicker";


export default function NewWorkoutScreen() {
  const [date, setDate] = useState(new Date().toDateString());
  const [showPicker, setShowPicker] = useState(false);
  const router = useRouter();
  const [exercises, setExercises] = useState([
    {
      id: Date.now().toString(),
      name: "",
      sets: [{ reps: "", weight: "" }],
    },
  ]);

  const addExercise = () => {
    setExercises([...exercises,
      {
        id: Date.now().toString(),
        name: "",
        sets: [{ reps: "", weight: "" }],
      },
    ]);
  };


  const addSet = (exerciseIndex: number) => {
  const updated = [...exercises];
  updated[exerciseIndex].sets.push({ reps: "", weight: "" });
  setExercises(updated);
};



  const removeExercise = (exerciseIndex: number) => {
  const updated = exercises.filter((_, index) => index !== exerciseIndex);
  setExercises(updated);
};

  const validateWorkout = () => {
  for (const exercise of exercises) {
    if (!exercise.name.trim()) {
      alert("Exercise name is required");
      return false;
    }

    for (const set of exercise.sets) {
      if (Number(set.reps) <= 0) {
        alert("Reps must be greater than 0");
        return false;
      }
      if (Number(set.weight) < 0) {
        alert("Weight cannot be negative");
        return false;
      }
    }
  }
  return true;
};


  const saveCurrentWorkout = async () => {
  if (!validateWorkout()) return;

  const workout = {
    id: Date.now().toString(),
    date: date,
    exercises,
  };

  await saveWorkout(workout);
  router.replace("/");
};


  return (
    <KeyboardAvoidingView style={{ flex: 1 }}
    behavior={Platform.OS === "ios" ? "padding" : "height"}>
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 120 }}>
      <Text style={styles.title}>New Workout</Text>

      <Text style={styles.label}>Workout Date</Text>
      <TouchableOpacity style={styles.dateBox} onPress={() => setShowPicker(true)}
>      <Text style={styles.dateText}>{date}</Text>
      <Text style={styles.editHint}>Tap to change date</Text>
      </TouchableOpacity>

          {showPicker && (<DateTimePicker value={new Date(date)} mode="date" display="default" 
          onChange={(_, selectedDate) => {setShowPicker(false);
      if (selectedDate){setDate(selectedDate.toDateString());}
         }}
        />
      )}
      <View style = {{marginBottom : 20}}>
      <Button title="➕ Add Exercise" onPress={addExercise} />
      </View>

      {exercises.map((exercise, exerciseIndex) => (
        <View key={exercise.id} style={styles.exerciseCard}>
          <View style={styles.exerciseHeader}>
            <Text style={styles.exerciseTitle}>
                Exercise {exerciseIndex + 1}
            </Text>
            <Button title="❌"onPress={() => removeExercise(exerciseIndex)} />
            </View>
            
          <TextInput
            style={styles.input}
            placeholder="Exercise Name"
            value={exercise.name}
            onChangeText={(text) => {
              const updated = [...exercises];
              updated[exerciseIndex].name = text;
              setExercises(updated);
            }}
          />

          {exercise.sets.map((set, setIndex) => (
            
            <View key={setIndex} style={styles.setRow}>
              <TextInput
                style={styles.setInput}
                placeholder="Reps"
                keyboardType="numeric"
                value={set.reps}
                onChangeText={(text) => {
                  const updated = [...exercises];
                  updated[exerciseIndex].sets[setIndex].reps = text;
                  setExercises(updated);
                }}
              />
              <Button title="➕ Add Set" onPress={() => addSet(exerciseIndex)}/>


              <TextInput
                style={styles.setInput}
                placeholder="Weight(in kgs)"
                keyboardType="numeric"
                value={set.weight}
                onChangeText={(text) => {
                  const updated = [...exercises];
                  updated[exerciseIndex].sets[setIndex].weight = text;
                  setExercises(updated);
                }}
              />
            </View>
          ))}
        </View>
      ))} 
      <Button title="💾 Save Workout" onPress={saveCurrentWorkout} />

    </ScrollView>
    </KeyboardAvoidingView>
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
  label: {
    fontSize: 16,
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 20,
    borderRadius: 5,
  },
  exerciseCard: {
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 10,
    marginVertical: 10,
    borderRadius: 5,
  },
  exerciseTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  setRow: {
    flexDirection: "row",
    gap: 10,
  },
  setInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 8,
    borderRadius: 5,
  },
  exerciseHeader: {
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
},
dateBox: {
  borderWidth: 1,
  borderColor: "#ccc",
  borderRadius: 6,
  padding: 14,
  marginBottom: 20,
  backgroundColor: "#f9f9f9",
},
dateText: {
  fontSize: 16,
  fontWeight: "bold",
},
editHint: {
  fontSize: 12,
  color: "#666",
  marginTop: 4,
},
});
