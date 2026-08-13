import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { useState } from "react";

import { NativeStackScreenProps } from "@react-navigation/native-stack";

import { RootStackParamList } from "../App";

type Props = NativeStackScreenProps<RootStackParamList, "WorkoutDetails">;

const COLORS = {
  primary: "#FF5A70",
  background: "#F8F8F8",
  white: "#FFFFFF",
  text: "#222222",
  secondaryText: "#888888",
};

export default function WorkoutDetailsScreen({ route }: Props) {
  const { workout } = route.params;

  const [completed, setCompleted] = useState(false);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Image source={{ uri: workout.image }} style={styles.image} />
      <View style={styles.content}>
        <Text style={styles.title}>{workout.title}</Text>
        <View style={styles.stats}>
          <View style={styles.stat}>
            <Text style={styles.statValue}>{workout.duration}</Text>

            <Text style={styles.statLabel}>Duration</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.stat}>
            <Text style={styles.statValue}>{workout.calories}</Text>

            <Text style={styles.statLabel}>Calories</Text>
          </View>
        </View>
        <Text style={styles.sectionTitle}>About this workout</Text>

        <Text style={styles.description}>
          This workout is designed to help you improve your strength, endurance,
          and overall fitness. Follow the exercises at your own pace and stay
          consistent.
        </Text>
        <Pressable
          style={[styles.button, completed && styles.completedButton]}
          onPress={() => setCompleted(!completed)}
        >
          <Text style={styles.buttonText}>
            {completed ? "Completed" : "Start Workout"}
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  image: {
    width: "100%",
    height: 300,
  },

  content: {
    padding: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "800",
    color: COLORS.text,
    marginBottom: 20,
  },

  stats: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 18,
    marginBottom: 30,
  },

  stat: {
    flex: 1,
    alignItems: "center",
  },

  statValue: {
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.text,
    marginBottom: 5,
  },

  statLabel: {
    fontSize: 13,
    color: COLORS.secondaryText,
  },

  divider: {
    width: 1,
    height: 35,
    backgroundColor: "#EEEEEE",
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: COLORS.text,
    marginBottom: 10,
  },

  description: {
    fontSize: 15,
    lineHeight: 23,
    color: COLORS.secondaryText,
  },

  button: {
    backgroundColor: COLORS.primary,
    paddingVertical: 17,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 35,
    marginBottom: 30,
  },

  completedButton: {
    backgroundColor: "#222222",
  },

  buttonText: {
    color: COLORS.white,
    fontSize: 17,
    fontWeight: "700",
  },
});
