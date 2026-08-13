import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../App";

import WorkoutCard from "../components/WorkoutCard";
import { workouts } from "../data/workouts";

type Props = NativeStackScreenProps<RootStackParamList, "WorkoutList">;

const COLORS = {
  primary: "#FF5A70",
  background: "#F8F8F8",
  white: "#FFFFFF",
  text: "#222222",
  secondaryText: "#888888",
  border: "#EEEEEE",
};

export default function WorkoutListScreen({ navigation }: Props) {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <View>
          <Text style={styles.smallHeading}>LET'S GET MOVING</Text>

          <Text style={styles.heading}>Find your workout</Text>
        </View>
      </View>
      <View style={styles.categories}>
        <Pressable style={styles.activeCategory}>
          <Text style={styles.activeCategoryText}>All</Text>
        </Pressable>

        <Pressable style={styles.category}>
          <Text style={styles.categoryText}>Gym</Text>
        </Pressable>

        <Pressable style={styles.category}>
          <Text style={styles.categoryText}>Yoga</Text>
        </Pressable>

        <Pressable style={styles.category}>
          <Text style={styles.categoryText}>Cardio</Text>
        </Pressable>
      </View>
      <View style={styles.list}>
        <Text style={styles.sectionTitle}>Popular workouts</Text>

        {workouts.map((workout) => (
          <WorkoutCard
            key={workout.id}
            image={workout.image}
            title={workout.title}
            duration={workout.duration}
            calories={workout.calories}
            onPress={() =>
              navigation.navigate("WorkoutDetails", {
                workout: workout,
              })
            }
          />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  header: {
    paddingHorizontal: 20,
    paddingTop: 25,
    paddingBottom: 10,
  },

  smallHeading: {
    fontSize: 12,
    fontWeight: "600",
    color: COLORS.primary,
    letterSpacing: 1,
    marginBottom: 6,
  },

  heading: {
    fontSize: 30,
    fontWeight: "800",
    color: COLORS.text,
  },

  categories: {
    flexDirection: "row",
    paddingHorizontal: 20,
    marginTop: 20,
    marginBottom: 25,
    gap: 10,
  },

  activeCategory: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 25,
  },

  activeCategoryText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: "600",
  },

  category: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 25,
  },

  categoryText: {
    color: COLORS.secondaryText,
    fontSize: 14,
    fontWeight: "500",
  },

  list: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: COLORS.text,
    marginBottom: 15,
  },
});
