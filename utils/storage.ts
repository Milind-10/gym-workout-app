import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "WORKOUTS";

export const getWorkouts = async () => {
  const data = await AsyncStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

export const saveWorkout = async (workout: any) => {
  const existing = await getWorkouts();
  existing.unshift(workout);
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
};
